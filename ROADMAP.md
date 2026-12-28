# Roadmap

omabang is alpha. This is the direction, not a promise, and there are no dates.

## 1. Before the first download

- [ ] Verify `omarchy update` on a fresh build (live space raised to 12 GiB for
      its free space check). Updates are lost at reboot, and a new kernel cannot
      be used in a live session
- [ ] Say on the site that omabang is unofficial and not supported by Omarchy,
      and ask for problems to be reported to omabang's GitHub issues
- [ ] Fix the clock (the image is set to `America/Montreal`)
- [ ] Decide what to do with the "Set up your agent" prompt (see Agent)
- [ ] Shorten or cover the black screen before the desktop
- [ ] Remove or fix the screen recording and OCR shortcuts
- [ ] Remove menu entries for apps that are not shipped
- [ ] Launch and test every app
- [ ] Test BIOS boot
- [ ] Test on real hardware: graphics, Wi-Fi, Bluetooth, sound, suspend
- [ ] Publish the ISO on SourceForge with a SHA256
- [ ] Add USB writing instructions and the download link to the site

## 2. Installer

- [ ] Choose the base: adapt ArchBang's `abinstall`, or write one that asks everything up front
- [ ] Decide whether to offer disk encryption
- [ ] Automatic partitioning, tested on BIOS and UEFI
- [ ] Create a real user and remove the live-only settings: `live` account,
      passwordless sudo, disabled idle lock
- [ ] Set up the installed system's bootloader
- [ ] Make the trims survive updates: they edit files owned by Omarchy packages,
      so an update would undo them
- [ ] Decide how an installed system updates against the pinned snapshot
- [ ] Rewrite the "live-only, no installer" wording in the README and site

## 3. Agent (OpenCode)

Omarchy already has agent support, including installing an agent on demand.

- [ ] Decide: ship OpenCode in the ISO (about 100 MB to download, 254 MB
      installed), or install it on demand (uses RAM in a live session and is
      lost at reboot)
- [ ] Make it safe first. Omarchy starts OpenCode with `--auto` (no approval
      prompts), and the live user has passwordless sudo, so an agent could act
      as root on the machine's disks
- [ ] Never put API keys or accounts in the image
- [ ] Consider a local model option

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
