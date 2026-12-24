---
title: "Privacy & Telemetry"
canonical_url: https://www.superlogical.com/rex/docs/security/privacy
---

# Privacy & Telemetry

**Rex doesn't collect telemetry.** It has no usage analytics, no crash
reporting of its own, and no account or license checks.

This page lists every network connection Rex makes, when it makes it,
and what it sends, for each part of Rex. The [Network Endpoints](#network-endpoints)
section lists every host and port Rex may connect to and under what
circumstance. Programs you run inside Rex aren't covered. They make their own
connections, and we don't control them.

This is manually maintained. If anything here is wrong, please apply
[Hanlon's razor](https://en.wikipedia.org/wiki/Hanlon%27s_razor): assume
it's a mistake, not malice, and report it to us so we can fix it.

## Rex for Mac

### Update Checks

Rex for Mac checks for new versions about once a day, or once an hour on
the Snapshot channel, by downloading a signed feed of releases from
`blob.superlogical.com`. It checks at launch only if that much time has
passed since the last check. Update checks can't be turned off.

Each check sends only what any web request does:

- Your IP address.
- A user agent with the app's name and version, Sparkle's version, and
  `(macOS)`.

It doesn't send an account, a device identifier, a system profile, or
anything about how you use Rex.

Rex fetches a release's notes from `blob.superlogical.com` only when you
open them. The request names only the product and the version.

### The Local Server

Rex for Mac runs a Rex server on your Mac and talks to it over a Unix
socket, so that traffic never leaves your machine. The app starts it
without any network listeners or Tailscale.

### Remote Servers

Rex for Mac connects only to the servers you add. It stays connected to
them, and reconnects at launch, until you remove them. It doesn't look
for servers on your network.

## Rex for iOS

Rex for iOS doesn't collect telemetry of its own. Apple collects some
data for every app, and shares it with Superlogical only if you allow it.

### Crash Reports and Analytics

If **Share With App Developers** is on, in **Settings > Privacy &
Security > Analytics & Improvements**, Apple sends us:

- Crash reports, with the device model, iOS version, app version, and
  where in Rex's code the crash happened.
- Diagnostics such as hangs, slow launches, and heavy battery or disk use.
- App Store analytics, such as sessions and active devices. This data
  is combined with other users' so no one person can be identified.

None of this data includes any extra app-specific metadata such as
your server list, names, session layouts, terminal contents, etc. It is
only the generic app data that all App Store apps report. With
**Share With App Developers** off, Apple doesn't send us any of it.

Apple always reports how many times Rex was downloaded, as it does for
every app, whatever this setting is.

If you use a TestFlight build (a preview release), TestFlight sends us
crash reports and any feedback you submit, regardless of the **Share With
App Developers** setting. This is a requirement of TestFlight.

### Updates

Rex for iOS never checks for updates itself. The App Store or TestFlight
updates it. It fetches [release notes](#release-notes) only when you open
**What's New**.

### Tailscale

Rex for iOS has its own [built-in Tailscale](https://www.superlogical.com/rex/docs/reference/ios-settings.md#tailscale),
which is off until you sign in to it in **Settings > Tailscale**. While
it's on, it connects to Tailscale's servers, or to the control server you
chose, and to the other devices on your tailnet, like any Tailscale device.

It sends its logs to Tailscale only if you turn on
[Send Logs to Tailscale](https://www.superlogical.com/rex/docs/reference/ios-settings.md#setting-tailscale-send-logs-to-tailscale).
A tailnet with network flow logs turned on requires it. Superlogical does
not see these logs.

### Remote Servers

Rex for iOS connects only to the servers you add, the same way Rex for
Mac does. It doesn't look for servers on your network.

## Rex for Windows

Rex for Windows is still in testing, so it has Preview and Snapshot
releases only. It makes the same kinds of connections as Rex for Mac.

### Updates

Rex for Windows checks for new versions about once a day, or once an hour
on the Snapshot channel, by downloading a signed feed of releases from
`blob.superlogical.com`. It checks at launch only if that much time has
passed since the last check.

Each check sends your IP address, and a user agent with the app's name and
version and `(Windows)`.

Like Rex for Mac, it asks `blob.superlogical.com` about a server channel
only if you choose one in **Settings > Server**, and fetches
[release notes](#release-notes) only when you open them.

### The Local Server

Rex for Windows runs a Rex server on your PC and talks to it over a named
pipe that only your account can open. The app starts it without any
network listeners or Tailscale.

### Remote Servers

Rex for Windows connects only to the servers you add. It stays connected
to them, and reconnects at launch, until you remove them.

## Rex Server (All Platforms)

With default settings, the Rex server and the `rex` CLI make no outbound
connections.

### Updates

The server never checks for updates itself.

On Linux and FreeBSD, your system's package manager updates it along with
your other packages, from `pkgs.superlogical.com`. The install script
downloads from `pkgs.superlogical.com` and from `blob.superlogical.com`.

With Nix, your flake fetches Rex from `pkgs.superlogical.com` and
`blob.superlogical.com` when you update it.

On Windows, WinGet checks Rex's WinGet source at `pkgs.superlogical.com` and
downloads from `blob.superlogical.com`, but only when a `winget` command names
the source with `--source rex`.

These requests send only what the package manager or Nix always sends,
such as your IP address and its user agent.

`winget list` and `winget upgrade` normally send each source the product
codes, names and publishers of the programs installed on your PC. Rex's
WinGet source declares those fields unsupported, so WinGet leaves them out
of its searches, and the source never learns what else you have
installed. It answers from the list of Rex releases, and doesn't record
the searches it receives.

### Remote Servers

The CLI connects to another server only when you name one, with
`--server`, `REX_SERVER`, `rex home`, or `rex hosts`.

### Installing over SSH

`rex server install ssh://HOST` downloads the install script from
`pkgs.superlogical.com` on your machine, then runs it on HOST over SSH.
HOST then downloads Rex the same way the install script always does.

### Pairing

Pairing is a system within Rex that allows a client or server to connect
to another Rex server from any network, without a VPN, open port, or
any account.

Pairing is built on top of Tailscale's [Tailcat](https://tailscale.com/tailcat)
system. This doesn't require any account signup. The system works by
utilizing a global relay to establish an initial connection. If a direct
connection after that is possible, the connection is moved to direct.

Traffic between the two sides is encrypted end to end. The relay host can
see each side's IP address and public key, and how much data they send in bytes,
but not what they send.

Superlogical currently has an agreement with Tailscale to utilize their
global relay fleet. The relays are owned and managed by Tailscale, but
pairing doesn't require or use a Tailscale account, doesn't join any tailnet,
and Tailscale can't read any of the traffic passing through.

A server starts pairing only when its owner asks to pair a device. While
a pairing link is open or any device is paired, the server:

- Fetches the relay list from `relays.superlogical.com` when it starts,
  and about once an hour after that. Each request sends your IP address
  and a user agent with Rex's version, such as `rex/1.0.2`.
- Stays connected to two relays from the list. It measures which relays
  are nearest when it first chooses them.
- Connects directly to a paired device over UDP when it can, and asks your
  router to open a port for that with UPnP, NAT-PMP, or PCP.

A device that pairs with a server, or connects to a paired server, does
the same from its side, through its own Rex server. With no device paired
and no pairing link open, the server makes none of these connections.

### Built-in Tailscale

[Built-in Tailscale](https://www.superlogical.com/rex/docs/linux/remote-access.md#built-in-tailscale) is off
until you turn it on. When it's on, the server runs its own Tailscale
device, which connects to Tailscale like any other device does:

- Tailscale's coordination server, or the control server you chose, to
  sign in and join your tailnet. The device tells it that it's a Rex
  server, and which version.
- Tailscale's relay servers, and other devices on your tailnet.
- Your router, to open a port with UPnP, NAT-PMP, or PCP.
- Let's Encrypt, for the server's HTTPS certificate.

The Tailscale device also uploads its logs and client metrics to
Tailscale, as Tailscale's own apps do by default. These are Tailscale's
logs about the connection, not your terminal contents. If your tailnet's
admin turns on network flow logs, those go to Tailscale too.
[Tailscale's privacy policy](https://tailscale.com/privacy-policy) covers
this data. None of it goes to Superlogical.

### Your Machine's Tailscale

With Tailscale Serve or a tailnet address, Rex only asks the Tailscale
already installed on your machine who is connecting, over its local
socket, and makes no connections of its own.

## Network Endpoints

These are all the hosts that Rex connects to. Every connection is
outbound, and Rex needs none of them to work on one machine.

| Host | Port | Used by | When | To turn it off |
| ---- | ---- | ------- | ---- | -------------- |
| `blob.superlogical.com` | TCP 443 | Rex for Mac | [Update checks](#update-checks), about once a day | Can't be turned off |
| `blob.superlogical.com` | TCP 443 | Rex for Windows | [Update checks](#rex-for-windows), about once a day | **Automatically Check for Updates** |
| `blob.superlogical.com` | TCP 443 | Rex for Mac and Windows | Downloading an update, or a server from a [server channel](#server-versions) | Download updates by hand, and keep the Bundled server |
| `blob.superlogical.com` | TCP 443 | Rex for Mac, iOS and Windows | [Release notes](#release-notes), when you open them | Don't open them |
| `blob.superlogical.com` | TCP 443 | Install script, Nix, WinGet | Installing or updating Rex | Install from a package repository |
| `pkgs.superlogical.com` | TCP 443 | Package managers, install script, Nix, WinGet | Installing or updating Rex | Remove Rex's repository |
| `pkgs.superlogical.com` | TCP 443 | `rex` CLI | [`rex server install ssh://HOST`](#installing-over-ssh) | Don't run it |
| `dl.superlogical.com` | TCP 443 | Everything that uses `blob.superlogical.com` or `pkgs.superlogical.com` | When either host sends a request on to it | Turn off what sent it |
| `relays.superlogical.com` | TCP 443 | Rex server | While [pairing](#pairing) is on, about once an hour | [A device policy](#with-a-device-policy) |
| Each host in the relay list | TCP 443, UDP 3478 | Rex server | While [pairing](#pairing) is on | [A device policy](#with-a-device-policy) |
| The other paired device | UDP, any port | Rex server | While [pairing](#pairing) is on, when a direct path works | [A device policy](#with-a-device-policy) |
| Your router | UDP 5351, UDP 1900 | Rex server | While pairing or built-in Tailscale is on | [A device policy](#with-a-device-policy) |
| [Tailscale's servers](https://tailscale.com/kb/1082/firewall-ports) | See Tailscale's list | Rex server, Rex for iOS | While [built-in Tailscale](#built-in-tailscale) is on | Off unless you turn it on |
| `acme-v02.api.letsencrypt.org` | TCP 443 | Rex server | While built-in Tailscale is on, for its HTTPS certificate | Off unless you turn it on |
| [Apple's servers](https://support.apple.com/en-us/101555) | See Apple's list | Rex for iOS | App Store and TestFlight updates, and [crash reports](#crash-reports-and-analytics) | See [Rex for iOS](#rex-for-ios) |
| Servers you add | The port you give | Every Rex app, `rex` CLI | While the server is in your list, or when you name it | Remove the server |

**Allow Superlogical's hosts by DNS name.** The addresses behind them can
change without notice. `blob.superlogical.com` and `pkgs.superlogical.com`
redirect most requests, including update feeds and downloads, to
`dl.superlogical.com`, so allow all three.

**The relay hosts are in the relay list.** Rex reads it from
[`https://relays.superlogical.com/v1/relays.json`](https://relays.superlogical.com/v1/relays.json).
Each entry's `host` is a relay, on TCP 443 and UDP 3478 unless the entry
gives a `port` or a `stun_port`. The list can move a relay to another host
without a new release of Rex, so check it when you update your rules.

The relays in the list are Tailscale's, such as `derp1f.tailscale.com`.
Tailscale renames and replaces them without notice, so allow
`*.tailscale.com` on TCP 443 and UDP 3478 instead of each name. A network
that blocks `tailscale.com` blocks pairing.

For built-in Tailscale and Apple, use their own lists, linked in the table.
They change them without telling us.

### Device Policy

A [device policy](https://www.superlogical.com/rex/docs/server/device-policy.md) turns off endpoints for every Rex
server on a machine, including the one in Rex for Mac or Rex for Windows:

| Policy key | Stops |
| ---------- | ----- |
| `allow_tailscale: false` | Tailscale's servers, Let's Encrypt, and the router, for built-in Tailscale. Not pairing, though its relays are Tailscale's too |
| `allow_pairing: false` | `relays.superlogical.com`, the relays in its list, the other paired device, and the router, for the server's pairing |
| `allow_remote_access: false` | All of the above |

A running server stops these within about a minute of the policy turning
them off. See [Changing the Policy](https://www.superlogical.com/rex/docs/server/device-policy.md#changing-the-policy).

**A policy doesn't stop the rest of the table.** Update checks, release
notes, package managers, servers you add, and Rex for iOS go on as before.
