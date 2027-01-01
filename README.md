# Story & Chat Toolkit for Facebook

A Manifest V3 extension for Chromium browsers (Chrome, Edge, Cốc Cốc): react to Facebook Stories with any emoji, view Stories without sending the "seen" report and keep messages that others unsend. Not affiliated with Meta.

## Features

- **Story:** search the emoji library, reuse recent emojis and send a reaction to the open Story. Also blocks the Story "seen" report on facebook.com, counts blocked requests and edits the blocked keywords / `doc_id`.
- **Message:** optional anti-unsend on facebook.com/messages and the floating chat windows (off by default, kept in tab memory only). Voice message audio is only saved if you play it before it is unsent. Optional private reading locks floating chats so a stray click does not mark them as seen. Chats you open yourself are not locked. It covers chats that pop up on their own or are already open; opening a chat yourself, including from its minimized icon, still marks it as seen. Request diagnostics under **Story → Advanced** record request names locally for troubleshooting.
- **Settings:** Vietnamese or English, auto/dark/light theme, on-page emoji button and a local music player.

## Installation

1. Download and extract this repository, or run `git clone https://github.com/viethentai/story-chat-toolkit-for-facebook.git`.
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
| `ghost-focus.js` | Stops floating chats from grabbing the cursor during private reading |
| `ghost.js` | Private reading lock for floating chats |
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
