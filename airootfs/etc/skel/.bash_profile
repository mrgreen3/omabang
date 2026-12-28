# omabang: start Omarchy's Hyprland session on tty1
[[ -f ~/.bashrc ]] && . ~/.bashrc

if [[ -z $WAYLAND_DISPLAY && $XDG_VTNR -eq 1 ]]; then
    . /usr/share/omarchy/default/bash/env-bootstrap

    # What the Omarchy installer does for a new user
    if [[ ! -s ~/.local/state/omarchy/current/theme.name ]]; then
        mkdir -p ~/.config/omarchy/themes
        OMARCHY_THEME_HEADLESS=1 omarchy-theme-set everforest
        bash /usr/share/omarchy/install/user/default-keyring.sh
        # Skip the installer's per-user finalising: it restores the web apps,
        # makes Google Chrome the browser and sets up dev tooling
        omarchy-done mark finalize-user
    fi

    exec uwsm start -g -1 -e -D Hyprland hyprland.desktop
fi
