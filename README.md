# benbug-site

The BenBug website: plain HTML and CSS, no build step. GitHub Pages serves the repository root.

Preview locally:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Releases

Installers live on this repository's Releases, not in git. For each version:

1. Create a draft release `v<version>` and upload both installers, both update archives, their `.sig` files and the source archive.
2. Publish it, not as a prerelease, and check that every download works without signing in.
3. Add the version to `changelog.html`.
4. Commit `latest.json` last. It uses the Tauri updater format, and its `url` fields must point to this repository's release files. Installed copies read it from the site root.

The download buttons use `releases/latest/download/`, so `BenBug-macos-arm64.dmg` and `BenBug-windows-x64-setup.exe` must keep those names.
