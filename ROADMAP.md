# Roadmap

omabang is alpha. This is the direction, not a promise, and there are no dates.

## 1. Before the first download

1. [ ] Verify `omarchy update` on a fresh build, after raising the live space. Updates are lost at reboot, and
   a new kernel cannot be used in a live session
2. [x] Live `cow_spacesize` is 6G; the site says how to raise it for an update
3. [x] Say on the site that omabang is unofficial and not supported by Omarchy,
   and ask for problems to be reported to omabang's GitHub issues
4. [x] Fix the clock: the live image is on UTC (was `America/Montreal`)
5. [x] Keep the "Set up your agent" prompt, with a warning on the site
6. [x] Cover the black screen before the desktop: splash cover and zstd
   compression
7. [x] Screen recording and OCR shortcuts: the tools are now shipped
8. [x] Remove menu entries for apps that are not shipped (Share and Herdr)
9. [x] Launch and test every app (not a blocker: done as we test, and from
   user reports)
10. [ ] Test BIOS boot and BIOS install
11. [x] Installer: check its own window and spinner in a VM (written, not run),
    and the startup cover
12. [x] Rebuild the ISO with the machine ID fix (`omabang-291226` fails at the
    boot loader step)
13. [x] On an installed system: live settings gone, `omarchy update` and reboot,
    snapshots in the boot menu, trims reapplied
14. [ ] Test on real hardware: graphics, Wi-Fi, Bluetooth, sound, suspend,
    and an install
15. [ ] Check the ISO is on the latest Omarchy release before publishing (4.6.3
    is the latest as of 29 December 2026)
16. [ ] Publish the ISO on SourceForge with a SHA256
17. [ ] Add USB writing instructions and the download link to the site

## 2. Installer

`omabang-install` ships in the first download. It erases a whole disk and sets
up LUKS and btrfs. A UEFI install in a VM booted to the desktop; what is left to
do is in section 1.

18. [x] Choose the base: ArchBang's copy method with Omarchy's questions up front
19. [x] Disk encryption: always on, one password for user, root and disk
20. [x] README and site wording

## Ideas

Not planned yet.

21. Keyboard, language and timezone choice at first boot
22. Replace one of the two similar mountain wallpapers
23. Theme previews taken from omabang itself
24. USB persistence, so settings and Wi-Fi survive a reboot
25. Secure Boot signing
26. NVIDIA support
27. Automated VM boot test after each build
28. Release notes and a regular rebuild against newer Omarchy snapshots

## Not planned

Office suites, chat apps and a large default app set.
