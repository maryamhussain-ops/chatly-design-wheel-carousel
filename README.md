# Chatly AI Design: spinning-wheel carousel

An Instagram carousel for **Chatly AI Design** (chatlyai.app/design) in the "spinning wheel" format of the [mgdverse carousel](https://www.instagram.com/p/DgW4uc9mMd0/).

## What's here
- **`video/slide-1..4.mp4`**: the 4-slide video carousel (1080×1350, 30 fps, no audio).
  1. The wheel spinning (a 14 s seamless loop).
  2. The ask types live into the Chatly Design composer.
  3. The wheel clicks through 6 design systems in one video: Modern Minimal → Neo Brutalism → Cosmic Night → Bubblegum → Mono → Vintage Paper (picked).
  4. Every screen follows it → Build → CTA.
- **`mockups/`**: the earlier 10-slide still version, plus a contact sheet.
- **`WRITEUP.md`**: a breakdown of the current mockups and the reference, three concepts and why concept A ("One ask. 28 looks.") is recommended.
- **`CHAT.md`**: the working chat with Claude. It keeps the messages and replies but leaves out the system text and tool outputs.
- **`src/`**: HTML that draws every frame. `index.html?s=N` gives the stills and `anim.html?v=N` gives the videos.
- **`tools/`**: the render scripts. `rendervid.js` uses puppeteer-core with Chrome and pipes the frames into ffmpeg.
- **`reference/`**: captures of the live chatlyai.app/design page. The Instagram reference frames aren't included because they're third-party content, so open the link above instead.

## Notes
The restyled Kiln & Shelf stores in the wheel are code-drawn approximations, not real Chatly output. Swap them for real Chatly captures before posting. The design-system names and categories are the real ones from chatlyai.app/design.
