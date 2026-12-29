# Roadmap

omabang is alpha. This is the direction, not a promise, and there are no dates.

## 1. Before the first download

- [ ] Verify `omarchy update` on a fresh build, after raising the live space. Updates are lost at reboot, and
      a new kernel cannot be used in a live session
- [x] Live `cow_spacesize` is 6G; the site says how to raise it for an update
- [ ] Say on the site that omabang is unofficial and not supported by Omarchy,
      and ask for problems to be reported to omabang's GitHub issues
- [x] Fix the clock: the live image is on UTC (was `America/Montreal`)
- [ ] Decide what to do with the "Set up your agent" prompt
- [ ] Shorten or cover the black screen before the desktop
- [ ] Remove or fix the screen recording and OCR shortcuts
- [ ] Remove menu entries for apps that are not shipped
- [ ] Launch and test every app
- [ ] Test BIOS boot and BIOS install
- [ ] Installer: check its own window and spinner in a VM (written, not run)
- [ ] Rebuild the ISO with the machine ID fix (`omabang-291226` fails at the
      boot loader step)
- [ ] On an installed system: live settings gone, `omarchy update` and reboot,
      snapshots in the boot menu, trims reapplied
- [ ] Test on real hardware: graphics, Wi-Fi, Bluetooth, sound, suspend,
      and an install
- [ ] Check the ISO is on the latest Omarchy release before publishing (4.6.3
      is the latest as of 29 December 2026)
- [ ] Publish the ISO on SourceForge with a SHA256
- [ ] Add USB writing instructions and the download link to the site

## 2. Installer

`omabang-install` ships in the first download. It erases a whole disk and sets
up LUKS and btrfs. A UEFI install in a VM booted to the desktop; what is left to
do is in section 1.

- [x] Choose the base: ArchBang's copy method with Omarchy's questions up front
- [x] Disk encryption: always on, one password for user, root and disk
- [x] README and site wording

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
