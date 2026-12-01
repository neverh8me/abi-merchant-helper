<p align="center"><img src="docs/logo.png" width="200" alt="ABI: Merchant Helper"></p>

<p align="center"><b>English</b> · <a href="README.uk.md">Українська</a> · <a href="README.ru.md">Русский</a></p>

# ABI: Merchant Helper

**ABI: Merchant Helper** is a Windows app for *Arena Breakout: Infinite*, written in Rust. It helps you work out what is inside the Field Merchant's mystery cargo before you buy it.

The app listens to the game's sound when you drag a cargo, and it watches the merchant window. From these it shows:

- which items the cargo can contain, with a percentage for each;
- the chance that the cargo holds a red (legendary) item.

![Main view](docs/screenshot-main.png)

## Features

- **Two views.** **Catch** shows only what you need at the merchant: the result, the map, the best buys and the session. **Setup** holds the rest: screen and language, merchant options, sound level, the log, your sounds and the help.
- **Calm look.** A soft graphite theme instead of black, one accent colour, buttons of one height and shape. The answer comes first and big: the verdict, a red-chance bar, the items and the payback; under the map the best buys and the session as plain tiles.
- **Sound recognition.** When you drag a cargo, the game plays a pickup sound that depends on the item inside. ABI: Merchant Helper matches that sound against a library of reference game sounds and narrows down the possible items.
- **Red chance.** The probability combines four inputs: the sound, the cargo size, the cargo label (Common / Uncommon / Rare Mystery Cargo or a category like *Tools*) and the price. Every merchant pool carries the label of its cargo, so the odds come from exactly the pools of that label and price. Reds mostly drop from Mystery Cargo, but also from some rarer category cargo (Rare Collectibles, Rare Medical Supplies, Uncommon Military Items…).
- **Automatic merchant map.**
  - Open the merchant and scroll through the list. The app finds the grid by itself, reads the cargo labels and draws its own map.
  - Once ready, the map stays frozen: hovering, dragging and price tooltips do not change it.
  - After a purchase, press **Scan again** to rebuild it.
- **Price from the tooltip.** Hover a cargo and the app reads the price from the in-game tooltip. It then estimates the red chance before you even drag the cargo.
- **Purchase memory.** After a purchase, the game writes “*nick* spent 200,000 Koen on a mystery cargo and obtained [item]” above the grid. The app reads this line and counts it as your purchase only if your Koen balance below the grid ("Owned") dropped by exactly that amount. Lines about other players' purchases (and cart purchases, where the game shows only the last line) are not counted as yours, but they still teach the odds: "a cargo of this label and price gave this item", when only one cargo label sells that item at that price. No nicknames are stored anywhere. It then matches the amount with the price of the cargo it heard. It then records the sound, size, label, price and the item you got.
- **Shared purchase base.** Every recorded purchase goes into `library/purchases.json`, which ships with the app. The page also downloads the latest base from GitHub each time it opens, so everyone gets new data without a new release. The odds start from the merchant data, which counts as much as 20 purchases, and are then corrected by the base. The more purchases with a sound, the more accurate the guess, especially for sounds shared by several items.
- **Base sync on launch.** Every launch first checks for an update and then syncs the base (the start screen shows each step):
  - the GitHub copy is merged with the local one;
  - new purchases are sent to the shared-base server, a Cloudflare Worker (`worker/worker.js`). No nickname is stored.
  - the Worker drops anything invalid: unknown items or sounds, prices that match no merchant pool, impossible dates, oversized batches. It also limits requests per IP and appends the rest to `library/purchases.json` on GitHub. The GitHub token lives only in the Worker's secrets.
- **Payback and best buys.** For every cargo with a known price the app shows whether it pays off: the expected value of what drops against the price, the chance to get more than you paid, and the likely range. The value can be the market price or the trader hand-in price. The most profitable cargo are marked #1, #2… on the map, and as many are listed under it as you may buy per raid (2 to 4).
- **Good-cargo alert.** When a hovered cargo pays off or has a 25% or higher red chance, a short chime plays and the log names it. It can be turned off in **Setup → Merchant**.
- **Session summary.** Under the map: how many cargo you bought this session, for how much, how many reds and what the items are worth. The last recorded purchase is shown too, so you see at once that it was recorded.
- **Cursor tracking.** The helper knows where the mouse is, so the cargo under it is outlined on the map and its odds are shown even before the game's tooltip appears.
- **Fewer false sounds.** A sound counts only if it starts sharply, so wind and music no longer trigger it. If the best sound has no item of the cargo's size, a close second that fits is used.
- **Auto reconnect.** If the sound or the screen feed drops, the page reconnects to the helper by itself.
- **Item cards.** The result panel, the map cells and the hover popup all show item icons with per-item odds. Red items are listed first.
- **Problems in sight.** If something goes wrong (no game window, a black screen, the library or text reading fails), a short note appears in the corner of the window, and the log keeps the details.
- **Map from the keyboard.** Click the map or Tab to it: the arrow keys choose a cargo and show its odds, Enter gives it the last sound, Delete clears it.
- **Game-only capture.** No screen sharing is used. The app captures:
  - audio from the game process only (WASAPI process loopback);
  - the game window only.
- **One monitor or two.** In **Setup → Screen** pick **Second screen** to keep the app on another monitor, or **Overlay (one monitor)** to get the result card and the map in a small always-on-top window over the game. Put the overlay on the left half of the screen: only the right half, with the merchant, is captured.
- **UA / ENG / RU** interface.
- **English or Russian game.** The game language is detected by itself (or picked in **Setup → Merchant**), so cargo labels, the purchase line and the balance are read in either.

![Hover popup](docs/screenshot-hover.png)

![Setup](docs/screenshot-setup.png)

## Requirements

- Windows 10 (build 20348 or newer) or Windows 11. Earlier builds lack the per-process audio capture that the helper relies on.
- [WebView2](https://developer.microsoft.com/microsoft-edge/webview2/) (part of Windows 11 and of up-to-date Windows 10).
- The game in **Borderless window** mode. In exclusive fullscreen the game window cannot be captured.

No browser, no PowerShell: one app with its own window.

## Quick start

1. Download **`ABI.Merchant.Helper_…_Windows-x64-setup.exe`** from the [latest release](https://github.com/neverh8me/abi-merchant-helper/releases/latest) and run it. It installs for the current user, no admin rights needed. Windows may warn about an unknown publisher: the installer is not code-signed.
2. Start **ABI: Merchant Helper** from the Start menu or the desktop shortcut. The start screen checks for an update, syncs the purchase base and opens the app (in English by default; your language choice is remembered).
3. Start the game. Then click **Start catching** at the top of the app.
4. Open the Field Merchant, with the cursor outside the grid. Slowly scroll the list to the end and wait for the map to freeze.
5. Use one of two ways to check a cargo:
   - hover a cargo to see its price-based red chance;
   - drag a cargo to hear the sound and get the item breakdown.
6. Buy the cargo. The purchase is recorded automatically, and then press **Scan again** to rebuild the map.

Close the window to stop the app.

## Updating

Every launch checks GitHub for a newer release. If there is one, the start screen downloads it with a progress bar, checks its signature, installs it and restarts the app. Your sounds, profiles and purchases are kept.

![Start screen](docs/screenshot-start.png)

If a new release comes out while the app is running, a banner appears at the top. Click it, or the version number in the title bar, to open the update screen.

With no internet connection, the check is skipped.

### Coming from 2.x (start.bat)

Nothing to do by hand. Run `start.bat` as usual and answer `Y` to the update question. The old updater downloads a small bridge script that saves your sounds, profiles and purchases from the browser (a tab opens for a moment), installs the app and starts it with your data. Old shortcuts then start the app.

## How it works

| Part | File | What it does |
|---|---|---|
| Purchase base | `library/purchases.json` | Shared purchase records. Loaded from the app folder and from GitHub, then merged with your own purchases. |
| Base sync | `src-tauri/src/sync.rs`, `worker/` | On launch: merges the local base with GitHub and sends your new purchases to the Worker, which validates them and commits the shared base. |
| Updater | `src-tauri/src/lib.rs`, `src-tauri/shell/` | The start screen: finds a newer GitHub release, downloads it with progress, verifies the signature and installs it. |
| App | `src-tauri/src/` | Rust (Tauri). `capture.rs` takes the game audio (WASAPI process loopback) and frames of the game window (~30 fps); `server.rs` serves the page inside the app and streams both to it. |
| Bridge from 2.x | `bridge/` | The one PowerShell script left: it moves a 2.x install to the app. |
| Sound matching | `audio.js` | Uses band-limited normalized cross-correlation (5 frequency bands, 0.2 s template) against the game's reference sounds, with per-band onset detection. |
| Sound library | `library.js`, `library/` | Contains the reference sounds, sound → item groups, Field Merchant pools with weights, and item icons. |
| Grid vision | `vision.js` | Detects the merchant grid lines and estimates the cell period. It segments cargo (grey) from empty cells (black) and tracks scrolling via the scrollbar. |
| OCR | `ocr.js`, `lib/tesseract/` | Runs Tesseract.js in the app window. It reads cargo labels and the price from the hover tooltip. |
| UI | `index.html`, `js/`, `i18n.js` | `index.html` is the markup and styles; `js/` holds the page logic by topic (capture, recognition, odds, screen, purchases, map, sounds, state, main). It combines all of the above into probabilities, draws the map and handles translations. |

### Red chance

For each cargo, the price is mapped to the closest merchant pool, and the cargo label filters the pool type. The sound then restricts the possible items. Item weights come from the merchant pool data, either for the selected map profile or averaged over all maps. The red chance is the weighted share of red items among the remaining candidates.

## Accuracy notes

- The results are probabilities, not guarantees. Many red and gold items share the same pickup sound. That is why the app shows a percentage instead of a single answer.
- Text is read in English or Russian, the language of the game. Prices are read in any game language. Some Russian item names are our own translation and may differ from the game, so such an item may be recorded without its name.
- For more accurate weights, pick your current map in the **Sounds** panel.

## Credits

- Created by **neverh8me** and **Claude Code**.
- [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) for OCR.
- Merchant pool data and item icons come from [abibuilder.com](https://abibuilder.com).

## Disclaimer

This is a fan-made tool and is not affiliated with MoreFun Studios or Tencent. It does not read or modify game memory or files. It only listens to the game's audio output and captures the game window, the same as a screen recorder. Use it at your own risk.

## License

ABI: Merchant Helper is free software under the [GNU General Public License v3.0](LICENSE). You may use, study, modify and share it. If you distribute a modified version, it must stay under the same license and come with its source code.

Bundled third-party parts keep their own licenses: [Tesseract.js](https://github.com/naptha/tesseract.js) in `lib/tesseract` is Apache-2.0. Game sounds, item data and item icons in `library/` belong to their respective owners and are not covered by this license.
