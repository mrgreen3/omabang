---
title: Building the image
date: 2026-12-28
summary: Two commands, a project-local keyring, and why the ISO build is not a plain makepkg.
draft: false
---

The image builds with `build`, ArchBang's trimmed mkarchiso replacement.

```bash
sudo ./setup-keyring
sudo ./build -v .
```

## Why a local keyring

Packages come from Omarchy's own repositories, signed by a key that has no
business on the host's keyring. `setup-keyring` creates one under `keyring/`
inside the project and populates it from `keys/`, and the build verifies against
that. The host keyring is untouched, and `keyring/` stays out of git.

## Why the snapshot mirror

Omarchy's Hyprland and Quickshell are built against the Arch snapshot it pins,
not against whatever Arch has today. `pacman.conf` therefore points `core` and
`extra` at `stable-mirror.omarchy.org`. Building against rolling Arch would
resolve, and then break at runtime.

## Rebuilding

`build` leaves its working files in `work/` and skips any step already done
there, so remove `work/` before building again. Do this from the root of the
clone. If a build was interrupted, first check that nothing is still mounted
under it; this should print nothing (reboot if it does):

```bash
findmnt | grep "$PWD/work"
```

Then:

```bash
sudo rm -rf work
sudo ./build -v .
```
