---
title: "Adopt Rex at Work"
canonical_url: https://www.superlogical.com/rex/docs/security/adopt-rex-at-work
---

# Adopt Rex at Work

If you'd like to adopt Rex at work, but need support from our team in working
with IT, Security, or procurement, we'd love to collaborate to make Rex more
accessible in these environments. Please register here with your work email and
we will let you know next steps as we have capacity.


## Our Roadmap

As of this writing, we are actively working on a number of important issues to ensure
we can meet the requirements of larger organizations running Rex.

First, it is worth acknowledging Rex is a highly privileged application. Because it is a
terminal multiplexer, and a multiplexer in general, it requires special access to devices
it runs on, and a high degree of trust from users running it.

With this privilege comes a lot of value – Rex can truly help developers with their workflows
and experience, notably while using agents and using multiple devices, like sandboxes, secure environments,
or mobile devices.

Rex is also a relatively new application, and though [the team](https://www.superlogical.com/vision#team) building it has spent
decades maintaining enterprise software, we are still early in developing the configurations
and controls to manage risk using Rex.

Below, our roadmap, which we will continually update as improvements are made.

| Item | Description | Status |
| ---- | ----------- | ------ |
| [Privacy Policy](https://www.superlogical.com/privacy) | How Superlogical handles personal information. | Complete |
| [MDM policy configuration](https://www.superlogical.com/rex/docs/server/device-policy.md) | Turn off features of Rex, such as Tailscale or all network access, on the machines your organization manages. Set it with a file, a macOS configuration profile, or the Windows registry. | Complete |
| [Documented network egress](https://www.superlogical.com/rex/docs/security/privacy.md#network-endpoints) | Every host and port Rex may connect to, and when, for firewalls and network policies. | Complete |
| Authentication and authorization | A full authentication and authorization system built into Rex, so a server can check who someone is without relying on the network. **Note:** Today, Rex [trusts a caller based only on how they connect](https://www.superlogical.com/rex/docs/linux/remote-access.md), such as their SSH login or Tailscale identity. | Planned |
| Binary signing and verification | Signed releases of Rex, and a way to verify them. | Complete, docs in progress |
| [EULA](https://www.superlogical.com/terms) | The terms for using Rex. | Complete |
| VDP Program | A vulnerability disclosure program, for reporting security issues in Rex to us. | Private on HackerOne, public soon |
| Independent review | An independent review of the Rex Server and of our internal controls, published when it concludes. | In progress |
| SOC 2 and transparent organizational controls | We deeply value the security of Rex, and we've been working through the adoption of a formal control framework since the beginning of our organization, alongside building a culture of security and corporate controls. We will enter our first audit window and provide more transparency in our trust center as it concludes. | In progress |
| Feature-limited builds | Network features, such as Tailscale, run as separate plugin binaries outside the Rex Server, so they can be disabled or blocked. | Complete |



For more, please register above and we are happy to partner and help assist with adoption of Rex.
