---
title: "Lua Scripts"
canonical_url: https://www.superlogical.com/rex/docs/automate/lua-scripts
---

# Lua Scripts

`rex do` runs a [Lua](https://www.lua.org) script against a Rex server.

A script is extremely powerful. It can do anything a full-fledged client
can: inspect servers, create sessions, create windows, start terminals,
read a terminal screen, react to events, and more.

This script opens a new window running `htop`:

```lua
-- htop.lua
rex.session.new_window{
  layout = rex.layout.block{
    flavor  = "com.superlogical.terminal.shell",
    options = { command = { "htop" } },
  },
}
```

```sh
rex do htop.lua
```

A script uses the same `rex` API as the [configuration file](https://www.superlogical.com/rex/docs/customize/config.md).
Unlike the configuration file, a script runs once from top to bottom
and exits (unless there are active event handlers or timers running).

## Running a Script

`rex do` takes a script in three ways:

```sh
rex do ./layout.lua                           # a file
rex do -e 'return rex.call("session.list")'   # inline with -e
rex do - < layout.lua                         # stdin
```

The argument is treated as a file when it ends in `.lua` or contains a slash.
Anything else is the name of an [action](https://www.superlogical.com/rex/docs/customize/actions.md) to run.

A script run inside a Rex terminal acts on that terminal's session and block.
Use `-s` and `-b` to [target](https://www.superlogical.com/rex/docs/automate/cli.md#command-targets) a different one:

```sh
rex do -s build ./layout.lua
```

Scripts have Lua's full standard library, including `io` and `os`, and
`require` loads other Lua files. The exception is `io.popen` and `os.execute`.
Use [`rex.exec`](#running-commands) to run commands instead. A few functions
from later versions of Lua are there too, such as `utf8`. See
[Extensions to Lua 5.1](https://www.superlogical.com/rex/docs/reference/lua.md#extensions-to-lua-51).

Scripts are executed locally where the `rex` CLI is, so security and program
access is up to you.

## Arguments

Arguments are passed as `key=value` pairs after the script and read from the
`rex.args` table:

```lua
-- greet.lua
return "hello " .. (rex.args.name or "world")
```

```
$ rex do greet.lua name=rex
"hello rex"
```

A value's type comes from how it is written. `n=2` is a number, `on=true` is a
boolean, and `name=x` is a string. To pass a string that looks like something
else, or a nested value, pass all the arguments as JSON with `--args`:

```sh
rex do greet.lua --args '{"name": "true"}'
rex do greet.lua --args @args.json
```

## Results and Errors

The value a script returns is printed as JSON. Tables become objects or
arrays. Add `--json` for indented output. A script that returns nothing
prints nothing.

```
$ rex do -e 'return { name = "rex", tabs = { 1, 2 } }'
{"name":"rex","tabs":[1,2]}
```

A script that raises an error prints the message and exits with status 1:

```
$ rex do -e 'error("no tests found", 0)'
Error: no tests found
```

To exit with a status of your choosing, call `rex.stop` with it. The script
ends immediately:

```lua
rex.stop(3)
```

`print` writes to the terminal as usual, and `rex.log` writes a log line.

## Calling Rex

A script starts with a few values describing where it was run:

| Value | Description |
| --- | --- |
| `rex.session_id` | The session the script is running against. |
| `rex.block_id` | The block the script is running against, when there is one. |
| `rex.args` | The script's arguments. |

Rex's API is grouped under `rex.session`. Each call takes one table of
arguments and returns one table:

```lua
rex.session.set_block_label{
  block_id = rex.block_id,
  label    = "tests",
}
```

Calls fill in the script's session, so most calls don't need a `session_id`.
A call that acts on one block, such as `set_block_label`, still needs its
`block_id`.

A failed call doesn't stop the script. It returns `nil` and an error message,
so check the second value when the result matters:

```lua
local w, err = rex.session.new_window{ layout = layout }
if err ~= nil then error(err, 0) end
```

Three more ways to call Rex:

- `rex.call(method, args)` calls any server method by name, including those
  outside `rex.session`, such as `rex.call("session.list")`.
- `rex.block.call(creator, method, args)` calls a method on a block, such as
  reading a terminal's screen.
- `rex.invoke(name, args)` runs an action, either one the script defines or one
  from your configuration file. `rex.client.queue(name, args)` asks the app to
  perform one of its own.

The [Lua API reference](https://www.superlogical.com/rex/docs/reference/lua.md) has the full list.

### Layouts

Calls that create blocks take a `layout`. Build one with `rex.layout`:

```lua
local shell = "com.superlogical.terminal.shell"

rex.session.new_window{
  layout = rex.layout.horizontal(0.5,
    rex.layout.block{ flavor = shell },
    rex.layout.block{
      flavor  = shell,
      options = { command = { "htop" } },
    }),
}
```

`rex.layout.block` is one block. `rex.layout.horizontal` and
`rex.layout.vertical` split the space between two layouts, with the first
argument giving the first one's share. They can be nested.

## Calling Blocks

`rex.block` is an ergonomic helper to call block methods. It is a
convenience over direct `rex.block.call` but it is much more readable
and highly recommended.

`rex.block` returns a handle on one block. You can call a block's methods
directly on the handle, like an object, with a colon:

```lua
local tests = rex.block("tests")   -- the block labeled "tests"

tests:write{ data = "make test\r" }
local status = tests:program_status{}
tests:close{}
```

`rex.block()` with no argument is the current block in the context.

An argument to `rex.block` is the block label. This is looked up with
the same logic as `-b` in the CLI: it can be a human-edited label, a
short ID, or a full ID. If no block can be found, or more than
one matches, `rex.block` returns `nil` and an error message.

Once you have a block handle, the label can be changed and the handle
remains valid.

Within Lua, a handle can go anywhere you use a block ID. For example:
`rex.session.focus_block{ block_id = tests }`.

## Sleeping and Waiting

A script often needs to start something and then act on how it ended.

`rex.sleep(seconds)` pauses the script:

```lua
rex.sleep(0.5)
```

`rex.wait(event, filter, timeout)` pauses until an event arrives:

```lua
local ev = rex.wait(
  "terminal.child_exited", { block_id = id }, 600)
```

- `event` is the name of the event to wait for.
- `filter` is optional. A table matches an event whose fields equal the
  table's. A [block handle](#calling-blocks) in the table matches its block's ID. A
  function is called with the event and matches when it returns `true`.
- `timeout` is optional, in seconds. Without it, `rex.wait` waits forever.

`rex.wait` returns two tables, the event and its `ctx`, the same two a
[handler](https://www.superlogical.com/rex/docs/automate/lua-events.md) gets. If the timeout passes first, it returns
`nil` and `"timeout"`.

The [events reference](https://www.superlogical.com/rex/docs/reference/events.md) lists the events and their fields.

## Timers

`rex.every` calls a function at a fixed interval, and `rex.after` calls one
once after a delay:

```lua
rex.every(5, function(ctx)
  -- every five seconds
end)

rex.after(0.5, function(ctx)
  -- once, half a second from now
end)
```

Unlike `rex.sleep`, a timer doesn't pause the script. The script carries on,
and the function is called later.

Both functions return a timer. Call `t:cancel()` to stop it. A timer keeps
running even if the script drops it, so keep it around if it may need to be
stopped.

Timers can be created anywhere, including inside an event handler or another
timer. The function's `ctx` and API calls always default to the script's own
session and block, even when the timer was created in a handler.

Timers never run at the same time as other Lua in the script. A timer that
comes due while a handler is running waits for it to return. If the script is
still busy when the next tick of `rex.every` comes, the function runs once
when it is free rather than once for each tick it missed.

An error in a timer is printed and the timer keeps running, the same as
[an error in a handler](https://www.superlogical.com/rex/docs/automate/lua-events.md#handler-failures).

A script can have at most 1,024 timers at once. A cancelled timer, or a
`rex.after` timer that has already run, doesn't count. Going past the limit
stops the script with status 1, even inside `pcall`, because it almost always
means a handler creates a timer for every event and never cancels it.

## Running Commands

`rex.exec` runs a command and returns what it printed and how it exited:

```lua
local r, err = rex.exec{ "git", "rev-parse", "--abbrev-ref", "HEAD" }
if r == nil then error(err, 0) end

if r.ok then
  rex.session.set_block_label{
    block_id = rex.block_id,
    label    = r.stdout:gsub("\n$", ""),
  }
end
```

The command is a list: the program, then each of its arguments. No shell
reads it, so a path with spaces or a value from `rex.args` needs no quoting.
To use a shell, ask for one: `{ "sh", "-c", line }`.

The command runs on the machine you run `rex do` on. On a Mac,
`rex -S studio do build.lua` acts on a session on `studio`, but its commands
run on the Mac. To run one on the session's host instead, see
[Running on the Session's Host](#running-on-the-sessions-host).

A command that exits with a non-zero status still returns a result. Check
`r.ok`, or `r.code` for the exact status, and `r.stderr` for what it printed
to standard error. `rex.exec` only returns `nil` and an error message when the
command couldn't run at all, such as when the program isn't installed.

Options go in a second table:

```lua
local r = rex.exec({ "make", "test" }, {
  cwd     = "/src/app",
  env     = { CI = "1" },
  timeout = 300,
})
```

The [Lua API reference](https://www.superlogical.com/rex/docs/reference/lua.md#rexexecargv-opts) lists every option
and field.

### Streaming Output

`rex.exec.start` starts a command without waiting for it and returns a
handle. Pass a function as `stdout` or `stderr` to receive output as it
arrives:

```lua
local h = assert(rex.exec.start({ "make", "build" }, {
  stdout = function(data) io.write(data) end,
}))

local r = h:wait()
```

A command lasts as long as the part of the script that started it. When a
handler or timer returns, Rex stops the commands it started. A command started
at the script's top level runs until the whole script ends. Pass
`detach = true` for a command that should keep running after that.

Stopping a command also stops the programs it started, such as the `ssh` that
`git fetch` runs.

To watch a command run, start it in a terminal block instead, as in
[the example below](#example-run-tests-in-a-split).

### Running on the Session's Host

`rex.exec.session` runs a command on the host of the session the script works
on, and returns what it printed and how it exited:

```lua
local r, err = rex.exec.session(
  { "git", "branch", "--show-current" }, { block = rex.block_id })
if r == nil then error(err, 0) end
if not r.ok then error(r.output, 0) end
```

Rex runs the command in a terminal it creates in the session,
and closes the terminal when the command exits. The command is run using
a terminal block that is hidden by default, but while it is running a client
could manipulate it.

The `block` option starts the command in the working
directory of the program in that terminal.

Because the program sees a terminal, its output comes back as one string,
`r.output`, the way the terminal shows it. A program that prints columns in a
terminal, such as `ls`, still does, so use `ls -1` for one name per line.

The [Lua API reference](https://www.superlogical.com/rex/docs/reference/lua.md#rexexecsessionargv-opts) lists every
option and field.

## Binary Data

`string.unpack` reads numbers and strings out of binary data. This script
returns the size of a PNG image:

```lua
-- png.lua
local f = assert(io.open(rex.args.path, "rb"))
local header = f:read(24)
f:close()

local width, height = string.unpack(">I4 I4", header, 17)
return { width = width, height = height }
```

```
$ rex do png.lua path=icon.png
{"height":64,"width":64}
```

The first argument is a format that says how each value is stored. Here, `>`
means big-endian and each `I4` is an unsigned integer of 4 bytes. The last
argument is the position to start at. `string.pack` does the reverse, and turns
values into a string of binary data.

Strings are immutable in Lua: every change creates a copy. To efficiently
change bytes in  place, use a buffer:

```lua
-- red.lua: write a red square as an image, 3 bytes a pixel
local size  = 64
local image = buffer.create(size * size * 3)   -- all 0
for i = 0, #image - 1, 3 do
  buffer.writeu8(image, i, 255)
end

local f = assert(io.open("red.ppm", "wb"))
f:write(string.format("P6 %d %d 255\n", size, size))
f:write(buffer.tostring(image))
f:close()
```

Offsets in a buffer count from 0. Positions in strings and tables count from 1,
including the one `string.unpack` takes.

The [Lua API reference](https://www.superlogical.com/rex/docs/reference/lua.md#extensions-to-lua-51) lists the formats and
every buffer function.

## Profiling

The `rex.profile` library can be used to find where slow code exists in
your Lua scripts. Start a profile, do the slow work, and print the result:

```lua
-- slow.lua
local function strip(text)
  local out = ""
  for c in text:gmatch("%S") do
    out = out .. c
  end
  return out
end

rex.profile.start()
for i = 1, 20 do
  strip(string.rep("make test ", 5000))
end
print(rex.profile.stop())
```

```
$ rex do slow.lua
3061 samples in 3.08 s, each for 1 ms
 92.6%   2836.0 ms  /Users/you/slow.lua:5
  7.4%    225.0 ms  /Users/you/slow.lua:4
```

The slowest line comes first. Here it is line 5, because `..` makes a new
string for every character. Adding each character to a table and joining them
with `table.concat` at the end is much faster.

A call to a function of Lua or Rex counts for the line that made it. Time spent
waiting doesn't count, such as in `rex.sleep`, `rex.exec`, or a call to the
server, so a script that mostly waits has little to show.

The numbers come from checking which line is running about once a millisecond,
so small ones aren't reliable. Profile at least a second of work before
comparing lines that are close. Lines next to each other can also be measured
together, so look at the lines around a slow one too.

In a script with handlers or timers, stop the profile from a timer. This
profiles whatever the script does in its first ten seconds:

```lua
rex.profile.start()
rex.after(10, function()
  print(rex.profile.stop())
end)
```

The configuration file can use `rex.profile` too, such as in a slow action. The
[Lua API reference](https://www.superlogical.com/rex/docs/reference/lua.md#rexprofilestop) shows how to log the result
there, and lists every field.

## Example: Run Tests in a Split

This script runs a command in a new split beside the current terminal. If the
command fails, it zooms the split so the failure is front and center.

```lua
-- tests.lua
local cmd = rex.args.cmd or "make test"

local split, err = rex.session.new_split{
  direction = "horizontal",
  side      = "after",
  focus     = false,
  layout    = rex.layout.block{
    flavor  = "com.superlogical.terminal.shell",
    options = {
      command = { "sh", "-c", cmd },
      exit    = { on_completion = false },  -- keep the output
    },
  },
}
if err ~= nil then error(err, 0) end
local block_id = split.block_ids[1]

-- Wait up to ten minutes for the command to exit
local ev = rex.wait(
  "terminal.child_exited", { block_id = block_id }, 600)
if ev == nil then error("timed out waiting for: " .. cmd, 0) end

if ev.exit_code ~= 0 then
  rex.session.zoom_block{ block_id = block_id, zoom = true }
end

return { block_id = block_id, exit_code = ev.exit_code }
```

```
$ rex do tests.lua cmd="go test ./..."
{"block_id":"block:01a10deb-c752-789f-9add-5dfd3a5b3214","exit_code":1}
```

## Example: Export the Session

This script keeps a copy of the session's layout in a JSON file, written
every five seconds, for another program to read.

```lua
-- export.lua
local path = rex.args.path or "session.json"

local function export()
  local view, err = rex.session.view{}
  if err ~= nil then error(err, 0) end

  local f = assert(io.open(path, "w"))
  f:write(rex.json.encode(view, { indent = true }))
  f:close()
end

export()
rex.every(5, export)
```

```
$ rex do export.lua path=/tmp/work.json
running: 1 timer; Ctrl-C to stop
```

`rex.json.encode` converts a table the same way an API call does, so the file
matches what the server returned. `rex.json.decode` reads it back.

If the server is briefly unreachable, `export` raises an error, which is
printed, and the timer tries again five seconds later.
