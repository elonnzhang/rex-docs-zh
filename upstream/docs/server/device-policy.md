---
title: "Device Policy"
canonical_url: https://www.superlogical.com/rex/docs/server/device-policy
---

# Device Policy

A device policy lets an administrator turn off features of Rex on machines
it manages, such as Tailscale, all network access, etc. An administrator
sets it with a file, a macOS configuration profile, or the Windows registry.

If Rex refused something and sent you here, see
[Errors and Warnings](#errors-and-warnings). Only an administrator of the machine can
change its policy.

## Quickstart

This section sets an example (but real!) policy that allows only local
use on one machine.

This will force Rex to only listen using a Unix socket
or Windows named pipe and leaves it up to the admin to expose it some other
way (e.g. a proxy) to the internet, if wanted. This is a good example of how
to lock down Rex so that it can only be configured to listen how you want.

1. Save [the policy below](#the-policy) as `device-policy.jsonc`, and change
   `managed_by` to the name of your organization. Rex shows that name to
   people when a policy violation is reached.

2. Copy it into place, as an administrator. On macOS:

   ```sh
   sudo mkdir -p "/Library/Application Support/rex"
   sudo install -m 0644 device-policy.jsonc "/Library/Application Support/rex/"
   ```

   On Linux:

   ```sh
   sudo mkdir -p /etc/rex
   sudo install -m 0644 device-policy.jsonc /etc/rex/
   ```

   For FreeBSD and Windows, see [Policy Location](#policy-location).

3. Check that Rex reads it:

   ```sh
   rex server device-policy
   ```

   Each feature should say `locked`, and the file's store should say
   `valid`. See [Viewing the Policy](#viewing-the-policy).

4. Restart any Rex server that's running, so that it leaves out the listeners
   the policy turns off. See [Changing the Policy](#changing-the-policy).

To send the same policy to many machines, see
[macOS](#macos), [Windows](#windows) and [NixOS](#nixos).

## The Policy

A policy is JSON, with comments and trailing commas allowed, so you can explain
each setting in the policy itself. This example policy allows local use only:

```jsonc
{
  "version": 1,
  // Rex shows this name to the user when it turns a feature off.
  "managed_by": "Example Corp",
  // Turns off Tailscale, plain TCP listeners and pairing,
  // and any remote feature a later Rex adds.
  "allow_remote_access": false,
  // Allows no browser page to open a WebSocket to Rex.
  "websocket_origins": []
  // To keep old releases off, add the oldest Rex you allow:
  //   "minimum_version": "1.1.0",
  // A Rex older than that, or a build with no version, has every
  // remote feature turned off.
}
```

Every key is at the top level of the object:

| Key                   | What it does |
| --------------------- | ------------ |
| `version`             | Must be `1`. |
| `managed_by`          | The name of your organization. Rex shows it in every refusal. |
| `allow_remote_access` | `false` turns off Tailscale, plain TCP listeners and pairing, and any remote feature a later Rex adds. |
| `allow_tailscale`     | `false` turns off [built-in Tailscale](https://www.superlogical.com/rex/docs/linux/remote-access.md#built-in-tailscale), and the `tailnet://` and `tailnet-serve://` listeners. It doesn't stop [pairing](https://www.superlogical.com/rex/docs/security/privacy.md#pairing), even though pairing's relays are Tailscale's too. |
| `allow_anonymous`     | `false` turns off every [plain TCP listener](https://www.superlogical.com/rex/docs/linux/remote-access.md#plain-http), and `--allow-anonymous` itself. |
| `allow_pairing`       | `false` turns off pairing another device with Rex. |
| `websocket_origins`   | The only origin patterns that a server may allow with `--websocket-origin-pattern`. An empty list allows none. |
| `minimum_version`     | The oldest Rex that may run with its remote features on, such as `"1.1.0"`. An older Rex, or a development build, has every remote feature off. |

An `allow_` key set to `true` is the same as leaving it out. It can't turn on
a feature that another place turns off; if there are policies in multiple
lookup paths, Rex merges and creates the most restrictive union.

To turn off only some features, leave out `allow_remote_access` and set the
keys for those features. This policy turns off Tailscale and pairing, but
still lets people use a plain HTTP listener on a VPN:

```jsonc
{
  "version": 1,
  "managed_by": "Example Corp",
  "allow_tailscale": false,
  "allow_pairing": false,
}
```

`websocket_origins` compares each pattern a server is given with the list as
text, ignoring case. A pattern such as `*.example.com` is allowed only if the
list has `*.example.com` itself, not if it has a pattern that would match
the same sites.

Rex ignores a key it doesn't know, and `rex server device-policy` shows a
warning for it. So a policy written for a newer Rex still applies to an older
one. A known key with a value of the wrong type is different: Rex can't tell
what you meant, so it treats the policy as invalid. See
[Policy Location](#policy-location).

## Policy Location

| System  | Location                                                                 |
| ------- | ------------------------------------------------------------------------ |
| macOS   | `/Library/Application Support/rex/device-policy.jsonc`                   |
| macOS   | A [configuration profile](#macos) that sets `RexDevicePolicy` in the domain `com.superlogical.rex` |
| Linux   | `/etc/rex/device-policy.jsonc`                                           |
| FreeBSD | `/usr/local/etc/rex/device-policy.jsonc`                                 |
| Windows | `C:\Program Files\Rex\device-policy.jsonc`                               |
| Windows | The [registry value](#windows) `RexDevicePolicy` in `HKLM\SOFTWARE\Policies\Superlogical\Rex` |

Every location holds the same text format: the JSON (with comments) text.

**Only an administrator may be able to write the policy.** Rex refuses a file
that anyone else could have written, and then turns every remote feature off
to be safe:

- On macOS, Linux and FreeBSD, the file and its directory must be owned by
  root, and neither may be writable by its group or by other users. The file
  can't be a symbolic link.
- On Windows, the file and its folder must be owned by Administrators, SYSTEM
  or TrustedInstaller, and no other account may write them. A file copied into
  `C:\Program Files` gets the right access already. The registry key follows
  the same rules.

Rex reads only a profile's forced value on a Mac, never one from
`defaults write`, and never the registry key under `HKEY_CURRENT_USER`,
because people can write both. No flag, environment variable or setting can
point Rex at another policy or turn one off.

When more than one place holds a policy, Rex applies the strictest value of
each key.

**An invalid policy or a policy with improper permissions (user written)
forces all features off.** To be safe, in the case of misconfiguration or
tampering, Rex disables all features controlled by policy, since it can't
be sure what the true intention was.

## macOS

On a Mac, you can send the policy in a configuration profile, through your
mobile device management (MDM) service, in place of the file. The profile
sets the key `RexDevicePolicy` in the preference domain `com.superlogical.rex`.

**The value must be one string, the whole policy.** It isn't a dictionary of
settings. In a service that builds a profile from a form of keys and values,
add the key `RexDevicePolicy` with the type String, in the domain
`com.superlogical.rex`, and paste the whole policy as its value.

Use a profile for the whole Mac. A profile for one user doesn't apply to a Rex
that runs as another user.

## Windows

On Windows, you can put the policy in the registry value `RexDevicePolicy` in
`HKLM\SOFTWARE\Policies\Superlogical\Rex` in place of the file, with any tool
that writes registry values. The value is the whole policy, as `REG_SZ`, or
as `REG_MULTI_SZ` with one string for each line.

**Leave out blank lines in a `REG_MULTI_SZ`.** The value ends at its first
empty string, so Rex would read only the lines before it.

## NixOS

On NixOS, set the policy with `programs.rex.devicePolicy`, not by writing the
file yourself. Each attribute is a key of the policy, and the module adds
`version = 1`:

```nix
{
  imports = [ rex.nixosModules.rex ];

  programs.rex.devicePolicy = {
    managed_by = "Example Corp";
    allow_remote_access = false;
    websocket_origins = [ ];
  };
}
```

The module writes `/etc/rex/device-policy.jsonc`. The option is under
`programs.rex`, and works without `services.rex.enable`, because the policy
covers every Rex on the machine, not only the shared server.

**Don't write the file with `environment.etc`.** By default, it makes the file
a symbolic link into the Nix store, and Rex refuses a policy file that's a
symbolic link, then turns every remote feature off. The option writes a real
file, owned by root. See [The NixOS Module](https://www.superlogical.com/rex/docs/linux/installation.md#the-nixos-module).

## Viewing the Policy

`rex server device-policy` reads the policy on this machine and says what it
turns off. It needs no server and no administrator rights:

```sh
rex server device-policy
```

On a Windows PC whose registry holds the policy above, it prints:

```
policy: managed by Example Corp
remote access: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
tailscale: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
anonymous listeners: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
pairing: locked: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
websocket origins: none: websocket_origins limits browser origins in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
store: file C:\Program Files\Rex\device-policy.jsonc: absent
store: registry HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy: valid
```

Each feature is `allowed`, or `locked` with the key and the place that turned
it off. Each `store` line is a place Rex looks, with what it found there:

| State       | Meaning                                                                |
| ----------- | ---------------------------------------------------------------------- |
| `absent`    | No policy here                                                         |
| `valid`     | A policy that Rex applies                                              |
| `untrusted` | A policy that Rex can't read or trust, with the reason. Every remote feature is off. |

On a Mac, the profile is a store too. Its line ends with `(whole Mac)` or
`(this user only)` when Rex can tell which kind of profile set it. A machine
with no policy prints:

```
policy: none
remote access: allowed
tailscale: allowed
anonymous listeners: allowed
pairing: allowed
websocket origins: any
store: file /Library/Application Support/rex/device-policy.jsonc: absent
store: profile com.superlogical.rex:RexDevicePolicy: absent
```

The command exits with status 1 if any store is `untrusted`, and 0 otherwise,
so an install script can check its work. `--json` prints the same as JSON,
with each store's policy as it holds it.

The command reads the policy as it is now. A server that's already running may
still have listeners from before a change. See
[Changing the Policy](#changing-the-policy).

## Errors and Warnings

When the policy turns off something a person asks for, Rex says which feature
is off, why, and who manages the policy. Turning on Tailscale gives:

```
Error: Tailscale is turned off by the device policy that Example Corp manages on this machine: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy.
Only an administrator of this machine can change its device policy, so ask whoever manages it. To see the policy, run 'rex server device-policy' on this machine.
```

A server started with options that the policy turns off still starts, without
them, and `rex server start` prints a warning for each one it left out:

```
Rex server running at npipe:////./pipe/rex-S-1-5-21-252691359-3695394007-362392139-1000 (pid 11344)
warning: the device policy turned off --allow-anonymous: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
warning: the device policy turned off --extra-listen http://127.0.0.1:7297: allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy
```

A server that starts in the background, such as a service, writes the same
lines to its log instead. See [Logs](https://www.superlogical.com/rex/docs/windows/running.md#logs) and
[Shared Server Logs](https://www.superlogical.com/rex/docs/linux/shared-server.md#logs).

The one case where a server doesn't start is a TCP address in `--listen`
while the policy turns off plain TCP listeners, because it would have nothing
left to listen on. The error says to listen on a Unix socket or named pipe
instead.

**Nobody but an administrator can change the policy.** If you need a feature
it turns off, ask whoever manages the machine. `rex server device-policy`
shows what the policy says.

## Changing the Policy

Rex reads the policy again each time it checks it, with no cache, so it sees
a change at once. What a running server does about the change depends on the
feature:

| Change                                    | Takes effect                                                 |
| ----------------------------------------- | ------------------------------------------------------------ |
| Turning on Tailscale or pairing           | At once. The server checks the policy on each request.       |
| A Tailscale node or pairing that's running | Within about a minute. The server checks once a minute and stops it. |
| Listeners and `--tailscale` at startup    | When the server next starts                                  |
| `websocket_origins`                       | When the server next starts                                  |

**A running server keeps its listeners.** A TCP, `tailnet://` or
`tailnet-serve://` listener it opened before the policy changed keeps serving
until the server restarts. To apply a new policy to listeners right away,
restart each server on the machine, such as with `rex server stop`, or by
restarting its service. The [login server](https://www.superlogical.com/rex/docs/linux/login-server.md) works the
same way.

When the policy turns off a Tailscale node that's running, the node stops the
same way `rex server tailscale off` stops it. It keeps its login, and every
connection through it ends. The server's log says why:

```
2026/12/07 15:17:05 WARN  the device policy turned off something that was running command="rex server run" item=Tailscale setting=allow_tailscale reason="allow_remote_access is false in the device policy at HKLM\SOFTWARE\Policies\Superlogical\Rex\RexDevicePolicy" managed_by="Example Corp"
```

**Tailscale stays off after the policy allows it again**, until someone turns
it on with `rex server tailscale on`, or the server restarts with
`--tailscale`. Pairing comes back by itself: paired devices stay in the list,
and the server serves them again within about two minutes of the policy
allowing pairing.
