---
title: "Rex Lua API"
canonical_url: https://www.superlogical.com/rex/docs/reference/lua
---

# Rex Lua API

This page lists the full Lua API Rex exposes. Rex's own API is all in the
global `rex` table.  Rex runs Lua 5.1 with the full standard library,
including `io`, `os`, and `require`. The one exception is `io.popen` and
`os.execute`, which raise an error. Use [`rex.exec`](#rexexecargv-opts) to run
commands instead. A few functions from later versions of Lua are there too. See
[Extensions to Lua 5.1](#extensions-to-lua-51).

## Where Each Function Works

Rex runs Lua in two places, the configuration file and scripts, and each
function below is tagged with where it works:

| Tag | Description |
| --- | --- |
| <span class="api-tag">Config</span> | Works in the [configuration file](https://www.superlogical.com/rex/docs/customize/config.md). |
| <span class="api-tag">Script</span> | Works in scripts run with [`rex do`](https://www.superlogical.com/rex/docs/automate/lua-scripts.md). |
| <span class="api-tag">Config <span class="when">at load</span></span> | Only at load, while the file runs from top to bottom. Either tag can be narrowed this way. |
| <span class="api-tag">Config <span class="when">later</span></span> | Only later, inside an action, a function bound to a key, or an event handler. |

Anything short of working is noted at the top of the function's docs.


| Function | Config, at load | Config, later | Script, at load | Script, later |
| --- | --- | --- | --- | --- |
| `rex.bind`, `rex.unbind` | Yes | Functions only | No effect | No effect |
| `rex.mode`, `rex.bindings`, `rex.modes` | Yes | Error | No effect | Error |
| `rex.action` | Yes | Error | Yes | Error |
| `rex.host` | Yes | Error | No effect | Error |
| `rex.set` | Yes | Error | No effect | Error |
| `rex.match.*` | Yes | Yes | Yes | Yes |
| `rex.on` | Warning | Error | Yes | Error |
| `rex.call`, `rex.session.*`, `rex.block`, `rex.block.call` | Fails | Yes | Yes | Yes |
| `rex.invoke` | Warning | Yes | Yes | Yes |
| `rex.client.queue` | Error | Actions only | Yes | Yes |
| `rex.client.*` | Fails | Yes | Yes | Yes |
| `rex.ui.*` | Fails | Actions only | No effect | No effect |
| `rex.exec`, `rex.exec.start` | Yes | Yes | Yes | Yes |
| `rex.exec.session` | Fails | Yes | Yes | Yes |
| `rex.layout.*`, `rex.json.*` | Yes | Yes | Yes | Yes |
| `rex.log` | Yes | Yes | Yes | Yes |
| `rex.sleep`, `rex.wait`, `rex.stop` | Missing | Missing | Yes | Yes |
| `rex.after`, `rex.every` | Missing | Missing | Yes | Yes |
| `rex.args`, `rex.session_id`, `rex.block_id`, `rex.client_id` | Missing | Missing | Yes | Yes |
| `rex.profile.*` | Yes | Yes | Yes | Yes |
| `bit`, `utf8`, `buffer`, `__mode` | Yes | Yes | Yes | Yes |
| `string.pack`, `string.unpack`, `string.packsize`, `table.move` | Yes | Yes | Yes | Yes |

- **No effect** means the call is accepted and does nothing useful. A script's
  key bindings and hosts never reach a keymap or the server.
- **Missing** means the name is `nil`. Calling it is an error, so a file shared
  between both should check for it first.
- **Fails** means the call returns `nil` and an error message, and is reported
  as a warning.

## Where Lua Runs

| Lua | Runs On | API Calls Go To |
| --- | --- | --- |
| Configuration file | The machine of the server that loaded it. | The server that owns the action's session. |
| Script | The machine you run `rex do` on. | The server `rex do` connects to. |

Rex for Mac and Rex for Windows run every action from its own bundled server's
configuration file, on the local client, even when the focused session is on a
remote host. This is in line with what the table says above since these servers
are loading their own configuration files, but we spell it out explicitly since
they are bundled with clients.

Rex for iOS has no bundled server, so it runs an action on the server that
owns the session, from that server's configuration file. Similarly, this
matches what the table above says.

## Key Bindings

See [Keyboard Shortcuts](https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts.md),
[Key Sequences](https://www.superlogical.com/rex/docs/customize/key-sequences.md), and [Key Modes](https://www.superlogical.com/rex/docs/customize/key-modes.md).

### `rex.bind(key, action[, args])`

Binds a key to an action by name. `args` is an optional table of arguments
passed to the action.

```lua
rex.bind("cmd+d", "pane.split", { direction = "right" })
```

`key` is a single key, a sequence written with `>`, or either one prefixed with
a mode and a slash.

### `rex.bind(key, fn)`

Binds a key to a Lua function called as `fn(ctx, ev)`. Return `true` to mark
the key as handled. Not allowed in a mode.

`ctx` is the same table an action's `run` gets, with `ctx.origin` set to
`key`. `ctx.client_id` is the client that pressed the key.

`ev.keybinding` is the key that was pressed. For a sequence, `ev.prefix` is a
list of the keys before it.

### `rex.unbind(key[, target])`

Removes the bindings of a key in this file and in the client's defaults.
Returns the number of this file's bindings it removed.

`target` is an action name or a function, and limits the removal to bindings
with that target. `rex.unbind("mode/key")` also blocks the key in that mode.

### `rex.unbind{ mode = name }`

Removes a whole mode: its bindings, its blocked keys, and its options.

### `rex.unbind(binding)`

Removes one binding, given a table returned by `rex.bindings`. Returns 1.

### `rex.mode(name[, options])`

Declares a mode and sets its options. The only option is `exclusive`, a
boolean that defaults to `false`.

### `rex.bindings([filter])`

Returns the bindings this file and the files it requires have made so far, in
order. `filter` is an optional table with any of `key`, `mode`, and `action`.

Each binding is a table:

| Field | Description |
| --- | --- |
| `key` | The key or sequence, without its mode. |
| `mode` | The mode, or `nil`. |
| `action` | The action name, or `nil` for a function binding. |
| `fn` | The function, or `nil` for an action binding. |
| `args` | The arguments table, or `nil`. |
| `source` | Where it was bound, such as `keys.lua:3`. |

### `rex.modes()`

Returns the modes declared or bound so far, each a table with `name`,
`exclusive`, and `source`.

## Actions

See [Custom Actions](https://www.superlogical.com/rex/docs/customize/actions.md).

### `rex.action{ ... }`

Defines an action.

| Field | Type | Description |
| --- | --- | --- |
| `name` | string | Required. Lowercase letters, digits, and underscores. |
| `title` | string | Required. Shown in the command palette. |
| `run` | function | Required. Called as `run(ctx, args)`. |
| `description` | string | A longer explanation. |
| `category` | string | A group for the palette. Defaults to `Actions`. |
| `keywords` | string | Extra words for search. |
| `args` | table | Argument types, or a JSON Schema. |
| `repeats` | boolean | Run again while the key is held. |

`args` types are `string`, `number`, `integer`, `boolean`, `object`, `array`,
and `any`. A trailing `?` marks an argument as optional.

`ctx` has `session_id`, `block_id`, `client_id`, `origin`, and `server`. A
field Rex doesn't know is absent. The value `run` returns is the action's
result.

An error raised in `run` fails the action with its message. A raised table
fails with its `message` field, so `error({ code = "no_plan", message = "no
plan named demo" })` fails with `no plan named demo`. A table without a
`message` string fails with `(error object is a table value)`. `pcall` still
returns the table itself.

### `rex.invoke(name[, args])`

Runs an action and returns its result, or `nil` and an error message. When
the action raised a table, the message is the table's `message` field, as for
[`rex.action`](#rexaction123--125).

In the configuration file, only that file's own actions can be invoked. In a
script, a name the script doesn't define is run by the server, so a script
can invoke actions from the configuration file.

Calls can nest up to 16 deep.

### `rex.client.queue(name[, args])`

Asks the client to perform one of its own actions, such as `pane.zoom`.

In an action, queued actions run in order after `run` returns, and are
discarded if it fails. In a script, each one is performed immediately.

Raises an error when there is no client to ask.

## Custom UI

See [Custom UI](https://www.superlogical.com/rex/docs/customize/custom-ui.md).

### `rex.ui.input{ ... }`

Asks the person for a line of text in the command palette, and returns what
they typed. Returns `nil`, a reason, and a detail when there's no answer.

```lua
local name, why = rex.ui.input{ title = "New branch" }
```

| Option | Description |
| --- | --- |
| `title` | Required. Names the question. |
| `placeholder` | The hint shown while the field is empty. |
| `value` | The text the field starts with, for the person to edit. |
| `confirm` | The label of the row that submits. |
| `timeout` | Seconds to wait for an answer. Defaults to 300, and is at most 3600. |

The reason is `cancelled`, `timeout`, `no_client`, `unsupported`, `busy`, or
`failed`. The detail is a sentence for `failed`, and `nil` for the others. See
[When There Is No Answer](https://www.superlogical.com/rex/docs/customize/custom-ui.md#when-there-is-no-answer).

A prompt only works inside an action's `run` and the functions it calls
directly. Anywhere else, it returns `nil` and `failed`. In a script run with
`rex do`, it always returns `nil` and `unsupported`.

### `rex.ui.pick{ ... }`

Shows a list in the command palette and returns the `id` of the item the
person chose. It takes the same options as `rex.ui.input`, and these:

```lua
local fruit = rex.ui.pick{
  title = "Pick a fruit",
  items = { "Apple", "Banana", "Cherry" },
}
```

| Option | Description |
| --- | --- |
| `items` | Required. The list to choose from, of at most 2,000 items. |
| `multiple` | `true` lets the person choose several. The result is then a list of ids. |
| `allow_other` | `true` lets the person answer with typed text. The result is then `{ text = "..." }`. |

Each item is a table, or a string that is both its `id` and its `title`:

| Field | Description |
| --- | --- |
| `id` | Required. What `rex.ui.pick` returns for the item. Unique within the list. |
| `title` | The item's main text. Defaults to `id`. |
| `subtitle` | A second, quieter line. |
| `icon` | One of the [icon names](https://www.superlogical.com/rex/docs/customize/custom-ui.md#icons). |
| `detail` | Short text at the far end of the row. |
| `selected` | `true` starts the item chosen. Only with `multiple`. |

## Calling Rex

See [Lua Scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts.md#calling-rex).

Every call in this section returns a result table, or `nil` and an error
message. A failure never raises an error, except where an entry says so.

### `rex.session.<method>(args)`

Calls a session method. `args` is a table. `session_id` is filled in when it
is left out. Other IDs, such as `block_id`, are not.

```lua
local view, err = rex.session.view{}
```

| Method | Description |
| --- | --- |
| `view` | Return the session's windows, layouts, and blocks. |
| `list_blocks` | List every block and whether it is placed or detached. |
| `list_clients` | List the clients attached to the session. |
| `describe_block` | Return a block's placement and the methods it offers. |
| `new_window` | Create a window from a layout. |
| `new_split` | Create a split beside an existing block. |
| `new_block` | Create a block without placing it in a layout. |
| `new_layer` | Create a floating layer in a window. |
| `close_window` | Close a window and every block in it. |
| `close_layer` | Close a floating layer and every block in it. |
| `move_block` | Move a block into a new split beside another. |
| `swap_blocks` | Exchange the positions of two blocks. |
| `detach_block` | Remove a block from its layout without closing it. |
| `float_block` | Move a tiled block into a new floating layer. |
| `zoom_block` | Toggle or set whether a block fills its window. |
| `resize_pane` | Move the border between two blocks. |
| `resize_layer` | Set a floating layer's position and size. |
| `set_layer_state` | Minimize a floating layer or return it to normal. |
| `raise_layer`, `lower_layer` | Change a floating layer's stacking order. |
| `move_window` | Move a window in the tab order. |
| `focus_block` | Focus a block. |
| `focus_window` | Focus a window. |
| `focus_direction` | Focus the nearest block in a direction. |
| `focus_next_pane`, `focus_previous_pane` | Focus the next or previous pane. |
| `focus_next_window`, `focus_previous_window` | Focus the next or previous window. |
| `set_label` | Set the session's label. |
| `set_window_label` | Set a window's label. |
| `set_block_label` | Set a block's label. |
| `own_block`, `disown_block` | Claim blocks for the calling client, or give them up. |
| `attach`, `detach` | Change which session a script hears events from. Only in scripts run with `rex do`. |
| `help` | Describe the methods available through the session. |

For the arguments and result of a method, run `rex api describe` with its
full name:

```sh
rex api describe session.new_split
```

Any other name is sent to the server too, so a script run by an older `rex do`
can still call a method that only a newer server has. A name the server
doesn't have raises an error that suggests the name you likely meant:

```lua
rex.session.new_spilt{ direction = "horizontal" }
-- session.new_spilt: no such method. Did you mean new_split?
```

To try a method that only some servers have, call it with `pcall`. A method
in the table above still returns `nil` and an error message when the server
doesn't have it.

Every name on `rex.session` is a function, so `if rex.session.foo then` is
always true. It doesn't tell you whether the server has `foo`.

### `rex.client.<method>(args)`

Calls a client method, such as `perform` or `inspect`. `client_id` is filled
in from `ctx.client_id` when it is left out.

```lua
rex.client.perform{
  action = "client.scroll.lines",
  args   = { count = -5 },
}
```

The call always goes to the server running the Lua, because that is the
server the client is connected to. A name the server doesn't have raises an
error, as it does for `rex.session`.

Where `ctx.client_id` is absent, such as in a handler for `terminal.bell`,
pass `client_id`. Without it, the call returns `nil` and an error message.

Some methods, such as `set_label` and `undo_close`, always act on the client
that sends the request. In the configuration file, that is the client in
`ctx.client_id`, so this action labels the client that runs it:

```lua
rex.action{
  name  = "label_studio",
  title = "Label Studio",
  run   = function(ctx, args)
    rex.client.set_label{ label = "studio" }
  end,
}
```

A script run with `rex do` is a client of its own, so these methods return
`nil` and an error message there, even with `-C`. Methods that take a
`client_id`, such as `perform`, act on the client `-C` names. An older server
refuses `set_label` and `undo_close` from Lua.

`rex.client.queue` is the one exception. It isn't sent to the server. See
[`rex.client.queue`](#rexclientqueuename-args).

For the arguments and result of a method, run `rex api describe` with its
full name, such as `client.perform`.

### `rex.call(method[, args])`

Calls any server method by its full name, including the ones `rex.session`
doesn't cover.

```lua
local result, err = rex.call("session.list")
```

`rex api list` prints every method.

`rex.call` fills in no IDs. To send a block an input event, such as a paste, a
key, or a wheel scroll, call `block.event` with every ID written out:

```lua
rex.call("block.event", {
  session_id = rex.session_id,
  block_id   = rex.block_id,
  event      = { type = "paste", payload = { text = "make test" } },
})
```

The event goes straight to the block, so key bindings never see it.
[`block.event`](https://www.superlogical.com/rex/docs/reference/api.md#blockevent) describes each kind of event.

### `rex.block.call(creator, method[, args])`

Calls a method on a block. `creator` is the full name of the kind of block.
`block_id` is filled in from the current block when it is left out.

```lua
local terminal = "com.superlogical.terminal"
local title = rex.block.call(terminal, "title", {}).title
```

The terminal's methods are:

| Method | Description |
| --- | --- |
| `format` | Return the screen as text, HTML, or VT sequences. |
| `process` | Describe the terminal's child and foreground processes. |
| `pwd` | Return the working directory the terminal last reported. |
| `title` | Return the terminal's title. |
| `size` | Return the terminal's size in cells and pixels. |
| `write` | Write bytes to the terminal as if they were typed. |
| `input` | Send text, pastes, and key presses in one write. |
| `reset` | Reset the terminal. |
| `clear` | Clear the screen and scrollback, keeping the current line. |
| `resize` | Request a size for the terminal. |
| `set_theme` | Replace the terminal's default colors. |
| `program_status` | Return the status records programs have reported. |
| `program_resume_records` | Return the commands programs reported for [Program Resume](https://www.superlogical.com/rex/docs/build/program-resume.md). |
| `list_dir` | List the directories under a path. |
| `ports` | List the TCP ports that programs in the terminal listen on. |
| `modes` | List the terminal modes and whether each is on. |
| `input_mode` | Return how the terminal handles typed input, such as whether it is echoed. |
| `clipboard_read` | Read text a program copied to the clipboard. |
| `blob_read` | Read a result too large for one reply or event. |
| `upload_begin` | Start uploading a file to the terminal's machine. |
| `download_begin` | Start downloading a file from the terminal's machine. |

`input` takes a list of `parts`, each one a `text`, a `paste`, or a `key`, and
sends them in one write, so no other input can land between them. A paste
followed by `enter` submits the text whether or not the program has turned on
bracketed paste:

```lua
rex.block.call(terminal, "input", {
  parts = { { paste = "make test" }, { key = "enter" } },
})
```

`format` returns only part of the terminal when given an `area`. This returns
the live screen without the scrollback:

```lua
local screen = rex.block.call(terminal, "format", {
  area = { from = { tag = "active", x = 0, y = 0 } },
})
```

An older server ignores `area` and returns the whole terminal.
`rex api describe com.superlogical.terminal.format` describes the positions
`area` takes.

### `rex.block([target[, creator]])`

Returns a handle on one block. Methods called on the handle go to that block.

```lua
local tests = rex.block("tests")
tests:write{ data = "make test\r" }
```

Without `target`, it is the current block, the one `ctx.block_id` names. It
raises an error when there is no current block.

`target` is a block ID or anything else `-b` accepts, such as a label. Anything
but a full ID is looked up once, when the handle is made, so the handle keeps
its block even if another block takes the label later. If no block matches, or
more than one does, it returns `nil` and an error message.

`creator` is the full name of a kind of block, such as
`com.superlogical.terminal`. Every call on the handle then fails unless the
block is of that kind.

The handle has:

| Method | Description |
| --- | --- |
| `b:method(args)` | Calls the block's method of that name, such as `b:program_status{}`. |
| `b:close([args])` | Closes the block. |
| `b:event(ev)` | Sends the block an event, such as `{ type = "paste", text = "hi" }`. Returns `true` when it is delivered. |
| `b:call(name[, args])` | Calls the block's method `name`, even one named `close`, `event`, or `call`. |
| `b.id` | The block's ID. |
| `b.session_id` | The ID of the session that holds the block. |

Each method returns the same as `rex.block.call`. Call methods with a colon.
Calling one with a dot, as in `b.write{}`, raises an error.

A handle can go anywhere a block ID goes in a call's arguments, as in
`rex.session.focus_block{ block_id = b }`. When `block_id` is a handle and the
call has no `session_id`, the call uses the handle's session. A handle in any
other field is sent as just its block ID. `rex.call` fills in nothing, so pass
`session_id` yourself there.

A handle keeps its block when focus moves, so it can be kept in a variable and
used later. `rex.server(label).block` returns a handle on a block of that
server.

### `rex.layout`

Functions that build the `layout` table taken by `new_window`, `new_split`,
and `new_layer`. They only build tables and call nothing.

| Function | Description |
| --- | --- |
| `rex.layout.block{ flavor, options }` | One block. `flavor` names what to create, such as `com.superlogical.terminal.shell`. |
| `rex.layout.horizontal(ratio, a, b)` | Two layouts split horizontally. `ratio` is the share given to `a`, from 0 to 1. |
| `rex.layout.vertical(ratio, a, b)` | Two layouts split vertically. |

The options for a terminal are:

| Option | Description |
| --- | --- |
| `command` | A list with the program to run and its arguments. Without it, an interactive shell starts. |
| `shell` | The shell to use. `none` starts `command` directly. |
| `cwd` | The working directory. |
| `initial_input` | Text typed into the terminal once it starts. |
| `exit` | `{ on_completion = false }` keeps the terminal open after its program exits. |

## Events

See [Lua Events](https://www.superlogical.com/rex/docs/automate/lua-events.md). These work in scripts run with
`rex do` only.

### `rex.on(event, fn)`

Calls `fn(ctx, ev)` each time `event` happens. `ev` holds the event's fields.
`ctx` is the same table an action's `run` gets, with `ctx.origin` set to
`event`. `ctx.block_id` is set for a block event, and `ctx.client_id` for an
event caused by a client, such as `client_connected`.

The [events reference](https://www.superlogical.com/rex/docs/reference/events.md) lists the event names.

### `rex.wait(event[, filter][, timeout])`

Blocks until `event` happens, and returns `ev` and `ctx`. Returns `nil` and
`"timeout"` if `timeout` seconds pass first.

`filter` is a table of fields the event must match, or a function called as
`filter(ev, ctx)` that returns `true` for a match.

A field in the table can be a block handle, which matches the block's ID, so
`{ block_id = pane }` works the same as `{ block_id = pane.id }`. A function
has to compare with `pane.id`, because Lua never treats a handle as equal to a
string.

### `rex.sleep(seconds)`

Blocks for a number of seconds, which may be fractional.

### `rex.stop([code])`

Ends the script immediately. `rex do` exits with `code`, or 0.

## Hosts and Other Servers

### `rex.host{ ... }`

Declares another Rex server you connect to. Configuration file only.

| Field | Description |
| --- | --- |
| `label` | Required. The host's name. |
| `endpoints` | Required. A list of addresses, tried in order. |
| `endpoint` | A single address, in place of `endpoints`. |
| `id` | A stable ID, so the host keeps its identity when renamed. |
| `icon` | An icon name for clients to show. |

### `rex.servers()`

Returns the labels of the other servers available to the running action or
script, as a list.

### `rex.server(label)`

Returns a table with the same `session`, `block`, and `call` functions as
`rex`, whose calls go to that server. Raises an error for an unknown label.

Calls made through it don't fill in a `session_id` or `block_id`.

## Settings

See [Settings](https://www.superlogical.com/rex/docs/customize/config.md#settings) and
[Resume Rules](https://www.superlogical.com/rex/docs/customize/resume-rules.md).

### `rex.set(key, value)`

Sets the setting `key`, a dotted name, to `value`.

```lua
rex.set("resume.trust.claude.dir", "~/code")
```

`value` is a boolean, a number, a string, or a table of those. For a setting
that holds named items, such as `resume.trust`, `false` removes the item.

A wrong value is an error and an unknown key is a warning. Either is reported
at the line of the call, and the rest of the file still loads. In a script,
each call is checked and has no effect.

### `rex.match.uuid`

A matcher that matches a UUID. This only works with
[resume rules](https://www.superlogical.com/rex/docs/customize/resume-rules.md#adding-a-rule) today.

```lua
rex.match.uuid { prefix = "T-" }
```

The matcher can also be called with a table of options. Called with none, as
`rex.match.uuid()`, it is the same as `rex.match.uuid`.

| Option | Description |
| --- | --- |
| `prefix` | Fixed text right before the UUID, in the same argument, such as `T-` in `T-015d3962-6f9e-45c3-92bc-c7cef5068215`. It must match exactly, case included. |

An unknown option, or a `prefix` that isn't a string, leaves out the rule
that uses it, with a warning.

### `rex.match.id`

A matcher that matches an identifier, defined as 1 to 128 letters, digits,
and underscores. This only works with [resume rules](https://www.superlogical.com/rex/docs/customize/resume-rules.md#adding-a-rule) today.

It takes the same options as [`rex.match.uuid`](#rexmatchuuid), such as
`rex.match.id { prefix = "ses_" }`.

### `rex.match.name`

A matcher that matches a name, such as `my-proj`, `1234.tty.host` or
`deploy/web`. A name is 1 to 255 letters, digits and `_ . - @ : /`. It starts
with a letter, a digit or `_`, and never contains `/.`. This only works with
[resume rules](https://www.superlogical.com/rex/docs/customize/resume-rules.md#adding-a-rule) today.

A name is never a flag, an absolute path, or a path such as `./x` or `../x`.
To match a file, use [`rex.match.under(dir)`](#rexmatchunderdir), which
checks where the file is.

It takes the same options as [`rex.match.uuid`](#rexmatchuuid).

### `rex.match.any`

A matcher that matches any one argument that isn't empty and doesn't start
with `-`. It only works in a resume rule with `detect = true`. See
[Detecting Programs](https://www.superlogical.com/rex/docs/customize/resume-rules.md#detecting-programs).

A rule without `detect` that uses it is left out, with a warning, because a
program that reports could put anything in its place.

### `rex.match.under(dir)`

A matcher that matches an absolute path inside `dir`, but not `dir`
itself. `dir` is absolute or starts with `~`. This only works with
[resume rules](https://www.superlogical.com/rex/docs/customize/resume-rules.md#adding-a-rule) today.

In a rule with `detect = true`, it also matches a path relative to the
program's working directory, when the two together are inside `dir`.

## Other Functions

Functions for running commands, timers, JSON, logging, and profiling. See
[Running Commands](https://www.superlogical.com/rex/docs/automate/lua-scripts.md#running-commands),
[Timers](https://www.superlogical.com/rex/docs/automate/lua-scripts.md#timers), and
[Profiling](https://www.superlogical.com/rex/docs/automate/lua-scripts.md#profiling).

### `rex.exec(argv[, opts])`

Runs a command, waits for it to exit, and returns a result table. Returns
`nil` and an error message only when the command never ran, such as when the
program doesn't exist.

```lua
local r, err = rex.exec({ "git", "status", "--short" }, { cwd = dir })
```

`argv` is a list of strings: the program, then each of its arguments. No shell
reads it, so arguments need no quoting. A program without a slash in its name
is looked up in the command's `PATH`.

`opts` is an optional table:

| Option | Description |
| --- | --- |
| `cwd` | The working directory. Defaults to Rex's own. |
| `env` | Environment variables to set, such as `{ GIT_DIR = "/repo/.git" }`. `false` removes one. |
| `clear_env` | `true` starts from an empty environment. `env` still applies. |
| `stdin` | A string written to the command's standard input. |
| `timeout` | Seconds until the command is sent `SIGTERM`, then `SIGKILL` two seconds later. |
| `stdout`, `stderr` | `false` discards the stream. Both are captured by default. |
| `text` | `false` keeps `\r\n` in the output on Windows. |

An option Rex doesn't know is ignored with a warning.

The result has:

| Field | Description |
| --- | --- |
| `code` | The exit status, or `-1` if a signal ended the command. |
| `signal` | The name of that signal, such as `SIGTERM`, or `nil`. |
| `stdout`, `stderr` | What the command printed. `""` when it printed nothing. |
| `timed_out` | `true` if `timeout` stopped the command. |
| `ok` | `true` if `code` is 0 and the command didn't time out. |

A non-zero exit is still a result, not an error. Check `ok`.

When `timeout` stops a command, it also stops the programs the command
started, such as the `ssh` that `git fetch` runs. A program that the command
left running in the background when it exited on its own isn't stopped.

The command runs on the same machine as the file that defines it. An action
in Rex for Mac starts it on the Mac, even when its session is on a remote host.

While an action in the configuration file waits for a command, the server
keeps handling keys and other actions. Everywhere else, the wait blocks the
script.

### `rex.exec.start(argv[, opts])`

Starts a command and returns a handle without waiting, or `nil` and an error
message. It takes the same arguments as `rex.exec`, and a few more options:

| Option | Description |
| --- | --- |
| `stdin` | `true` keeps standard input open for `h:write`. |
| `stdout`, `stderr` | A function called with each piece of output as it arrives. A piece may end mid-line. |
| `detach` | `true` lets the command outlive the work that started it. |

The handle has:

| Method | Description |
| --- | --- |
| `h:wait([seconds])` | Waits for the command to exit and returns the same result as `rex.exec`. Returns `nil` and `"timeout"` if `seconds` pass first. |
| `h:write(data)` | Writes to standard input. Returns `true`, or `nil` and an error message. |
| `h:close_stdin()` | Closes standard input. |
| `h:kill([signal])` | Sends a signal, `SIGTERM` by default. `signal` is a name, such as `SIGINT`, or a number. `SIGTERM`, `SIGINT`, `SIGQUIT`, and `SIGKILL` also go to the programs the command started. |
| `h:running()` | Returns whether the command is still running. |
| `h.pid` | The command's process ID. |

A command lasts as long as the work that started it. When an action, handler,
or timer returns, or the configuration file finishes loading, Rex stops the
commands it started, along with the programs those commands started. In a
script run with `rex do`, a command started at the top level runs until the
whole script ends. A command started with `detach = true` is never stopped this
way.

### `rex.exec.session(argv[, opts])`

Runs a command on the session's host, waits for it to exit, and returns a
result table. Returns `nil` and an error message only when the command never
ran, such as when there is no session to run it in.

```lua
local r, err = rex.exec.session(
  { "git", "branch", "--show-current" }, { block = ctx.block_id })
```

Rex runs the command in a terminal it creates in the session and closes when
the command exits. The terminal isn't placed in any window. The command runs
where the session is, even when that is a remote host, and finds programs on
the same `PATH` your shell sets up. Anything the shell's startup files or
prompt hooks print, such as a message of the day, is left out of `output`.

`opts` is an optional table:

| Option | Description |
| --- | --- |
| `cwd` | The working directory. Defaults to your home directory. |
| `block` | A terminal, such as `ctx.block_id`. The command starts in the working directory of the program running there. `cwd` wins when both are set. |
| `env` | Environment variables to set, as for `rex.exec`. `false` removes one. They win over the shell's startup files. |
| `interactive` | `true` also reads the shell's interactive startup files, such as `~/.zshrc`, and runs its prompt hooks. |
| `timeout` | Seconds to wait for the command to exit. Defaults to 10. |
| `max_bytes` | The most output to return, in bytes. |

The result has:

| Field | Description |
| --- | --- |
| `code` | The exit status, or `-1` if a signal ended the command or it timed out. |
| `output` | What the command printed, as the terminal shows it, without colors. |
| `timed_out` | `true` if `timeout` stopped the command. |
| `truncated` | `true` if `output` was cut at `max_bytes`. |
| `ok` | `true` if `code` is 0 and the command didn't time out. |

The command sees a terminal, not a pipe. Rex sets `PAGER` and `GIT_PAGER` to
`cat` unless `env` sets them, so `git log` doesn't wait in a pager. A program
that prints columns in a terminal still does, so use `ls -1` for one name per
line. `output` is only what the terminal's scrollback holds, so a very large
output loses its start.

A call takes about 70 ms on a local server. For a session on a remote host,
each of the few API calls it makes adds a round trip. It waits the same way
`rex.exec` does.

### `rex.after(seconds, fn)`

Calls `fn(ctx)` once, after `seconds`, and returns a timer with the same
methods as [`rex.every`](#rexeveryseconds-fn)'s. `seconds` may be zero or
fractional.

`ctx` is the same table an action's `run` gets, with `ctx.origin` set to
`timer`. API calls default to the script's session and block.

### `rex.every(seconds, fn)`

Calls `fn(ctx)` every `seconds` until the timer is cancelled, and returns a
timer. `seconds` must be more than zero.

If the script is still busy when a tick comes, `fn` runs once when it is free,
and the missed ticks are dropped.

A timer has two methods:

| Method | Description |
| --- | --- |
| `t:cancel()` | Stops the timer. |
| `t:active()` | Returns `true` until the timer is cancelled or has fired for the last time. |

An error in `fn` is reported and the timer keeps running. A script can have at
most 1,024 timers at once. Creating one more stops the script with status 1.

### `rex.json.encode(value[, opts])`

Turns a Lua value into JSON text, or returns `nil` and an error message.
`opts.indent = true` indents the text by two spaces.

```lua
local text = rex.json.encode({ name = "work", panes = { 1, 2 } })
```

Tables convert the same way they do in an API call. A table whose keys are 1
to n becomes an array, and any other table, including an empty one, becomes
an object. A function, or a table that contains itself, can't be encoded.

### `rex.json.decode(text)`

Turns JSON text into a Lua value, or returns `nil` and an error message.
`null` becomes `nil`, and a `null` in an array is dropped.

### `rex.log([level, ]message)`

Writes a log message. `level` is `debug`, `info`, `warn`, or `error`, and
defaults to `info`. In a script the message is printed to the terminal.

In the configuration file, the line goes to the
[server's log](https://www.superlogical.com/rex/docs/customize/config.md#logging), with the line that called it as
`source`:

```lua
rex.log("hello from init")
```

```
INFO  hello from init command="rex server run" component=config source=init.lua:1
```

With two or more arguments, the first is the level only if it is exactly one
of the four. Anything else is part of the message, at `info`, so
`rex.log("deploy", id)` logs `deploy` and `id` joined by a tab.

From the configuration file, the server takes a burst of 200 lines, then 20
a second, and drops the rest with one `dropped N lines` warning. A line is at
most 4 KiB, and a longer one ends with `… (N more bytes)`. A newline is
written as `\n`, so one call is one line. `rex.log` never makes a key wait.

### `rex.profile.start([opts])`

Starts a profile, which measures where the running Lua spends its time.
[`rex.profile.stop`](#rexprofilestop) ends it and returns the result.

```lua
rex.profile.start()
for i = 1, 1000 do build_labels() end
rex.log(rex.profile.stop())
```

A profile checks which line is running about once a millisecond. Each check is
a sample. `opts.interval` sets the average time between samples, in seconds.
It defaults to 0.001, and a value below 0.0001 counts as 0.0001.

A profile covers everything the script or the configuration file runs until it
is stopped, including handlers, timers, and other actions. It is lost if the
script ends or the file reloads first. Only one can run at a time, and
starting another raises an error.

### `rex.profile.stop()`

Ends the profile and returns it as a table, or returns `nil` when none is
running. `print` and `rex.log` show the table as text, with up to 20 lines of
code, slowest first:

```
412 samples in 0.42 s, each for 1 ms
 71.4%    294.0 ms  /Users/you/labels.lua:42
 20.1%     83.0 ms  /Users/you/labels.lua:47
```

The profile has:

| Field | Description |
| --- | --- |
| `duration` | Seconds between the start and the stop. |
| `interval` | Seconds each sample stands for. |
| `samples` | How many samples were taken. |
| `dropped` | How many samples have no line, because the profile was full. |
| `lines` | A list of the lines that had samples, slowest first. Each has `source`, `line`, and `samples`. |
| `functions` | A list of the functions that had samples, highest `self` first. |

Each function is a table:

| Field | Description |
| --- | --- |
| `name` | The function's name, as in an error's traceback. |
| `source`, `line` | Where the function starts. `line` is 0 for code outside any function. |
| `self` | Samples taken in the function itself. |
| `total` | Samples taken in the function and in the functions it called. |

Multiply a number of samples by `interval` for the time in seconds.

A call to a function of Lua or Rex counts for the line that made it. Time
spent waiting, such as in `rex.sleep`, `rex.exec`, or a call to the server,
doesn't count. Small numbers aren't reliable, so profile at least a second of
work before comparing lines with only a few samples.

In the configuration file, `rex.log` writes the whole profile as one line. Log
each line of it separately to keep it readable:

```lua
for line in tostring(rex.profile.stop()):gmatch("[^\n]+") do
  rex.log(line)
end
```

## Script Values

Set in scripts run with `rex do` only.

| Value | Description |
| --- | --- |
| `rex.args` | The script's arguments, as a table. Empty when none were passed. |
| `rex.session_id` | The ID of the session the script runs against. |
| `rex.block_id` | The ID of the block the script runs against, or `nil`. |
| `rex.client_id` | The ID of the client named with [`-C`](https://www.superlogical.com/rex/docs/automate/cli.md#command-targets) or `REX_CLIENT`, or `nil`. |

## Extensions to Lua 5.1

Rex implements Lua 5.1, but we pulled in some functions from later versions
of Lua, from LuaJIT, and from Luau. They are globals rather than part of the
`rex` table, and work the way they do where they come from, except where an
entry says so.

### `bit`

Functions that work on the bits of 32-bit integers, from LuaJIT.

```lua
local red = bit.band(bit.rshift(0x12abcd, 16), 0xff)   -- 0x12
```

| Function | Description |
| --- | --- |
| `bit.band(a, ...)`, `bit.bor(a, ...)`, `bit.bxor(a, ...)` | Combine numbers with and, or, and exclusive or. |
| `bit.bnot(a)` | Inverts every bit. |
| `bit.lshift(a, n)`, `bit.rshift(a, n)` | Shift the bits left or right by `n`, filling with zeros. |
| `bit.arshift(a, n)` | Shifts right and keeps the sign. |
| `bit.rol(a, n)`, `bit.ror(a, n)` | Rotate the bits left or right by `n`. |
| `bit.bswap(a)` | Reverses the order of the four bytes. |
| `bit.tobit(a)` | Converts a number to the range the other functions return. |
| `bit.tohex(a[, n])` | Returns `a` as `n` hexadecimal digits, 8 by default. A negative `n` gives capitals. |

Results are signed, so `bit.bnot(0)` is `-1`.

### `utf8`

Functions that work on the characters of UTF-8 text, from Lua 5.3.

```lua
local stop = utf8.offset(name, 6)   -- the sixth character
if stop then name = name:sub(1, stop - 1) end
```

| Function | Description |
| --- | --- |
| `utf8.len(s[, i[, j]])` | Returns the number of characters, or `nil` and the position of the first byte that isn't valid. |
| `utf8.char(...)` | Returns the characters with the given code points as a string. |
| `utf8.codepoint(s[, i[, j]])` | Returns the code point of each character from `i` to `j`. |
| `utf8.codes(s)` | Loops over the characters, as in `for pos, code in utf8.codes(s) do`. |
| `utf8.offset(s, n[, i])` | Returns the position where character `n` starts. |
| `utf8.charpattern` | A pattern that matches one character, for `string.gmatch`. |

Positions count bytes. A character is one code point, so an emoji made of
several counts as several.

### `string.pack(format, ...)`

Returns the values as a string of binary data, from Lua 5.3. `format` says how
to store each one.

```lua
local data = string.pack(">I2 s1", 258, "ab")   -- "\1\2\2ab"
```

| Option | Description |
| --- | --- |
| `i1` to `i16` | A signed integer of that many bytes. |
| `I1` to `I16` | An unsigned integer of that many bytes. |
| `f`, `d` | A floating-point number of 4 or 8 bytes. |
| `s1` to `s16` | A string that follows its length. The number is the size of the length in bytes. |
| `z` | A string that ends with a zero byte. |
| `c10` | A string of exactly 10 bytes, or any other number. |
| `x` | One zero byte, as padding. |
| `<`, `>` | Little-endian or big-endian, for the options after it. Little-endian is the default. |

The [Lua 5.3 manual](https://www.lua.org/manual/5.3/manual.html#6.4.2) lists
the rest. A format means the same on every machine. A number that doesn't fit
its option raises an error.

### `string.unpack(format, s[, pos])`

Reads values out of binary data, starting at `pos` or at the first byte.
Returns the values, and then the position after them.

```lua
local id, name = string.unpack(">I2 s1", data)   -- 258, "ab"
```

It raises an error when the data is too short. Lua numbers are only exact up
to 2^53, so an 8-byte integer that a number can't hold is an error too. Read it
as two halves with `I4 I4`, or as bytes with `c8`.

### `string.packsize(format)`

Returns how many bytes `format` takes. A format with `s` or `z` raises an
error, because its size depends on the string.

### `table.move(a, first, last, to[, target])`

Copies the items `first` to `last` of the list `a` to position `to`, in
`target` or in `a` itself, and returns the list it copied to. From Lua 5.3.

```lua
table.move(list, 1, #list, 2)   -- make room at the front
```

`table.pack(...)` returns its arguments as a list, with their number in `n`.
`table.unpack` is the same function as `unpack`.

### `buffer`

A buffer is a block of bytes with a fixed size that a script changes in place,
from Luau.

```lua
local b = buffer.create(8)       -- eight bytes, all 0
buffer.writeu8(b, 0, 255)        -- the first byte
local n = buffer.readu8(b, 0)    -- 255
local s = buffer.tostring(b)
```

Offsets count from 0, not from 1, so the last byte is at `#b - 1`.

| Function | Description |
| --- | --- |
| `buffer.create(size)` | Returns a buffer of `size` bytes, all 0. |
| `buffer.fromstring(s)`, `buffer.tostring(b)` | Convert a string to a buffer, or a buffer to a string. |
| `buffer.len(b)` | Returns the size in bytes, the same as `#b`. |
| `buffer.readu8(b, offset)` | Reads a number. Also `readi8`, `readi16`, `readu16`, `readi32`, `readu32`, `readf32`, and `readf64`. |
| `buffer.writeu8(b, offset, n)` | Writes a number. There is one for each read function. |
| `buffer.readstring(b, offset, count)` | Returns `count` bytes as a string. |
| `buffer.writestring(b, offset, s[, count])` | Writes a string, or its first `count` bytes. |
| `buffer.fill(b, offset, value[, count])` | Sets `count` bytes to `value`, or every byte from `offset` on. |
| `buffer.copy(target, offset, source[, from[, count]])` | Copies bytes from one buffer to another, or within one. |
| `buffer.pack(b, offset, format, ...)` | Writes values as `string.pack` does. Returns the offset after them. |
| `buffer.unpack(b, offset, format)` | Reads values as `string.unpack` does. Returns them, and then the offset after them. |

A function that takes a buffer first is also a method, so `b:readu8(0)` works
too. `buffer.pack` and `buffer.unpack` are Rex's own.

The read and write functions are little-endian. Writing an integer keeps only
its lowest bits, so `writeu8` stores 256 as 0. Use `buffer.pack` for big-endian
numbers, or to get an error when a number doesn't fit.

An offset outside the buffer raises an error. `type(b)` is `"userdata"`, and
two buffers are never equal, even when their bytes are. Compare them with
`buffer.tostring`.

### `__mode`

Makes a table weak when it is set in the table's metatable. A weak table
doesn't keep its keys or values in memory, which suits a cache:

```lua
local cache = setmetatable({}, { __mode = "v" })
```

`"k"` makes the keys weak, `"v"` the values, and `"kv"` both. An entry goes
away some time after nothing else uses its key or value, not at once.
`collectgarbage()` removes such entries right away. Only tables, functions,
coroutines, and userdata such as buffers ever go away. Strings, numbers, and
booleans stay.

Rex never calls `__gc`, so close a file or stop a command yourself when you're
done with it.
