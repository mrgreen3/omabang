#!/usr/bin/env bash
# omabang profile

iso_name="omabang"
iso_label="OMABANG_$(date +%d%m%y)"
iso_publisher="omabang"
iso_application="omabang Live ISO"
# build replaces this with the omarchy package version and the build date
iso_version="$(date +%d%m%y)"
install_dir="arch"
buildmodes=("iso")
bootmodes=('bios.limine'
           'uefi.limine')
arch="x86_64"
pacman_conf="pacman.conf"
airootfs_image_type="squashfs"
airootfs_image_tool_options=('-comp' 'zstd' '-Xcompression-level' '19' '-b' '1M')
bootstrap_tarball_compression=('zstd' '-c' '-T0' '--auto-threads=logical' '--long' '-19')
file_permissions=(
  ["/etc/shadow"]="0:0:400"
  ["/etc/sudoers.d"]="0:0:750"
  ["/etc/sudoers.d/10-live-nopasswd"]="0:0:440"
  ["/usr/local/lib/omarchy-bang/trim"]="0:0:755"
  ["/usr/local/bin/omabang-install"]="0:0:755"
)
