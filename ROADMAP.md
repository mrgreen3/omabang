# Roadmap

omabang is alpha. This is the direction, not a promise, and there are no dates.

## 1. Before the first download

1. [x] `omarchy update` in a live session: fails, a known limit. Updates are lost
   at reboot, and a new kernel cannot be used. It works on an installed system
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
10. [x] Test BIOS boot and BIOS install (VM: CD and USB boot, install, snapshot menu entry)
11. [x] Installer: check its own window and spinner in a VM (written, not run),
    and the startup cover
12. [x] Rebuild the ISO with the machine ID fix (`omabang-291226` fails at the
    boot loader step)
13. [x] On an installed system: live settings gone, `omarchy update` and reboot,
    snapshots in the boot menu, trims reapplied
14. [x] Welcome notices no longer repeat at every login: first-run no longer
    enables the service of `owe`, which is not shipped (checked by hand in a VM)
15. [x] Installer: `gum spin` for progress, `America/New_York` preselected when
    the timezone lookup fails
16. [x] Rebuild the ISO and check in a VM: one set of welcome notices, the new
    spinner, and the timezone with no network

    31 December 2026: `omarchy-update` works on an installed system (UEFI VM,
    `omabang-4.6.3-311226`).
17. [ ] Upgrade Limine on a BIOS install. Booting into a snapshot works (UEFI VM,
    31 December 2026); restoring one is not tested
18. [x] Real hardware testing (graphics, Wi-Fi, Bluetooth, sound, suspend,
    install) is left to users. The live session boots on a Chromebook
    (29 December 2026), and sound works there with `pipewire-alsa` added. That
    test turned up the items under section 1a
19. [x] Before publishing, `isoupload omabang` checks that the ISO is on the
    latest Omarchy release and stops if it is not
20. [x] Publish the ISO on SourceForge with a SHA256
21. [x] Add USB writing instructions and the download link to the site

## 1a. From the Chromebook test

Fixed and checked in a UEFI VM on 30 December 2026 (battery widget with a
simulated battery). Not yet rechecked on the Chromebook.

- [x] cliamp does not run: `pipewire-alsa` added (installing it gave sound on the
  Chromebook)
- [x] No battery widget: `omarchy-power-profiles-daemon` added, which brings
  `upower`
- [x] Window gaps of 3, inner and outer
- [x] Neovim: `omarchy-nvim` added (Omarchy's LazyVim setup)
- [ ] Installing a package from the menu fails in the live session until the
  pacman databases are updated (the image ships without them). Workaround:
  `sudo pacman -Sy` first

## 2. Installer

`omabang-install` ships in the first download. It erases a whole disk and sets
up LUKS and btrfs. UEFI and BIOS installs in a VM booted to the desktop; what is
left to do is in section 1.

22. [x] Choose the base: ArchBang's copy method with Omarchy's questions up front
23. [x] Disk encryption: always on, one password for user, root and disk
24. [x] README and site wording

## 3. Installed system is Omarchy

The live session is omabang. Once installed, it is Omarchy, with no omabang
branding left. Our look and themes stay (the four themes and wallpapers, gaps,
no dock), as do the apps left out. Everything else that is omabang goes.

33. [ ] Screensaver and About art: restore Omarchy's (`logo.txt`, `icon.txt`
    and the skel copies) before the installer creates the user. Trim has to keep
    the originals, as the installer works offline
34. [ ] Startup cover: restore Omarchy's picture in place of the omabang splash
35. [ ] Remove `IMAGE_ID` and `IMAGE_VERSION` from `os-release`
36. [ ] Rename or remove what still says omabang: the trim hook and
    `/usr/local/lib/omabang`, `/etc/omabang-installed`, `omabang-limine-bios`,
    the install log and the disk labels
37. [ ] The trim hook reruns on every Omarchy upgrade: make sure it does not put
    the omabang art or splash back
38. [ ] README and site: say that installing gives you Omarchy, lean, with our look, and that
    problems still come to omabang's issues, not Omarchy's
39. [ ] Check in a VM, after install and after `omarchy update`: no omabang left
    on screen or in `grep -ri omabang /etc /usr /boot`

## Ideas

Not planned yet.

25. Keyboard, language and timezone choice at first boot
26. Replace one of the two similar mountain wallpapers
27. Theme previews taken from omabang itself
28. USB persistence, so settings and Wi-Fi survive a reboot
29. Secure Boot signing
30. NVIDIA support
31. Automated VM boot test after each build
32. Release notes and a regular rebuild against newer Omarchy snapshots

## Not planned

Office suites, chat apps and a large default app set.
