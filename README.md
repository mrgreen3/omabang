# omabang

A lean, live-only Omarchy ISO, built from ArchBang's ISO profile.

Hyprland and the Omarchy shell and themes, with foot, Chromium, Folio, Plain and
a few small apps.
No office suite or chat apps, no dev tooling, no installer.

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

The three themes (Everforest, the default, Catppuccin and Nord) and their
wallpapers are from
[Pristine](https://bjarneo.github.io/pristine/) by Bjarne Øverli
([bjarneo](https://github.com/bjarneo)).

## Site

The project page lives in `site/` as an Astro blog, published to GitHub Pages at
https://mrgreen3.github.io/omabang/ by `.github/workflows/pages.yml` on every push
to `main` that touches `site/`. The repo's Pages source must be set to
"GitHub Actions".

    cd site
    npm install
    npm run dev      # http://localhost:4321/omabang/
    npm run build    # -> site/dist

Posts are markdown in `site/src/content/blog/`. The ISO is too large for git:
publish it on SourceForge, never in the repo.
