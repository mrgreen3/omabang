# omabang

A lean Omarchy live ISO with an installer, built from ArchBang's ISO profile.

Website: https://mrgreen.blog/omabang/

Download, checksum and USB instructions: https://mrgreen.blog/omabang/about/#download

What changed in each ISO: [CHANGELOG.md](CHANGELOG.md)

Hyprland and the Omarchy shell and themes, with foot, Chromium, Folio, Plain and
a few small apps.
No office suite or chat apps. Neovim, with Omarchy's LazyVim setup, is the only
dev tool.

omabang is unofficial and not supported by Omarchy. Please report problems to
[omabang's issues](https://github.com/mrgreen3/omabang/issues), not to Omarchy.

## Install

Run `omabang-install` from the live session. It **erases a whole disk** and sets
up LUKS encryption and btrfs, with one password for the user, root and the disk.
It needs a disk of at least 20 GiB. So far it has only been tested in virtual
machines.

A new install has no package lists, so the menu's package list is empty until
you run `omarchy update`. Do that before installing anything.

The live session is omabang. What you install is Omarchy, lean, with omabang's
look: the five themes, small window gaps, no dock, and the same apps left out.
The boot logo, screensaver and About screen are Omarchy's. Please still report
problems to omabang's issues.

## Build

    sudo ./setup-keyring                      # once
    sudo ./build -v .

The live user is `live`, password `live`.

Status: alpha. Live session and installer work in UEFI and BIOS VMs. The live
session has booted on one real machine, a Chromebook; reports are welcome.
Open work is tracked in the
[issues](https://github.com/mrgreen3/omabang/issues).

## Known limits

- `omarchy update` fails in a live session: updates are lost at reboot, and a new
  kernel cannot be used. It works on an installed system
- Real hardware testing is left to users. The live session has booted on one
  Chromebook (29 December 2026); the fixes from that test have not been
  rechecked on it

## Not planned

Office suites, chat apps and a large default app set.

## Credits

Build script and profile from ArchBang / archiso (GPL-3.0-or-later, see LICENSE).
Omarchy is MIT licensed, by David Heinemeier Hansson and contributors:
https://github.com/omacom/omarchy

The five themes are Orbital (the default), Catppuccin, Everforest, Gruvbox and
Nord. Their wallpapers, and the colours of the last four, are from
[Pristine](https://bjarneo.github.io/pristine/) by Bjarne Øverli
([bjarneo](https://github.com/bjarneo)).
