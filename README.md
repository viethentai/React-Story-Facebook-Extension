# React Story Facebook Extension

A Manifest V3 extension for Chromium browsers (Chrome, Edge, Cốc Cốc) that reacts to Facebook Stories with any emoji and can view Stories without sending the "seen" report.

## Features

- **Story:** search the emoji library, reuse recent emojis and send a reaction to the open Story. Also blocks the Story "seen" report on facebook.com and messenger.com, counts blocked requests and edits the blocked keywords / `doc_id`.
- **Message:** optional anti-unsend on facebook.com/messages (off by default, kept in tab memory only).
- **Settings:** Vietnamese or English, auto/dark/light theme, on-page emoji button and a local music player.

## Installation

1. Download and extract this repository.
2. Open `chrome://extensions/` (Cốc Cốc: `coccoc://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted folder.
4. Reload any open Facebook tabs.

## Anonymous viewing

- It only blocks the "seen" report. Reactions, replies, polls and stickers are still visible to the poster.
- Facebook changes its API from time to time. If you show up as a viewer, open DevTools → **Network** → filter `graphql`, then add the new `fb_api_req_friendly_name` or `doc_id` under **Story → Advanced**.
- Test with a second account first.

## Project structure

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension configuration |
| `popup.html`, `popup.js` | Popup interface |
| `story.js`, `styles.css` | Emoji button on the Story page |
| `interceptor.js`, `bridge.js` | "Seen" report blocking |
| `voice.js` | Keeps a copy of played voice messages for anti-unsend |
| `message.js` | Anti-unsend for chats |
| `db/emoji.json` | Emoji list with English and Vietnamese names |
| `fonts/` | Bundled color emoji font |

## Screenshots

![](https://i.pinimg.com/1200x/f4/82/dc/f482dc742008bef770d7930501e4e975.jpg)
![](https://i.pinimg.com/736x/ad/37/ae/ad37ae3b3ba5e29312f6c3d05a2b95cc.jpg)

## Credits and license

Emoji data comes from [Emojibase](https://github.com/milesj/emojibase) ([MIT](db/LICENSE-emojibase.txt)). The font is [Noto Color Emoji](https://github.com/googlefonts/noto-emoji) ([license](fonts/LICENSE.txt)).

Remade from [whoant/react-story-facebook](https://github.com/whoant/react-story-facebook).

The changes made in this repository are licensed under the [Apache License 2.0](LICENSE). The original project does not include a license file, so its code remains under its author's copyright.
