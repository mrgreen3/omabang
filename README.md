# omabang

A lean Omarchy live ISO with an installer, built from ArchBang's ISO profile.

Website: https://mrgreen.blog/omabang/

Hyprland and the Omarchy shell and themes, with foot, Chromium, Folio, Plain and
a few small apps.
No office suite or chat apps, no dev tooling.

omabang is unofficial and not supported by Omarchy. Please report problems to
[omabang's issues](https://github.com/mrgreen3/omabang/issues), not to Omarchy.

## Install

Run `omabang-install` from the live session. It **erases a whole disk** and sets
up LUKS encryption and btrfs, with one password for the user, root and the disk.
It needs a disk of at least 20 GiB. So far it has only been tested in a UEFI
virtual machine.

## Build

    sudo ./setup-keyring                      # once
    sudo ./build -v .

The live user is `live`, password `live`.

Status: early. Boots to the desktop in a UEFI VM; most apps are untested. Screen recording and OCR shortcuts do nothing
(tools not shipped), and Omarchy's menu still lists some apps that are not here.

## Credits

Build script and profile from ArchBang / archiso (GPL-3.0-or-later, see LICENSE).
Omarchy is MIT licensed, by David Heinemeier Hansson and contributors:
https://github.com/omacom/omarchy

The four themes (Everforest, the default, Catppuccin, Gruvbox and Nord) and their
wallpapers are from
[Pristine](https://bjarneo.github.io/pristine/) by Bjarne Øverli
([bjarneo](https://github.com/bjarneo)).
