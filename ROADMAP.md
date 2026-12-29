# Roadmap

omabang is alpha. This is the direction, not a promise, and there are no dates.

## 1. Before the first download

- [ ] Verify `omarchy update` on a fresh build. Updates are lost at reboot, and
      a new kernel cannot be used in a live session
- [ ] Drop `cow_spacesize` from 12G to 4–6G, sized for installing an app rather
      than for Omarchy's update check (see note below)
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
- [ ] Check the ISO is on the latest Omarchy release before publishing (4.6.3
      is the latest as of 29 December 2026)
- [ ] Publish the ISO on SourceForge with a SHA256
- [ ] Add USB writing instructions and the download link to the site

### Note: live cowspace size and Omarchy's 10 GiB check

Unhappy about `cow_spacesize=12G` being baked into `limine/limine.conf` just to
satisfy `omarchy update`. Details, so this can be settled later:

- `omarchy-update-requires-free-space` (omarchy 4.6.3) is a hard-coded
  `df --output=avail /` against 10 GiB; `OMARCHY_UPDATE_FORCE=1` is the only
  override. No configurable threshold in the shipped script.
- On the live image `/` is the overlayfs root, and an overlay reports the
  upperdir's filesystem — i.e. the cowspace tmpfs — so "free" means
  `cow_spacesize` minus what the session has written. The ceiling must exceed
  10 GiB even for a routine update.
- The 10 GiB is a disk number (snapshot + download + unpacked replacements). The
  real need here is roughly the download plus 2–3x for unpacking, and snapper is
  absent on the live system, so 10 GiB is mostly slack.
- Ways to test without the big ceiling: `sudo mount -o remount,size=12G
  /run/archiso/cowspace` for that session; `OMARCHY_UPDATE_FORCE=1 omarchy
  update`; editing the boot entry once (limine `E`, add `cow_spacesize=12G`); or
  a disk-backed `cow_device=/dev/disk/by-label/...` (ext4/xfs/btrfs — overlayfs
  upperdir needs xattrs, so not FAT), which also reports real free space.
- Policy: size the ceiling for `pacman -S <app>`, not for `omarchy update`. Most
  users will not update a throwaway session, and kernel and firmware updates
  are pointless there. Installing an app costs its download plus 2–3x unpacked
  (about 1 GiB for most apps, 2–3 GiB for the big ones such as LibreOffice or
  Blender), so 4–6 GiB leaves ample room, and pacman's `CheckSpace` keeps an
  oversized install a clean failure. A 12 GiB ceiling only serves the preflight
  and costs low-RAM users the clean ENOSPC on write-heavy work (they get
  OOM-killed instead).
- A live `omarchy update` stays possible but opt-in: remount for that session, or
  `OMARCHY_UPDATE_FORCE=1`. Worth one line in the site's live tips next to the
  remount.
- Ideally upstream measures the filesystem holding `/var/cache/pacman/pkg`
  instead of `/`; a configurable threshold was proposed (PR #6432) but is not in
  the shipped script.

## 2. Installer

`omabang-install` is written (branch `installer`). It erases a whole disk and
sets up LUKS and btrfs. A UEFI install in a VM booted to the desktop.

Done:

- [x] Choose the base: ArchBang's copy method with Omarchy's questions up front
- [x] Disk encryption: always on, one password for user, root and disk

Next:

- [ ] Run the installer in its own window, not in an existing terminal
- [ ] Show a spinner while the system installs, so it is clear it is working
- [ ] Rebuild the ISO with the machine ID fix (`omabang-291226` fails at the
      boot loader step)
- [ ] Test BIOS install
- [ ] Verify the live settings are gone on an installed system (`sudo` asks for
      a password; still to check: `live` account, idle lock)
- [ ] Run `omarchy update` on an installed system and reboot
- [ ] Check snapshots appear in the boot menu
- [ ] Check the trims are reapplied after an Omarchy upgrade
- [ ] Test on real hardware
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
