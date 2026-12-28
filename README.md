# Full Screen for Spicetify

Press **F11** to make Spotify take the whole screen, and F11 again to go back, like in a web browser.

This is the whole app in full screen, with your playlists, search and pages. It is not a special view of the playing song.

## How it works

- **F11** enters and leaves full screen, even while you type in the search box.
- **Escape** only closes menus and dialogs. It does not leave full screen.
- Without an easy F11 key, click your profile picture, then **Full screen (F11)**.
- Spotify's own full screen view of the playing song still works. Both Escape and F11 close it.

On some laptops, you need to press Fn+F11.

## Install

You need [Spicetify](https://spicetify.app). Download this repository, open a terminal in its folder, then run the commands for your system.

Linux and macOS:

```sh
CONFIG="$(dirname "$(spicetify -c)")"
mkdir -p "$CONFIG/Extensions"
cp fullScreen.js "$CONFIG/Extensions/"
spicetify config extensions fullScreen.js
spicetify apply
```

Windows (PowerShell):

```powershell
$config = Split-Path (spicetify -c)
New-Item -ItemType Directory -Force "$config\Extensions" | Out-Null
Copy-Item fullScreen.js "$config\Extensions\"
spicetify config extensions fullScreen.js
spicetify apply
```

To update, download the new version and run the same commands again.

## Uninstall

```sh
spicetify config extensions fullScreen.js-
spicetify apply
```

## Compatibility

Tested with Spotify 1.3.4 and Spicetify 2.46.7 on Linux. It should work on Windows and macOS, but nobody has tested it there yet.

## License

[MIT](LICENSE). Not affiliated with Spotify.
