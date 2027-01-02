---
title: What omabang is
date: 2026-12-28
summary: A live ISO that is only the parts of Omarchy that a live session needs, plus an installer.
---

omabang is Omarchy, minus most of the apps.

Omarchy ships a large, opinionated set: office, chat, media, development
tooling, a browser with a profile, and an installer that finalises a user. For a
live ISO most of that is not needed. A live session needs to boot, connect to a
network, put a terminal and a browser on screen, and get out of the way.

So this image keeps the desktop — Hyprland, the Omarchy shell and its desktop
keybindings — and cuts the package list back to:

- `foot`, `chromium`, `folio`, `plain`
- a few small apps: `omawrite`, `omacalc`, `papers`, `omaview`, `cliamp`,
  `omasnap`, `gnome-disk-utility`, `fastfetch`
- some extras: Xournal++, Drawing, LocalSend, KeePassXC, Aether, Monologue,
  Omareel, and a few rescue tools
- pipewire, NetworkManager, bluez, udisks2
- limine, set up for BIOS and UEFI

Omarchy's own themes are swapped for five. Orbital is the default, with colours
taken from its wallpaper. Catppuccin, Everforest, Gruvbox and Nord are from
[Pristine](https://bjarneo.github.io/pristine/) by
[bjarneo](https://github.com/bjarneo), as are all five wallpapers. The result is a live environment that looks and behaves much like Omarchy,
and `omabang-install` can put it on a disk, erasing the whole disk and
setting up LUKS and btrfs. It is still alpha.

## The cuts are not free

Removing packages leaves references behind, such as menu entries and shortcuts
for apps that are no longer here. These are handled at build time by
`/usr/local/lib/omarchy-bang/trim`.
