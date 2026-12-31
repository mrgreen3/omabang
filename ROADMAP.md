# Roadmap

omabang is alpha. This is the direction, not a promise, and there are no dates.

## Next: installed system is Omarchy

The live session is omabang. Once installed, it is Omarchy, with no omabang
branding left. Our look and themes stay (the four themes and wallpapers, gaps,
no dock), as do the apps left out. Everything else that is omabang goes.

1. [ ] Screensaver and About art: restore Omarchy's (`logo.txt`, `icon.txt` and
   the skel copies) before the installer creates the user. Trim has to keep the
   originals, as the installer works offline
2. [ ] Startup cover: restore Omarchy's picture in place of the omabang splash
3. [ ] Remove `IMAGE_ID` and `IMAGE_VERSION` from `os-release`
4. [ ] Rename or remove what still says omabang: the trim hook and
   `/usr/local/lib/omabang`, `/etc/omabang-installed`, `omabang-limine-bios`,
   the install log and the disk labels
5. [ ] The trim hook reruns on every Omarchy upgrade: make sure it does not put
   the omabang art or splash back
6. [ ] README and site: say that installing gives you Omarchy, lean, with our
   look, and that problems still come to omabang's issues, not Omarchy's
7. [ ] Check in a VM, after install and after `omarchy update`: no omabang left
   on screen or in `grep -ri omabang /etc /usr /boot`

## To fix or test

8. [ ] Installing a package from the menu fails in the live session, as the image
   ships without pacman databases. Workaround: `sudo pacman -Sy` first
9. [ ] Upgrade Limine on a BIOS install
10. [ ] Restore a snapshot

## Known limits

- `omarchy update` fails in a live session: updates are lost at reboot, and a new
  kernel cannot be used. It works on an installed system
- Real hardware testing is left to users. So far the live session has booted on
  one Chromebook (29 December 2026); the fixes from that test have not been
  rechecked on it

## Done

- Live image and installer, published on SourceForge with a SHA256, with USB
  instructions on the site
- Installer: erases a whole disk, LUKS always on, one password, btrfs
- Tested in VMs: UEFI and BIOS install, `omarchy update` on an installed system,
  booting into a snapshot (UEFI)
- Chromebook fixes: sound, battery widget, window gaps, Neovim
- `isoupload omabang` stops if the ISO is not on the latest Omarchy release

## Ideas

Not planned yet.

- Keyboard, language and timezone choice at first boot
- Replace one of the two similar mountain wallpapers
- Theme previews taken from omabang itself
- USB persistence, so settings and Wi-Fi survive a reboot
- Secure Boot signing
- NVIDIA support
- Automated VM boot test after each build
- Release notes and a regular rebuild against newer Omarchy snapshots

## Not planned

Office suites, chat apps and a large default app set.
