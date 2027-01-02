---
title: "Windows Settings"
canonical_url: https://www.superlogical.com/rex/docs/reference/windows-settings
---

# Windows Settings

This page lists every setting in Rex for Windows and where to find it.

<div class="reference-page settings" hidden></div>

## Server

### Rex Server

 In Settings > Server > Rex Server.

| Setting | Description |
| --- | --- |
| <span id="setting-rex-server-install-rex-server-as-a-system-service" data-entry="Install Rex Server as a System Service"></span>Install Rex Server as a System Service | This requires admin privileges. <span hidden>In Settings &gt; Server &gt; Rex Server.</span> |

### Tailscale

 In Settings > Server > Tailscale.

| Setting | Description |
| --- | --- |
| <span id="setting-tailscale-serve-over-tailscale" data-entry="Serve over Tailscale"></span>Serve over Tailscale | Connect to your local Rex server over your Tailnet. <span hidden>In Settings &gt; Server &gt; Tailscale.</span> |
| <span id="setting-tailscale-limit-access-to-your-tailscale-account" data-entry="Limit access to your Tailscale account"></span>Limit access to your Tailscale account | Rex will verify the caller is signed in to your Tailscale account. <span hidden>In Settings &gt; Server &gt; Tailscale.</span> |
| <span id="setting-tailscale-preferred-hostname" data-entry="Preferred Hostname"></span>Preferred Hostname | Used to generate the Tailscale address. <span hidden>In Settings &gt; Server &gt; Tailscale.</span> |
| <span id="setting-tailscale-tailscale-tags" data-entry="Tailscale Tags"></span>Tailscale Tags | Optional. Run as a tagged device so your tailnet's policy decides who can connect. <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>tag, acl, policy, tagged, device</span> |
| <span id="setting-tailscale-tailscale-control-server" data-entry="Tailscale Control Server"></span>Tailscale Control Server | Optional. The URL of a self-hosted control server. Leave empty to use Tailscale. <span hidden>In Settings &gt; Server &gt; Tailscale.</span> <span hidden>headscale, login, server, url, self-hosted, coordination</span> |

### Server Version

 In Settings > Server > Server Version.

| Setting | Description |
| --- | --- |
| <span id="setting-server-version-server-channel" data-entry="Server Channel"></span>Server Channel | Bundled: The server that comes with Rex. Snapshot: Bleeding edge. A new build of every change, so expect some instability. Preview: Tagged builds for testers. Stable: Releases for everyone. Not available yet. Needs Developer Mode. <span hidden>In Settings &gt; Server &gt; Server Version.</span> |
| <span id="setting-server-version-executable-path" data-entry="Executable Path"></span>Executable Path | The rex executable Rex runs for the local server and SSH hosts, such as C:\Users\you\Applications\Rex\rex.exe. Empty uses the server that comes with Rex. Use it when a policy only lets programs run from certain folders. <span hidden>In Settings &gt; Server &gt; Server Version.</span> <span hidden>rex.exe, executable, binary, path, server, ssh, policy, applocker, gpo</span> |

## General

### Installation

 In Settings > General > Installation.

| Setting | Description |
| --- | --- |
| <span id="setting-installation-start-rex-at-login" data-entry="Start Rex at Login"></span>Start Rex at Login |  <span hidden>In Settings &gt; General &gt; Installation.</span> |

### Updates

 In Settings > General > Updates.

| Setting | Description |
| --- | --- |
| <span id="setting-updates-update-channel" data-entry="Update Channel"></span>Update Channel | Stable: Releases for everyone. Not available yet. Preview: Tagged builds for testers. Snapshot: Bleeding edge. Every commit that passes CI, so expect some instability. Needs Developer Mode. <span hidden>In Settings &gt; General &gt; Updates.</span> |
| <span id="setting-updates-check-for-updates" data-entry="Check for updates"></span>Check for updates | How often Rex checks for updates in the background. Automatic checks every day, or every hour on Snapshot. With Manually, Rex only checks when you ask it to. <span hidden>In Settings &gt; General &gt; Updates.</span> <span hidden>how often, frequency, interval, schedule, hourly, daily, weekly, hour, day, week, automatically, manually, never, off, disable, stop</span> |
| <span id="setting-updates-download-new-updates-when-available" data-entry="Download New Updates When Available"></span>Download New Updates When Available | Downloads updates in the background and asks to install. <span hidden>In Settings &gt; General &gt; Updates.</span> |
| <span id="setting-updates-automatically-install-updates" data-entry="Automatically Install Updates"></span>Automatically Install Updates | Install updates as soon as they're found. They apply after Rex restarts. <span hidden>In Settings &gt; General &gt; Updates.</span> |

### App

 In Settings > General > App.

| Setting | Description |
| --- | --- |
| <span id="setting-app-app-icon" data-entry="App Icon"></span>App Icon | The icon Rex shows in the taskbar, Alt+Tab, the Start menu and on its desktop shortcut. <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>icon, taskbar, alt+tab, titlebar, rexie, vibe, shell, spookie, alternate</span> |
| <span id="setting-app-show-tray-icon" data-entry="Show Tray Icon"></span>Show Tray Icon | Show Rex in the notification area while the server is running. <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>notification area, system tray, taskbar, menu bar</span> |
| <span id="setting-app-restore-window-position" data-entry="Restore Window Position"></span>Restore Window Position | Reopen the window where it was, and at the size it was, when Rex last closed. <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>remember, size, placement, position, location, startup, launch</span> |
| <span id="setting-app-minimize-to-tray-on-quit" data-entry="Minimize to Tray on Quit"></span>Minimize to Tray on Quit | Keep Rex in the tray after the last window closes. <span hidden>In Settings &gt; General &gt; App.</span> <span hidden>notification area, system tray, close, last window</span> |

### Client Info

 In Settings > General > Client Info.

| Setting | Description |
| --- | --- |
| <span id="setting-client-info-label" data-entry="Label"></span>Label | Name this computer in client lists and for targeting it from rex commands. <span hidden>In Settings &gt; General &gt; Client Info.</span> |
| <span id="setting-client-info-remote-control" data-entry="Remote Control"></span>Remote Control | Let Rex and other clients perform actions in this app. <span hidden>In Settings &gt; General &gt; Client Info.</span> |

## Remote Hosts

### SSH

 In Settings > Remote Hosts > SSH.

| Setting | Description |
| --- | --- |
| <span id="setting-ssh-ssh-agent" data-entry="SSH agent"></span>SSH agent | Where ssh finds keys for ssh:// hosts: the Windows agent, or a custom agent's socket. <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>ssh-agent, keys, identity, socket, pipe, 1password, bitwarden, pageant, keepassxc</span> |
| <span id="setting-ssh-ssh-agent-socket" data-entry="SSH agent socket"></span>SSH agent socket | The path of a custom agent's socket or named pipe, such as \\.\pipe\openssh-ssh-agent. Used when SSH agent is Custom. <span hidden>In Settings &gt; Remote Hosts &gt; SSH.</span> <span hidden>ssh-agent, SSH_AUTH_SOCK, pipe, socket</span> |

## Interface

### Quick Terminal

 In Settings > Interface > Quick Terminal.

| Setting | Description |
| --- | --- |
| <span id="setting-quick-terminal-shortcut" data-entry="Shortcut"></span>Shortcut | Keys that show the quick terminal from any app, or hide it. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> |
| <span id="setting-quick-terminal-host" data-entry="Host"></span>Host | Open the quick terminal's session on this computer or a remote host. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, host, server, remote, this computer, session, where</span> |
| <span id="setting-quick-terminal-open-on" data-entry="Open on"></span>Open on | Open the quick terminal on the display with the mouse, the active window, or the primary display. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, display, screen, monitor, mouse, pointer, cursor, active window, front window, multiple displays, primary display, main display</span> |
| <span id="setting-quick-terminal-pin-to" data-entry="Pin to"></span>Pin to | Open the quick terminal against the top, left, right, or bottom edge. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, pin, position, edge, side, top, bottom, left, right, quake, anchor, place</span> |
| <span id="setting-quick-terminal-width" data-entry="Width"></span>Width | Set how much of the display's width a pinned quick terminal takes, in percent. 0 uses the pin's default. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, width, size, wide, percent</span> |
| <span id="setting-quick-terminal-height" data-entry="Height"></span>Height | Set how much of the display's height a pinned quick terminal takes, in percent. 0 uses the pin's default. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, height, size, tall, percent</span> |
| <span id="setting-quick-terminal-toolbar" data-entry="Toolbar"></span>Toolbar | Always show the quick terminal's toolbar, show it on hover, or hide it. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, toolbar, tab bar, window controls, always show, on hover, hidden, chrome</span> |
| <span id="setting-quick-terminal-close-when-focus-is-lost" data-entry="Close when focus is lost"></span>Close when focus is lost | Hide the quick terminal when you click another window, or keep it on top. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, focus, lose focus, click away, autohide, auto hide, hide, close, always on top, pin, stay on top, float</span> |
| <span id="setting-quick-terminal-hide-during-screen-sharing" data-entry="Hide during screen sharing"></span>Hide during screen sharing | Leave the quick terminal out of screen sharing, recordings, and screenshots. <span hidden>In Settings &gt; Interface &gt; Quick Terminal.</span> <span hidden>quick terminal, screen sharing, share, recording, screenshot, capture, privacy, hide</span> |

### Window

 In Settings > Interface > Window.

| Setting | Description |
| --- | --- |
| <span id="setting-window-titlebar-mode" data-entry="Titlebar Mode"></span>Titlebar Mode | Default puts the tabs in the titlebar. Expanded gives the titlebar its own row above the tabs. Compact uses a shorter tab bar. <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-show-window-controls" data-entry="Show Window Controls"></span>Show Window Controls | Show the minimize, maximize and close buttons in the titlebar. When they're hidden, use Alt+F4 or the taskbar to close or minimize the window. <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>minimize, maximize, restore, close, buttons, caption, titlebar, hide</span> |
| <span id="setting-window-ui-scale-factor" data-entry="UI Scale Factor"></span>UI Scale Factor | Scales the interface, including UI and terminal text. <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-ui-font-family" data-entry="UI Font Family"></span>UI Font Family | Font used for tabs, menus and dialogs. <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-ui-font-weight" data-entry="UI Font Weight"></span>UI Font Weight | Weight of the UI font. 400 is regular. <span hidden>In Settings &gt; Interface &gt; Window.</span> |
| <span id="setting-window-sidebar-text-size" data-entry="Sidebar Text Size"></span>Sidebar Text Size | Sets the size of host, session and tab titles in the sidebar. <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>sidebar, text, font, size, tab, session, host, title, larger, bigger</span> |
| <span id="setting-window-boomer-mode" data-entry="Boomer Mode"></span>Boomer Mode | Wider scrollbars with arrow buttons at each end. <span hidden>In Settings &gt; Interface &gt; Window.</span> <span hidden>scrollbar, scroll bar, arrows, buttons, bigger, wider, classic, accessibility</span> |

### Tabs

 In Settings > Interface > Tabs.

| Setting | Description |
| --- | --- |
| <span id="setting-tabs-tab-placement" data-entry="Tab Placement"></span>Tab Placement | Show tabs above the terminal, in a sidebar on the left or right, or below the terminal. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> |
| <span id="setting-tabs-toolbar-behavior" data-entry="Toolbar Behavior"></span>Toolbar Behavior | Always show the toolbar, hide it until the mouse reaches its edge of the window, or keep it hidden until Reveal Toolbar. Only applies when tabs are above or below the terminal. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>always show, on hover, hidden, never, reveal toolbar, auto-hide, autohide, hide tab bar, floating, titlebar, window controls, distraction free, minimal, full height, chrome</span> |
| <span id="setting-tabs-hide-tab-bar-when-there-s-only-one-tab" data-entry="Hide tab bar when there's only one tab"></span>Hide tab bar when there's only one tab | Collapse the tab bar while the window has a single tab. Only applies when tabs are above or below the terminal. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>single, lone, tab bar, titlebar, header, collapse, auto hide</span> |
| <span id="setting-tabs-show-tab-close-on-hover" data-entry="Show Tab Close On Hover"></span>Show Tab Close On Hover | Only show the close button on inactive tabs while the mouse is over them. When this is off, tabs in the sidebar only show it on the current tab. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> |
| <span id="setting-tabs-closing-last-tab" data-entry="Closing last tab"></span>Closing last tab | What happens when you close a session's last tab, or the program in it exits. A kept session stays open with no tabs until you open one. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>when the last tab closes, close last tab, final tab, empty session, keep session open, keep session, close session, destroy session, end session, exit, ctrl-d, shell exits, program exits, no tabs</span> |
| <span id="setting-tabs-tabs-fill-available-space" data-entry="Tabs fill available space"></span>Tabs fill available space | Applies to horizontal tabs: expand tabs equally to fill the bar. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>fill available space, tab width, stretch, expand, full width, equal width, maximum, capped</span> |
| <span id="setting-tabs-show-tab-icons" data-entry="Show tab icons"></span>Show tab icons | How many pane icons each tab shows. 0 hides them. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>icon, count, stack, panes</span> |
| <span id="setting-tabs-use-color-for-tab-icons" data-entry="Use color for tab icons"></span>Use color for tab icons | Which tab icons keep their colors. The rest are drawn in monochrome. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>icon, monochrome, grayscale, color, colour</span> |
| <span id="setting-tabs-shell-icon-theme" data-entry="Shell icon theme"></span>Shell icon theme | Colors for shell icons. Use theme draws them in the terminal's colors, and Use theme accent in the accent color. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>icon, shell, terminal, color, colour, accent</span> |
| <span id="setting-tabs-keep-go-to-tab-in-the-current-session" data-entry="Keep Go to Tab in the current session"></span>Keep Go to Tab in the current session | Go to Tab, Go to Last Tab, Next Tab and Previous Tab count only the current session's tabs. When off, tabs in a sidebar are counted across every session. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>number, numbers, shortcut, ctrl, shift, select tab, last tab, scope, session, sidebar</span> |
| <span id="setting-tabs-show-tab-shortcuts-while-holding-modifiers" data-entry="Show tab shortcuts while holding modifiers"></span>Show tab shortcuts while holding modifiers | Hold the modifiers for Go to Tab on their own, Ctrl+Shift by default, to show each tab's shortcut. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>number, numbers, hint, keycap, shortcut, ctrl, shift, go to tab, select tab</span> |
| <span id="setting-tabs-tab-shortcut-delay" data-entry="Tab shortcut delay"></span>Tab shortcut delay | How long to hold the modifiers, in milliseconds, before tab shortcuts show. <span hidden>In Settings &gt; Interface &gt; Tabs.</span> <span hidden>number, numbers, hint, keycap, shortcut, delay, wait, hold, ms, milliseconds</span> |

### Panes

 In Settings > Interface > Panes.

| Setting | Description |
| --- | --- |
| <span id="setting-panes-inactive-pane-dim-amount" data-entry="Inactive Pane Dim Amount"></span>Inactive Pane Dim Amount | How much to dim unfocused panes. <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-pane-style" data-entry="Pane Style"></span>Pane Style | Comfortable adds rounded corners and space around panes. Compact puts panes edge to edge. <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-pane-headers" data-entry="Pane Headers"></span>Pane Headers | Always shows a header with the title and buttons above each pane. Show on Hover shows the title and buttons over the terminal while the mouse is over where they appear. Hidden shows neither. <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>header, title, controls, buttons, split, float, maximize, close, show, hide, hover, never</span> |
| <span id="setting-panes-padding-x" data-entry="Padding X"></span>Padding X | Sets the space to the left and right of terminal text. <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>pane, padding, horizontal, x, left, right, side, inset, margin, gutter, terminal</span> |
| <span id="setting-panes-padding-y" data-entry="Padding Y"></span>Padding Y | Sets the space below terminal text, and above it when pane headers are hidden. <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>pane, padding, vertical, y, top, bottom, inset, margin, terminal</span> |
| <span id="setting-panes-fill-with-program-colors" data-entry="Fill with program colors"></span>Fill with program colors | Extends background colors into the padding area. Automatic skips a lone colored cell at a side edge, and fills above and below only when both ends of the edge row share a color that covers most of it. <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>padding, color, colour, extend, background, editor, helix, vim, window-padding-color</span> |
| <span id="setting-panes-include-pane-header" data-entry="Include pane header"></span>Include pane header | Extends the background color into the pane headers. <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>tint, header, program, background, color, colour</span> |
| <span id="setting-panes-autobalance-splits" data-entry="Autobalance Splits"></span>Autobalance Splits | Evens out a tab's panes when one opens or closes. Dragged dividers stay put. <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-focus-follows-mouse" data-entry="Focus Follows Mouse"></span>Focus Follows Mouse | Focus a pane when the mouse moves over it, without having to click. <span hidden>In Settings &gt; Interface &gt; Panes.</span> |
| <span id="setting-panes-floating-taskbar-corner" data-entry="Floating Taskbar Corner"></span>Floating Taskbar Corner | The corner minimized floating windows line up in. Drag one to move them to another corner. <span hidden>In Settings &gt; Interface &gt; Panes.</span> <span hidden>minimized, minimised, floating, windows, corner, anchor, dock, taskbar, capsules</span> |

### Active Pane

 In Settings > Interface > Active Pane.

| Setting | Description |
| --- | --- |
| <span id="setting-active-pane-highlight-active-pane-edges" data-entry="Highlight Active Pane Edges"></span>Highlight Active Pane Edges | Highlights the edges of the focused pane. The highlight follows focus between panes. <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>border, outline</span> |
| <span id="setting-active-pane-highlight-color" data-entry="Highlight Color"></span>Highlight Color | Draw the highlight in the accent, a terminal palette color, or the terminal text color. <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>active, pane, border, outline</span> |
| <span id="setting-active-pane-highlight-opacity" data-entry="Highlight Opacity"></span>Highlight Opacity | How strongly the highlight draws. Inactive windows dim it further. <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>active, pane, border, outline, transparency, strength</span> |
| <span id="setting-active-pane-animate-active-pane-highlight" data-entry="Animate Active Pane Highlight"></span>Animate Active Pane Highlight | Fade crossfades the highlight to the newly focused pane. Move glides it there. Off moves it at once. <span hidden>In Settings &gt; Interface &gt; Active Pane.</span> <span hidden>border, outline</span> |

### Closing

 In Settings > Interface > Closing.

| Setting | Description |
| --- | --- |
| <span id="setting-closing-confirm-before-closing" data-entry="Confirm before closing"></span>Confirm before closing | Never closes tabs, panes and windows without asking. Automatic asks only while a program such as vim or ssh is running in them. Always asks every time. <span hidden>In Settings &gt; Interface &gt; Closing.</span> <span hidden>ask before closing, close confirmation, confirm close, confirmation, warn before closing, warning, prompt, are you sure, running program, busy, close tab, close pane, close window, never, automatic, always</span> |
| <span id="setting-closing-undo-close-time-limit" data-entry="Undo Close time limit"></span>Undo Close time limit | How long until a pane or tab cannot be brought back. Closed programs keep running until the time is up, so Undo Close can bring them back. Off ends them at once. <span hidden>In Settings &gt; Interface &gt; Closing.</span> <span hidden>undo, close, reopen, restore, closed, pane, tab, session, seconds, minutes, duration, off</span> |

### Menus and Toasts

 In Settings > Interface > Menus and Toasts.

| Setting | Description |
| --- | --- |
| <span id="setting-menus-and-toasts-use-native-context-menus" data-entry="Use Native Context Menus"></span>Use Native Context Menus | Use the system's context menus instead of Rex's own. <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> |
| <span id="setting-menus-and-toasts-show-copy-paste-toasts" data-entry="Show Copy Paste Toasts"></span>Show Copy Paste Toasts | Show a toast when text is copied from or pasted into the terminal. <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> |
| <span id="setting-menus-and-toasts-show-key-sequence-hints" data-entry="Show key sequence hints"></span>Show key sequence hints | After the first key of a sequence such as Ctrl+B C, show the keys that can come next. Sequences keep working when this is off, and modes still show their keys. <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> <span hidden>keyboard, chord, prefix, leader, which-key, shortcut, keybind</span> |
| <span id="setting-menus-and-toasts-open-menu-with-alt" data-entry="Open menu with Alt"></span>Open menu with Alt | Pressing and releasing Alt on its own opens the main menu. Turn this off if Alt opens the menu while you switch input methods or type with Alt. <span hidden>In Settings &gt; Interface &gt; Menus and Toasts.</span> <span hidden>alt, menu, menu bar, keyboard, ime, input method, japanese, focus</span> |

### Keyboard

 In Settings > Interface > Keyboard.

| Setting | Description |
| --- | --- |
| <span id="setting-keyboard-vim-motions-in-list-search-fields" data-entry="Vim motions in list search fields"></span>Vim motions in list search fields | Ctrl+J and Ctrl+K move the highlight in the command palette and pickers. Off, Ctrl+K deletes to the end of the line. <span hidden>In Settings &gt; Interface &gt; Keyboard.</span> <span hidden>vim, ctrl+j, ctrl+k, ctrl-j, ctrl-k, control j, control k, kill line, delete to end of line, emacs, list navigation, move highlight, command palette, session picker, font picker, search field</span> |

### Animation

 In Settings > Interface > Animation.

| Setting | Description |
| --- | --- |
| <span id="setting-animation-disable-animations" data-entry="Disable Animations"></span>Disable Animations | Turn off all animations. <span hidden>In Settings &gt; Interface &gt; Animation.</span> |
| <span id="setting-animation-animation-speed-multiplier" data-entry="Animation Speed Multiplier"></span>Animation Speed Multiplier | How fast animations play. <span hidden>In Settings &gt; Interface &gt; Animation.</span> |
| <span id="setting-animation-show-cursor-trail-in-inputs" data-entry="Show cursor trail in inputs"></span>Show cursor trail in inputs | Animate a trail behind the cursor in text inputs when it moves. <span hidden>In Settings &gt; Interface &gt; Animation.</span> |

### Rendering

 In Settings > Interface > Rendering.

| Setting | Description |
| --- | --- |
| <span id="setting-rendering-preferred-gpu-driver" data-entry="Preferred GPU Driver"></span>Preferred GPU Driver | How Rex renders on Windows. <span hidden>In Settings &gt; Interface &gt; Rendering.</span> |
| <span id="setting-rendering-enable-vsync" data-entry="Enable VSync"></span>Enable VSync | Sync frames to the display's refresh rate. <span hidden>In Settings &gt; Interface &gt; Rendering.</span> |
| <span id="setting-rendering-max-fps" data-entry="Max FPS"></span>Max FPS | The most frames Rex draws per second, at least 30. 0 matches the display's refresh rate. <span hidden>In Settings &gt; Interface &gt; Rendering.</span> <span hidden>fps, frame rate, refresh rate, hz, cpu, battery, power</span> |

### Sounds

 In Settings > Interface > Sounds.

| Setting | Description |
| --- | --- |
| <span id="setting-sounds-disable-all-sounds" data-entry="Disable All Sounds"></span>Disable All Sounds | Turn off all sounds. <span hidden>In Settings &gt; Interface &gt; Sounds.</span> |
| <span id="setting-sounds-sound-volume" data-entry="Sound Volume"></span>Sound Volume | Volume for all sounds. <span hidden>In Settings &gt; Interface &gt; Sounds.</span> |

## Themes

### Appearance

 In Settings > Themes > Appearance.

| Setting | Description |
| --- | --- |
| <span id="setting-appearance-theme" data-entry="Theme"></span>Theme | Follow the system light or dark mode, or force one. <span hidden>In Settings &gt; Themes &gt; Appearance.</span> |
| <span id="setting-appearance-interface-style" data-entry="Interface Style"></span>Interface Style | Glass adds soft gradients and highlights, and blurs what's behind Settings, menus and the command palette. Classic keeps everything flat and solid. <span hidden>In Settings &gt; Themes &gt; Appearance.</span> <span hidden>glass, classic, gradient, flat, material, shadow, highlight, rim, solid, blur, frosted, translucent, opaque</span> |
| <span id="setting-appearance-pane-material" data-entry="Pane Material"></span>Pane Material | Choose regular panes or glass panes, whose edge samples nearby content, in the Glass interface style. <span hidden>In Settings &gt; Themes &gt; Appearance.</span> <span hidden>pane glass, glass panes, regular panes, standard panes, plain panes, pane rim, sampled rim, edge light, glint, specular highlight, border</span> |
| <span id="setting-appearance-tint-with-theme" data-entry="Tint With Theme"></span>Tint With Theme | Use the color palette for the whole app, not just terminals. <span hidden>In Settings &gt; Themes &gt; Appearance.</span> |

### Appearance Effects

 In Settings > Themes > Appearance Effects.

| Setting | Description |
| --- | --- |
| <span id="setting-appearance-effects-specular-highlights" data-entry="Specular Highlights"></span>Specular Highlights | Ambient light at the edge of tabs, panes and buttons in the Glass interface style. Turning this off can improve GPU usage. <span hidden>In Settings &gt; Themes &gt; Appearance Effects.</span> <span hidden>specular, highlights, rim, rims, edge light, edge lighting, edge glow, glow, glass edges, ambient light, reflections, gpu</span> |
| <span id="setting-appearance-effects-reflect-highlighted-edges" data-entry="Reflect Highlighted Edges"></span>Reflect Highlighted Edges | Specular highlights reflect light from nearby active pane highlights. Needs glass panes and Highlight Active Pane Edges. <span hidden>In Settings &gt; Themes &gt; Appearance Effects.</span> <span hidden>reflect, reflection, highlighted edges, rim, edge lighting, glow, active pane border, focus border, tint, light</span> |

### Colors

 In Settings > Themes > Colors.

| Setting | Description |
| --- | --- |
| <span id="setting-colors-use-system-accent-color" data-entry="Use System Accent Color"></span>Use System Accent Color | Use the Windows accent color for the accent and the terminal selection. <span hidden>In Settings &gt; Themes &gt; Colors.</span> |
| <span id="setting-colors-accent-color-dark-mode" data-entry="Accent Color (Dark Mode)"></span>Accent Color (Dark Mode) | Overrides the palette's accent color in dark mode. <span hidden>In Settings &gt; Themes &gt; Colors.</span> |
| <span id="setting-colors-accent-color-light-mode" data-entry="Accent Color (Light Mode)"></span>Accent Color (Light Mode) | Overrides the palette's accent color in light mode. <span hidden>In Settings &gt; Themes &gt; Colors.</span> |
| <span id="setting-colors-adaptive-color-palette" data-entry="Adaptive Color Palette"></span>Adaptive Color Palette | Adjust palette colors for readability. <span hidden>In Settings &gt; Themes &gt; Colors.</span> |

### Window Background

 In Settings > Themes > Window Background.

| Setting | Description |
| --- | --- |
| <span id="setting-window-background-use-transparent-background" data-entry="Use Transparent Background"></span>Use Transparent Background | Make the window background see-through. <span hidden>In Settings &gt; Themes &gt; Window Background.</span> |
| <span id="setting-window-background-background-opacity" data-entry="Background Opacity"></span>Background Opacity | How much the theme color covers a transparent background, when Tint With Theme is on. 0 shows the backdrop fully. 1 hides it. <span hidden>In Settings &gt; Themes &gt; Window Background.</span> <span hidden>window, window background opacity, opacity, transparency, alpha, translucent, see-through, background-opacity, mica, acrylic, strength</span> |
| <span id="setting-window-background-window-backdrop" data-entry="Window Backdrop"></span>Window Backdrop | What shows through a transparent background. Mica tints it with the desktop wallpaper. Acrylic blurs the windows behind it. <span hidden>In Settings &gt; Themes &gt; Window Background.</span> <span hidden>mica, acrylic, blur, glass, frosted, translucent, transparency, material</span> |

### Dark Mode

 In Settings > Themes > Dark Mode.

| Setting | Description |
| --- | --- |
| <span id="setting-dark-mode-dark-theme-color-palette" data-entry="Dark Theme Color Palette"></span>Dark Theme Color Palette | Color palette for the terminal in dark mode. <span hidden>In Settings &gt; Themes &gt; Dark Mode.</span> |
| <span id="setting-dark-mode-use-extended-dark-theme-palette" data-entry="Use Extended Dark Theme Palette"></span>Use Extended Dark Theme Palette | Uses the dark theme's colors 16-255 instead of xterm's standard palette. <span hidden>In Settings &gt; Themes &gt; Dark Mode.</span> <span hidden>extended palette, extended colors, extended colours, 16, 255, 256 colors, xterm, standard palette, color cube, colour cube, grayscale ramp, greyscale ramp, generated palette, palette-generate, compatibility, dark mode</span> |

### Light Mode

 In Settings > Themes > Light Mode.

| Setting | Description |
| --- | --- |
| <span id="setting-light-mode-light-theme-color-palette" data-entry="Light Theme Color Palette"></span>Light Theme Color Palette | Color palette for the terminal in light mode. <span hidden>In Settings &gt; Themes &gt; Light Mode.</span> |
| <span id="setting-light-mode-use-extended-light-theme-palette" data-entry="Use Extended Light Theme Palette"></span>Use Extended Light Theme Palette | Uses the light theme's colors 16-255 instead of xterm's standard palette. <span hidden>In Settings &gt; Themes &gt; Light Mode.</span> <span hidden>extended palette, extended colors, extended colours, 16, 255, 256 colors, xterm, standard palette, color cube, colour cube, grayscale ramp, greyscale ramp, generated palette, palette-generate, compatibility, light mode</span> |

## Terminal

### Typography

 In Settings > Terminal > Typography.

| Setting | Description |
| --- | --- |
| <span id="setting-typography-terminal-font-family" data-entry="Terminal font family"></span>Terminal font family | Font used in the terminal. Falls back to the default when it isn't installed. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-show-all-fonts" data-entry="Show all fonts"></span>Show all fonts | List every installed font for the terminal font family, not just monospaced ones. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-font-style" data-entry="Font style"></span>Font style | Choose an installed face of the terminal font, such as Light or Book. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>face, variant, italic, oblique, regular, light, medium, semibold, book, condensed, width</span> |
| <span id="setting-typography-font-size" data-entry="Font size"></span>Font size | Terminal font size in points. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-font-weight" data-entry="Font weight"></span>Font weight | Weight of the terminal font. 400 is regular. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> |
| <span id="setting-typography-line-height" data-entry="Line height"></span>Line height | Add or remove space between terminal lines. 1 is the font's natural line height. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>cell height, line spacing, leading, adjust-cell-height, spacing, taller, compact, multiplier</span> |
| <span id="setting-typography-render-bold-and-italic" data-entry="Render bold and italic"></span>Render bold and italic | Draw bold and italic text, only one of them, or neither. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>font-style-bold, font-style-italic, disable bold, no bold, disable italic, no italic, upright, regular, bold, italic</span> |
| <span id="setting-typography-force-bold-and-italic-styles" data-entry="Force bold and italic styles"></span>Force bold and italic styles | Use faux bold and italic rendering for fonts without native styles. <span hidden>In Settings &gt; Terminal &gt; Typography.</span> <span hidden>font-synthetic-style, synthetic, synthesize, pseudo bold, fake bold, faux bold, fake italic, faux italic, oblique, missing bold, missing italic, pixel font</span> |

### Colors

 In Settings > Terminal > Colors.

| Setting | Description |
| --- | --- |
| <span id="setting-colors-force-theme-palette-for-text" data-entry="Force theme palette for text"></span>Force theme palette for text | Map text colors to the nearest theme color. <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>force theme colors, force theme colours, remap, match colors, palette, ansi, rgb, truecolor, true color, 256 colors, extended colors, replace, consistent</span> |
| <span id="setting-colors-bold-text-uses-bright-colors" data-entry="Bold text uses bright colors"></span>Bold text uses bright colors | Draw bold text in the theme's bright ANSI colors always, or for light or dark themes. <span hidden>In Settings &gt; Terminal &gt; Colors.</span> <span hidden>use bright colors for bold text, bold, bright, bold is bright, bold-is-bright, bold-color, colour, ansi, emphasis, highlight, ghostty, light, dark, appearance</span> |

### Cursor

 In Settings > Terminal > Cursor.

| Setting | Description |
| --- | --- |
| <span id="setting-cursor-cursor-style" data-entry="Cursor style"></span>Cursor style | Shape of the terminal cursor. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>shape, beam, caret, bar, block, underline</span> |
| <span id="setting-cursor-force-style" data-entry="Force style"></span>Force style | Ignore programs' requests to change the cursor's shape. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>override, application, ignore, shape</span> |
| <span id="setting-cursor-blink-cursor" data-entry="Blink cursor"></span>Blink cursor | Blink the terminal cursor. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> |
| <span id="setting-cursor-blink-speed" data-entry="Blink speed"></span>Blink speed | How fast the cursor blinks. System follows your system setting. Custom uses Blink interval. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>flashing, steady, slow, fast, normal, system, custom</span> |
| <span id="setting-cursor-blink-interval" data-entry="Blink interval"></span>Blink interval | Time between cursor blinks in milliseconds when Blink speed is Custom. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>speed, duration, frequency, ms, milliseconds, custom</span> |
| <span id="setting-cursor-adjust-thickness" data-entry="Adjust thickness"></span>Adjust thickness | Set the cursor's stroke, from 0.5 to 3 pixels: the Bar and Underline width, and the Block's edge. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>cursor thickness, width, weight, stroke, thick, thin, bold, pixels, px, adjust-cursor-thickness, outline, border, hollow, inactive, unfocused</span> |
| <span id="setting-cursor-rounded-corners" data-entry="Rounded corners"></span>Rounded corners | Round the cursor's corners. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> <span hidden>round, rounded cursor, corner radius, capsule, pill, soft, insertion point, square</span> |
| <span id="setting-cursor-hide-mouse-while-typing" data-entry="Hide mouse while typing"></span>Hide mouse while typing | Hide the mouse pointer when you type in a terminal. It comes back when you move the mouse. <span hidden>In Settings &gt; Terminal &gt; Cursor.</span> |

### Cursor Shader

 In Settings > Terminal > Cursor Shader.

| Setting | Description |
| --- | --- |
| <span id="setting-cursor-shader-cursor-shader" data-entry="Cursor shader"></span>Cursor shader | Effect shown when the terminal cursor moves. <span hidden>In Settings &gt; Terminal &gt; Cursor Shader.</span> |

### Scrolling

 In Settings > Terminal > Scrolling.

| Setting | Description |
| --- | --- |
| <span id="setting-scrolling-smooth-scrolling" data-entry="Smooth scrolling"></span>Smooth scrolling | Animate scrolling in the terminal. <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> |
| <span id="setting-scrolling-scroll-speed-multiplier" data-entry="Scroll speed multiplier"></span>Scroll speed multiplier | How far the mouse wheel and trackpad scroll the terminal. 1 follows your system setting for lines per notch. <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>wheel, mouse, trackpad, touchpad, sensitivity, fast, slow, mouse-scroll-multiplier</span> |
| <span id="setting-scrolling-scroll-with-wheel-click" data-entry="Scroll with wheel click"></span>Scroll with wheel click | Hold down the mouse wheel and move the mouse to scroll. Turn it off to send wheel clicks to the program running in the terminal. <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>middle, click, button, autoscroll, auto-scroll, pan, drag, mouse</span> |
| <span id="setting-scrolling-ctrl-scroll-changes-font-size" data-entry="Ctrl+scroll changes font size"></span>Ctrl+scroll changes font size | Hold Ctrl and scroll the mouse wheel to make the font bigger or smaller. <span hidden>In Settings &gt; Terminal &gt; Scrolling.</span> <span hidden>zoom, wheel, mouse, font, size, bigger, smaller</span> |

### Selection

 In Settings > Terminal > Selection.

| Setting | Description |
| --- | --- |
| <span id="setting-selection-copy-on-selection" data-entry="Copy on selection"></span>Copy on selection | Copy text to the clipboard when you select it. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-play-animation-on-copy" data-entry="Play animation on copy"></span>Play animation on copy | Flash the selection when it's copied. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-paste-on-right-click" data-entry="Paste on right click"></span>Paste on right click | Paste from the clipboard on right click. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-paste-on-middle-click" data-entry="Paste on middle click"></span>Paste on middle click | Paste from the clipboard when you click the mouse wheel in a terminal. While it's on, Scroll with wheel click doesn't work in terminals. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>wheel, button, mouse, xterm</span> |
| <span id="setting-selection-warn-before-pasting" data-entry="Warn before pasting"></span>Warn before pasting | Ask before pasting text that could run commands, such as multiple lines into a program that doesn't use bracketed paste. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> |
| <span id="setting-selection-use-compose-input-on-unsafe-paste" data-entry="Use Compose Input on unsafe paste"></span>Use Compose Input on unsafe paste | Open text that could run commands in Compose Input so you can review and edit it before sending. Applies while Warn before pasting is on. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>compose, composer, paste, clipboard, multiline, multiple lines, review, edit, warning</span> |
| <span id="setting-selection-trim-trailing-whitespace-when-pasting" data-entry="Trim trailing whitespace when pasting"></span>Trim trailing whitespace when pasting | Remove spaces and line breaks from the end of a single line when you paste it. Doesn't apply to multiple lines or programs that use bracketed paste. <span hidden>In Settings &gt; Terminal &gt; Selection.</span> <span hidden>newline, new line, line break, space, strip, remove, clipboard, return, enter</span> |

### Links

 In Settings > Terminal > Links.

| Setting | Description |
| --- | --- |
| <span id="setting-links-links-that-open-apps" data-entry="Links that open apps"></span>Links that open apps | Web, mail, and file links open directly. Other links, such as ssh://, launch the app registered for them, and any program in a terminal can print one. <span hidden>In Settings &gt; Terminal &gt; Links.</span> <span hidden>custom scheme, protocol, handler, url, vscode, ssh, ask, always open, never open, trusted</span> |

### Selection Colors

 In Settings > Terminal > Selection Colors.

| Setting | Description |
| --- | --- |
| <span id="setting-selection-colors-selection-foreground" data-entry="Selection Foreground"></span>Selection Foreground | Choose the text color inside a selection. <span hidden>In Settings &gt; Terminal &gt; Selection Colors.</span> <span hidden>foreground, text color, colour, contrast, invert, inverse</span> |
| <span id="setting-selection-colors-selection-background" data-entry="Selection Background"></span>Selection Background | Choose the fill color behind selected text. <span hidden>In Settings &gt; Terminal &gt; Selection Colors.</span> <span hidden>background, highlight color, colour, fill, invert, inverse</span> |

### Uploads

 In Settings > Terminal > Uploads.

| Setting | Description |
| --- | --- |
| <span id="setting-uploads-files-to-upload-at-once" data-entry="Files to upload at once"></span>Files to upload at once | How many files from one drop copy to another host at the same time. <span hidden>In Settings &gt; Terminal &gt; Uploads.</span> <span hidden>upload, uploads, drop, drag, copy, files, parallel, concurrent, simultaneous, at once, transfer</span> |

### Compose Input

 In Settings > Terminal > Compose Input.

| Setting | Description |
| --- | --- |
| <span id="setting-compose-input-send-with" data-entry="Send with"></span>Send with | With Ctrl+Enter, Enter starts a new line. With Enter, Shift+Enter starts a new line. <span hidden>In Settings &gt; Terminal &gt; Compose Input.</span> <span hidden>compose, composer, message, enter, return, ctrl, newline, new line, submit</span> |
| <span id="setting-compose-input-use-terminal-font" data-entry="Use terminal font"></span>Use terminal font | Write in the terminal's font and size instead of the interface font. <span hidden>In Settings &gt; Terminal &gt; Compose Input.</span> <span hidden>compose, composer, message, font, monospace, mono, typeface, code</span> |

### Titles

 In Settings > Terminal > Titles.

| Setting | Description |
| --- | --- |
| <span id="setting-titles-prefer-generated-titles" data-entry="Prefer generated titles"></span>Prefer generated titles | Show the running program and its directory instead of titles that shells set. Titles that programs set for themselves, and names you give tabs, still appear. <span hidden>In Settings &gt; Terminal &gt; Titles.</span> <span hidden>tab title, shell title, window title, path, directory, folder, cwd</span> |

### New Sessions

 In Settings > Terminal > New Sessions.

| Setting | Description |
| --- | --- |
| <span id="setting-new-sessions-default-folder" data-entry="Default folder"></span>Default folder | The folder new sessions start in. New tabs and splits start in the source pane's folder. A folder that doesn't exist on a host, such as a remote one, falls back to that host's home folder. <span hidden>In Settings &gt; Terminal &gt; New Sessions.</span> <span hidden>new session, working directory, cwd, folder, directory, path, start in, startup folder, default directory, projects, code, home</span> |

### Advanced

 In Settings > Terminal > Advanced.

| Setting | Description |
| --- | --- |
| <span id="setting-advanced-icon-fallback-font" data-entry="Icon fallback font"></span>Icon fallback font | Font tried first for icons the main font is missing, such as Nerd Font and Powerline symbols. Default uses the built-in Symbols Nerd Font. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>nerd font, symbols, powerline, glyphs</span> |
| <span id="setting-advanced-fallback-fonts" data-entry="Fallback fonts"></span>Fallback fonts | Fonts tried in order for characters the main font and the icon font are missing. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> |
| <span id="setting-advanced-character-spacing" data-entry="Character spacing"></span>Character spacing | Tighten or widen terminal character spacing. Use whole pixels such as -1, or a percentage such as -10%. 0 is the font's natural spacing. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>letter spacing, kerning, tracking, cell width, adjust-cell-width, tighter, wider, pixels, percent, font width, compress</span> |
| <span id="setting-advanced-ligatures" data-entry="Ligatures"></span>Ligatures | Joins characters like -&gt; and != into single symbols. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font features, font-feature, calt, liga, arrows, operators, fira code, jetbrains mono, cascadia code</span> |
| <span id="setting-advanced-font-features" data-entry="Font features"></span>Font features | OpenType features for the terminal font, such as zero for a slashed zero or ss01. Put a - in front of one to turn it off, or use ss01=2 to pick a value. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font-feature, opentype, slashed zero, stylistic set, character variant, zero, ss01, cv01</span> |
| <span id="setting-advanced-use-cleartype" data-entry="Use ClearType"></span>Use ClearType | Render terminal text with ClearType subpixel antialiasing. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> |
| <span id="setting-advanced-cleartype-gamma" data-entry="ClearType gamma"></span>ClearType gamma | Changes how heavy text looks, in the terminal and the interface. The default is 1.8. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font, smoothing, antialiasing, text, weight, thin, bold, blurry</span> |
| <span id="setting-advanced-cleartype-contrast" data-entry="ClearType contrast"></span>ClearType contrast | Makes dark text stronger, in the terminal and the interface. The default is 0.5. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> <span hidden>font, smoothing, antialiasing, text, weight, thin, bold, blurry</span> |
| <span id="setting-advanced-use-transparent-terminal-background" data-entry="Use Transparent Terminal Background"></span>Use Transparent Terminal Background | Make terminal backgrounds see-through too. Turns off ClearType for terminal text when Background Opacity is below 0.5. <span hidden>In Settings &gt; Terminal &gt; Advanced.</span> |

## Shells

### Startup Command

 In Settings > Shells > Startup Command.

| Setting | Description |
| --- | --- |
| <span id="setting-startup-command-startup-command" data-entry="Startup command"></span>Startup command | What new tabs on this computer open: the id of a shell from the list, or an executable and its arguments. Use quotes to group arguments. Leave empty for the default shell. <span hidden>In Settings &gt; Shells &gt; Startup Command.</span> |

## Shortcuts

Change the keyboard shortcuts in the app. In Settings > Shortcuts.

## Integrations

### Coding Agents

 In Settings > Integrations > Coding Agents.

| Setting | Description |
| --- | --- |
| <span id="setting-coding-agents-integrate-with-available-agents" data-entry="Integrate with available agents"></span>Integrate with available agents | Installs a Rex skill and session hooks for supported agents. <span hidden>In Settings &gt; Integrations &gt; Coding Agents.</span> |

### Agent Behavior

 In Settings > Integrations > Agent Behavior.

| Setting | Description |
| --- | --- |
| <span id="setting-agent-behavior-let-agents-name-sessions" data-entry="Let agents name sessions"></span>Let agents name sessions | Agents label the session after the task they're working on. <span hidden>In Settings &gt; Integrations &gt; Agent Behavior.</span> |

## Notifications

### General

 In Settings > Notifications > General.

| Setting | Description |
| --- | --- |
| <span id="setting-general-notification-position" data-entry="Notification Position"></span>Notification Position | Chooses where floating notifications appear in the window. <span hidden>In Settings &gt; Notifications &gt; General.</span> <span hidden>toast, in-app, placement, banner, location, anchor, top, bottom, left, center, right</span> |
| <span id="setting-general-terminal-bell" data-entry="Terminal Bell"></span>Terminal Bell | Play a bell when a program rings the terminal bell. <span hidden>In Settings &gt; Notifications &gt; General.</span> |

### Program Status

 In Settings > Notifications > Program Status.

| Setting | Description |
| --- | --- |
| <span id="setting-program-status-enable-status-working" data-entry="Enable status: Working"></span>Enable status: Working | Shown when a program is busy or reports progress. Turning this off hides it in tabs and Activity, and stops its sound. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, working, busy, progress, spinner, pulse, dot, hide, turn off, disable</span> |
| <span id="setting-program-status-enable-status-blocked" data-entry="Enable status: Blocked"></span>Enable status: Blocked | Shown when a program needs you to respond. Turning this off hides it in tabs and Activity, and stops its sound and notifications. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, blocked, waiting, question, permission, needs attention, dot, hide, turn off, disable</span> |
| <span id="setting-program-status-enable-status-error" data-entry="Enable status: Error"></span>Enable status: Error | Shown when a program reports that something went wrong. Turning this off hides it in tabs and Activity, and stops its sound and notifications. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, error, failed, failure, dot, hide, turn off, disable</span> |
| <span id="setting-program-status-enable-status-done" data-entry="Enable status: Done"></span>Enable status: Done | Shown when a program finishes a task. Turning this off hides it in tabs and Activity, and stops its sound and notifications. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, done, finished, complete, dot, hide, turn off, disable</span> |
| <span id="setting-program-status-show-system-notifications-blocked" data-entry="Show system notifications: Blocked"></span>Show system notifications: Blocked | Send a notification when a program needs you to respond while Rex is in the background. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, blocked, toast, banner, alert, notification center</span> |
| <span id="setting-program-status-show-system-notifications-error" data-entry="Show system notifications: Error"></span>Show system notifications: Error | Send a notification when a program fails while Rex is in the background. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, error, toast, banner, alert, notification center</span> |
| <span id="setting-program-status-show-system-notifications-done" data-entry="Show system notifications: Done"></span>Show system notifications: Done | Send a notification when a program finishes while Rex is in the background. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, done, toast, banner, alert, notification center</span> |
| <span id="setting-program-status-badge-taskbar-icon-blocked" data-entry="Badge taskbar icon: Blocked"></span>Badge taskbar icon: Blocked | Count tabs with a program that is blocked on Rex's taskbar button. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, blocked, badge, count, taskbar, overlay</span> |
| <span id="setting-program-status-badge-taskbar-icon-error" data-entry="Badge taskbar icon: Error"></span>Badge taskbar icon: Error | Count tabs with a program that failed on Rex's taskbar button. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, error, badge, count, taskbar, overlay</span> |
| <span id="setting-program-status-badge-taskbar-icon-done" data-entry="Badge taskbar icon: Done"></span>Badge taskbar icon: Done | Count tabs with a program that finished on Rex's taskbar button. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, done, badge, count, taskbar, overlay</span> |
| <span id="setting-program-status-status-change-working" data-entry="Status Change: Working"></span>Status Change: Working | Sound played when a program in a background tab starts working. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-status-change-blocked" data-entry="Status Change: Blocked"></span>Status Change: Blocked | Sound played when a program in a background tab needs input. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-status-change-error" data-entry="Status Change: Error"></span>Status Change: Error | Sound played when a program in a background tab fails. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-status-change-done" data-entry="Status Change: Done"></span>Status Change: Done | Sound played when a program in a background tab finishes. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> |
| <span id="setting-program-status-show-activity-in-tabs" data-entry="Show activity in tabs"></span>Show activity in tabs | Show dots on tabs when a program in them is working, needs attention, fails or finishes. Turning this off also turns off Activity. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>program status, process status, osc 7501, agent, claude, blocked, waiting, question, permission, error, failed, status dot, status badges, notification dot, badge, working, tab status, indicator, needs attention</span> |
| <span id="setting-program-status-include-idle-processes-in-activity" data-entry="Include idle processes in activity"></span>Include idle processes in activity | Keep tabs whose programs report that they're idle in Activity, even after you've seen them. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>idle, idle processes, idle agents, ready, activity filter, activity popup, keep idle, show idle, include idle, always show idle processes in activity, eye</span> |
| <span id="setting-program-status-animate-blocked-tabs" data-entry="Animate blocked tabs"></span>Animate blocked tabs | Bounce the icon and scroll the message. The badge always shows. <span hidden>In Settings &gt; Notifications &gt; Program Status.</span> <span hidden>bounce, animation, scrolling text, marquee, blocked, failed, badge</span> |

### System Notifications

 In Settings > Notifications > System Notifications.

| Setting | Description |
| --- | --- |
| <span id="setting-system-notifications-show-system-notifications" data-entry="Show system notifications"></span>Show system notifications | Send a notification when a program needs you, fails or finishes while Rex is in the background. Click it to open the tab. <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>toast, banner, alert, windows, notification center, agent, blocked, waiting, done, failed, background</span> |
| <span id="setting-system-notifications-badge-taskbar-icon" data-entry="Badge taskbar icon"></span>Badge taskbar icon | Show on Rex's taskbar button how many tabs have a program that's blocked, failed or finished that you haven't seen. <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>badge, count, unread, taskbar, overlay, attention, blocked, failed, done</span> |
| <span id="setting-system-notifications-terminal-notifications" data-entry="Terminal notifications"></span>Terminal notifications | Programs can send notifications with OSC 9 or OSC 777. <span hidden>In Settings &gt; Notifications &gt; System Notifications.</span> <span hidden>toast, banner, alert, osc 9, osc 777, notify</span> |

## Developer

<div class="api-tags"><span class="api-tag developer">Developer Mode</span></div>

Developer options for working on Rex. In Settings > Developer.

| Setting | Description |
| --- | --- |
| <span id="setting-developer-developer-mode" data-entry="Developer Mode"></span>Developer Mode | Show developer settings in the command palette. <span hidden>In Settings &gt; Developer.</span> |
| <span id="setting-developer-enable-profiler" data-entry="Enable Profiler"></span>Enable Profiler | Time what Rex does while drawing. Slow frames in log.txt then list what took the longest. <span hidden>In Settings &gt; Developer. Needs Developer Mode.</span> <span hidden>performance, slow, frame, timing, log</span> |
| <span id="setting-developer-editor-command" data-entry="Editor Command"></span>Editor Command | Command that opens source code from the dev tools, such as subl or code `-g`. `{file}` and `{line}` are replaced with the file and line, otherwise file:line is added to the end. Empty opens the file with its default app. <span hidden>In Settings &gt; Developer. Needs Developer Mode.</span> |

### Rendering

 In Settings > Developer > Rendering.

| Setting | Description |
| --- | --- |
| <span id="setting-rendering-cleartype-coverage-shader" data-entry="ClearType coverage shader"></span>ClearType coverage shader | Blend ClearType text in the shader instead of re-rendering glyphs when colors change. <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-use-tiled-rendering" data-entry="Use Tiled Rendering"></span>Use Tiled Rendering | Only redraw the parts of the window that changed. Takes effect after restarting Rex. <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-show-tiled-redraw-regions" data-entry="Show Tiled Redraw Regions"></span>Show Tiled Redraw Regions | Outline in red the parts of the window that changed each frame, when tiled rendering is on. <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-verify-tiled-rendering" data-entry="Verify Tiled Rendering"></span>Verify Tiled Rendering | Check every partial frame against a full redraw and log any differences, when tiled rendering is on. Slow. <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-enable-d3d11-debug-layer" data-entry="Enable D3D11 Debug Layer"></span>Enable D3D11 Debug Layer | Create the Direct3D 11 device with its debug layer, which reports API misuse to the debugger output. Needs the Windows Graphics Tools feature. Takes effect after restarting Rex. <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> |
| <span id="setting-rendering-reduce-effects-without-a-gpu" data-entry="Reduce Effects Without a GPU"></span>Reduce Effects Without a GPU | Turn off expensive effects like backdrop blur and gradients, and draw at most 60 frames per second, when Rex renders without a GPU. <span hidden>In Settings &gt; Developer &gt; Rendering. Needs Developer Mode.</span> <span hidden>warp, software, blur, gradient, shadow, gpu, fps, frame rate</span> |

### Experimental

 In Settings > Developer > Experimental.

| Setting | Description |
| --- | --- |
| <span id="setting-experimental-show-cursor-shader-bounds" data-entry="Show cursor shader bounds"></span>Show cursor shader bounds | Outline the box the cursor shader draws in. <span hidden>In Settings &gt; Developer &gt; Experimental. Needs Developer Mode.</span> |
| <span id="setting-experimental-show-menu-safe-triangles" data-entry="Show menu safe triangles"></span>Show menu safe triangles | Draw the triangle a context menu uses to keep a submenu open while the mouse heads toward it. <span hidden>In Settings &gt; Developer &gt; Experimental. Needs Developer Mode.</span> |
| <span id="setting-experimental-connect-through-this-server-s-tailscale" data-entry="Connect through this server’s Tailscale"></span>Connect through this server’s Tailscale | Rex on this computer reaches your saved tailnet hosts through this server, without the Tailscale app. <span hidden>In Settings &gt; Developer &gt; Experimental. Needs Developer Mode.</span> <span hidden>tailscale, tailnet, outbound, hosts, remote</span> |

### Tuning

 In Settings > Developer > Tuning.

| Setting | Description |
| --- | --- |
| <span id="setting-tuning-titlebar-height-override" data-entry="Titlebar Height Override"></span>Titlebar Height Override | Height of the titlebar in pixels, overriding the default. 0 uses the default. <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-scrollbar-gutter-size" data-entry="Scrollbar Gutter Size"></span>Scrollbar Gutter Size | Width of the scrollbar track in pixels. <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-scrollbar-bar-padding" data-entry="Scrollbar Bar Padding"></span>Scrollbar Bar Padding | Space between the scrollbar and the edge of its track in pixels. <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-scrollbar-bar-radius" data-entry="Scrollbar Bar Radius"></span>Scrollbar Bar Radius | Corner radius of the scrollbar in pixels. <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-pane-spacing" data-entry="Pane Spacing"></span>Pane Spacing | Space around and between panes when the pane style is Comfortable. <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |
| <span id="setting-tuning-pane-radius" data-entry="Pane Radius"></span>Pane Radius | How rounded pane corners are when the pane style is Comfortable. <span hidden>In Settings &gt; Developer &gt; Tuning. Needs Developer Mode.</span> |

### Server

 In Settings > Developer > Server.

| Setting | Description |
| --- | --- |
| <span id="setting-server-dangerously-allow-anonymous-connections" data-entry="Dangerously Allow Anonymous Connections"></span>Dangerously Allow Anonymous Connections | Also listen on port 7297 on every network this computer is on, with no sign-in. Anyone who can reach this computer, such as others on the same Wi-Fi, gets full access to run programs as you. Takes effect after restarting the Rex server. <span hidden>In Settings &gt; Developer &gt; Server. Needs Developer Mode.</span> |

