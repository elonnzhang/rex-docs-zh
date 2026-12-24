---
title: "Post-quantum (PQC)"
canonical_url: https://www.superlogical.com/rex/docs/security/post-quantum
---

# Post-quantum Cryptography (PQC)

In December 2026, the NSA, CISA and the Office of the National Cyber
Director issued a
[joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)
on recent advances that affect some of today's cryptography, and the NSA
published an
[advisory](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)
urging a faster move to post-quantum cryptography.

This was followed by numerous statements from companies that serve much
of the internet.
[Amazon, Anthropic, Apple, Google, OpenAI, and others](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)
published a joint statement backing the U.S. government's guidance.
Google [moved its own post-quantum deadline](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/)
up to 2029, the year
[Cloudflare](https://blog.cloudflare.com/post-quantum-roadmap/) is also
aiming for.

That's raised a lot of questions about the state of post-quantum
cryptography in software on all of our systems. Superlogical and Rex are
in critical security positions, so we're committed to supporting this
transition.

This page explains where Rex already uses post-quantum cryptography, where
it doesn't yet, and what you can do about the gaps. It covers each kind of
connection Rex makes, the signatures on Rex's packages and apps, how to
check Rex's signing keys yourself, and our roadmap for the rest.

## Connections

| Connection | Key exchange | Post-quantum |
| ---------- | ------------ | ------------ |
| Rex's TLS connections | X25519MLKEM768 | Yes |
| Superlogical's domains | X25519MLKEM768 | Yes |
| Pairing's DERP relays | X25519MLKEM768 | Yes |
| Built-in Tailscale, between devices | WireGuard with ML-KEM-768 | Yes, with peers that support it |
| Built-in Tailscale, to Tailscale's servers | X25519 | No |
| Pairing tunnels | WireGuard with a pre-shared key | Yes |
| `ssh://` remotes | Whatever your system `ssh` picks | Depends on your `ssh` |
| Rex for iOS's SSH client | Classical only | No |

The connections that aren't post-quantum ready are upstream issues:

- Built-in Tailscale's connections to Tailscale's own coordination servers
  use X25519. The coordination server signs your device in and tells it about its
  peers, but your terminal traffic never passes through it. Traffic that
  goes through one of Tailscale's relay servers is still protected by the
  WireGuard handshake between your devices.
- Rex for iOS's SSH client offers only classical key exchanges, because
  swift-nio-ssh, the library it's built on, has no post-quantum one yet.
  See [Rex for iOS](#rex-for-ios).

`ssh://` remotes depend on the `ssh` on your machine. See [SSH](#ssh).

### TLS

The Rex server's HTTPS listener, the client's websocket connection to a
server, connections over your tailnet, and the
[login server](https://www.superlogical.com/rex/docs/linux/login-server.md) all use TLS. Rex is built with Go,
which offers the hybrid X25519MLKEM768 key exchange by default.

`pkgs.superlogical.com`, `blob.superlogical.com`, `dl.superlogical.com` and
`relays.superlogical.com` negotiate X25519MLKEM768 too, with any client
that offers it. So do pairing's relays, which are Tailscale's relay servers.

### Built-in Tailscale

[Built-in Tailscale](https://www.superlogical.com/rex/docs/linux/remote-access.md#built-in-tailscale) uses a hybrid
ML-KEM-768 WireGuard handshake with other devices that support it. Older
Tailscale devices fall back to the classical handshake.

## SSH

An `ssh://` remote runs your system `ssh` via a subprocess, with your own
config, so it's as post-quantum ready as you configure it. OpenSSH 10.0 and
later use the post-quantum `mlkem768x25519-sha256` by default, with any server
that supports it. There are two important exceptions documented below.

To see which method a host uses, run:

```sh
ssh -v build.example.com true 2>&1 | grep 'kex: algorithm'
```

### macOS

**On macOS, `ssh://` remotes may not use a post-quantum key exchange.**
Apple's `ssh` reads `/etc/ssh/crypto.conf`, which puts the classical
`ecdh-sha2-nistp256` first. Since every server supports it, macOS picks it
even when the server supports a post-quantum method.

Run the check above to see what your hosts use. If you need post-quantum
SSH from a Mac, look into how your version of macOS configures `ssh`, or ask
whoever manages your Mac, before you change it.

This was verified as of macOS 27.2.1.

### Windows

On Windows, `ssh://` remotes don't use a post-quantum key exchange. The
OpenSSH built into Windows is version 9.5, which has no ML-KEM or any other
post-quantum method.

Run the check above to see what your hosts use. If you need post-quantum
SSH from Windows, look into a newer OpenSSH for your version of Windows, or
ask whoever manages your PC, before you change it.

This was verified as of Windows 11 26H2 (build 26300.10248).

### Rex for iOS

Rex for iOS has its own SSH client, which doesn't support a post-quantum
key exchange yet. It's waiting on the SSH library it's built on. See the
[Roadmap](#roadmap).

## Signatures

Rex application signatures are all classical for now.

None of the package managers Rex supports can check a post-quantum signature
from a third-party repository yet, so Rex's own package keys are RSA-4096.
They don't use the 256-bit elliptic curves that the December 2026 advisories
put in doubt.

| What's signed | How it's signed | Key |
| ------------- | --------------- | --- |
| apt, rpm and pacman packages | OpenPGP | RSA-4096 |
| Alpine packages and the FreeBSD catalogue | apk's and pkg's own RSA signatures, over SHA-256 | RSA-4096 |
| Rex for Windows | Authenticode, through Azure Artifact Signing | Microsoft's |
| Rex for Mac and the macOS server binary | Developer ID and notarization | Apple's |
| Rex for Mac updates | Sparkle's Ed25519 signature, with the code signature check | Ed25519 |

The last three will move to post-quantum signatures when Microsoft, Apple,
and Sparkle support it.

## Verifying the Keys

You can check the keys your system trusts for Rex against the fingerprints
below. Rex's packages keep them up to date in these places, as
[Package Contents](https://www.superlogical.com/rex/docs/linux/installation.md#package-contents) explains.

| Packages | Where the key goes |
| -------- | ------------------ |
| apt | `/usr/share/keyrings/rex-archive-keyring.gpg`, from `rex-archive-keyring` |
| dnf, yum and zypper | rpm's keyring, from `https://pkgs.superlogical.com/rex/keys/rex.asc` |
| pacman | pacman's keyring, from `rex-keyring` |
| Alpine | `/etc/apk/keys/hello@superlogical.com-33cd23a8.rsa.pub`, from `rex-keys` |
| FreeBSD | `/usr/local/etc/pkg/fingerprints/rex/trusted/hello@superlogical.com-33cd23a8`, from `rex` |

### OpenPGP

apt, rpm and pacman use the same OpenPGP key. Its primary key only
certifies the signing subkey, and isn't kept on the machines that build
Rex. The subkey signs the packages.

| Key | Fingerprint |
| --- | ----------- |
| Primary | `E28636AC71905C6DDE40C1EDFAA6B80F641307A7` |
| Signing subkey | `E032B88AE0C279B9EA9BDF27C00363666EE29BCE` |

On Debian and Ubuntu:

```sh
gpg --show-keys /usr/share/keyrings/rex-archive-keyring.gpg
```

On Arch:

```sh
sudo pacman-key --finger E28636AC71905C6DDE40C1EDFAA6B80F641307A7
```

For rpm, or to check the key before you install anything:

```sh
curl -fsSL https://pkgs.superlogical.com/rex/keys/rex.asc | gpg --show-keys
```

Each should show both fingerprints, and `rsa4096` for both keys.

### Alpine and FreeBSD

Alpine and FreeBSD use the same RSA-4096 key. FreeBSD trusts it by the
SHA-256 of the key file:

```
6dfabd3946c5385afc3bb49bf983c88ab5a9149fdbeb8a5e9d3c950ec01bdfec
```

On Alpine:

```sh
sha256sum /etc/apk/keys/hello@superlogical.com-33cd23a8.rsa.pub
```

On FreeBSD, the `fingerprint` line should match:

```sh
cat /usr/local/etc/pkg/fingerprints/rex/trusted/hello@superlogical.com-33cd23a8
```

## Roadmap

As of December 2026, this is where each part stands. We'll update it as
each item moves.

| Item | Description | Status |
| ---- | ----------- | ------ |
| [TLS](#tls) | Post-quantum key exchange for every TLS connection Rex makes. | Complete |
| [Built-in Tailscale](#built-in-tailscale) | Post-quantum WireGuard between Tailscale devices. | Complete |
| [Pairing](https://www.superlogical.com/rex/docs/security/privacy.md#pairing) | A pre-shared key in every pairing tunnel's handshake. | Complete |
| [SHA-256 Alpine signatures](#signatures) | Alpine packages signed with SHA-256 in place of SHA-1. | Complete |
| [Key update packages](https://www.superlogical.com/rex/docs/linux/upgrading.md#signing-keys) | Packages that keep Rex's signing keys up to date on your system, so a new key doesn't need the install script. | Complete |
| Post-quantum signing key | A post-quantum signing key, installed alongside the RSA key. | Planned |
| Post-quantum rpm signatures | rpm packages signed with the new key too. | Planned, once the key is widely installed |
| Other post-quantum package signatures | apt, pacman, Alpine and FreeBSD packages signed with the new key. | Waiting on each package manager |
| [Post-quantum SSH in Rex for iOS](#rex-for-ios) | A post-quantum key exchange in Rex for iOS's SSH client. | Waiting on swift-nio-ssh |
| Post-quantum code signing | Post-quantum signatures on Rex for Windows and Rex for Mac. | Waiting on Microsoft and Apple |
