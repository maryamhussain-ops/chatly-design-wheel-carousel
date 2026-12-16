# Chatly AI Design × spinning-wheel carousel

Folders: `mockups/` (10 slides, 1080×1350 = 4:5, same ratio as the mockup PDF, plus `_contact-sheet.png`), `reference/` (captures of the 8 reference slides and of the live chatlyai.app/design page), `src/` (the HTML that draws the mockups; render a slide with `index.html?s=N`).

---

## 1. Your current mockups (7 slides, 4:5)

**What the product does, as the PDF shows it**
- You type one sentence and pick **Web or Mobile**. Works for landing pages, online stores, dashboards and mobile apps.
- It designs **every screen at once** on one labelled canvas (Home / Shop / Product / Cart).
- You **pick a design system** (Playful, Vibrant, Nature, Retro, Tech, Minimal, Elegant, e.g. Modern Minimal, Amber Minimal, Mono) and every screen follows it. Templates are also available.
- To **change it, you ask in chat**: "Add a checkout screen with delivery options" puts a new screen on the canvas in the same style.
- **Build** turns it into a working, responsive site with a live preview on desktop and phone.

**Story:** 01 hook "What do you want to design?" → 02 Describe it → 03 Get every screen at once → 04 Pick a look → 05 Want changes? Just ask → 06 Hit Build → 07 "AI Design: Describe it. Design it. Publish it." + CTA chatlyai.app/design.

**Visual style:** off-white #f7f7fa with soft lilac/blue/peach blur blobs. Heavy black geometric sans headlines (−3% tracking) and grey sans body text. The hook word sits in a violet→pink→orange gradient pill. Chatly blue #0a84ff for arrows and CTA, figma-style blue selection handles, "Step N" pills, a page counter. The UI is a light composer, a design-system picker, chat and canvas. One demo brand, **Kiln & Shelf** ceramics, runs through every slide (cream, terracotta, serif).

**What feels flat or generic**
- It's a standard 5-step how-to ("Step 1 / Step 2…"). Every slide has the same layout: headline on top, UI card below. Nothing changes from swipe to swipe, so there's no reason to keep going beyond "learn the steps".
- The most visual feature, **28 swappable design systems**, gets one small picker card on slide 4. Only one look (earthy Kiln & Shelf) is ever shown.
- The hook asks a question but makes no promise or tease.
- The UI is drawn in light mode. The live chatlyai.app/design page I captured renders **dark**, with an "Eco" mode chip where the PDF has "Balanced". Before posting, check which one is current.

## 2. Reference: mgdverse "What's on their mind" (instagram.com/p/DgW4uc9mMd0, 8 slides)

| | |
|---|---|
| **Object** | A View-Master-style reel: a cream disc with 14 photo windows in a ring, a dark rectangular "film" notch between each pair, tiny letter-spaced text around the rim, and a centre label (bold condensed caps title, logo, script subtitle). |
| **Cover (slide 1)** | A 30 s 1080×1350 **video**. The whole wheel slowly rotates over a misty-mountain photo, and the title "WHAT'S ON THEIR MIND" stays upright in the hub. The motion stops the scroll. |
| **Slides 2–8** | The camera "zooms in": the wheel drops to the bottom, about half visible with its hub off-frame. The window at 12 o'clock, marked by a ▲ pointer, is the featured person. That person fills the top two-thirds as a big portrait on sky-blue with grain, softly blurred at the bottom. A white Notes/Threads-style card (avatar, name, "•••", one-line answer) sits mid-frame. The hub shows that slide's **question** in small caps. |
| **How a swipe advances it** | Each swipe rotates the wheel **one notch**, so the next face slides into the top window. The wheel stays at exactly the same spot on every slide. This "fixed camera" continuity is what makes swiping feel like turning a dial, even though no image spans a slide edge. |
| **In each position** | Wedge = person. Hub = a new question each time. Card = their answer. |
| **Payoff** | None. Slide 8 is just the 7th person, with no closing or CTA slide. That's the format's weak spot and something we should fix. |
| **Type and colour** | Cream disc, near-black notches, sky blue, skin tones and film grain. Heavy condensed grotesk caps, a script accent and small tracked caps for questions. UI-sans card. |
| **Why people swipe** | (1) You can count 14 windows, so the wheel is a built-in progress bar and "who's next?". (2) The ▲ pointer creates a slot-machine "where does it land?" feel. (3) It's a tactile, nostalgic toy object. (4) The big hero changes completely on each swipe while the frame stays put: novelty inside consistency. |

## 3. Concepts

All wheel content below is real. It comes from the PDF or the live page, where I counted **28 design systems** in 7 categories (Modern Minimal, Amber Minimal, Mono, Violet Bloom, Tangerine, Sunset Horizon, Quantum Rose, Cosmic Night, Bubblegum, Candyland, Pastel Dreams, Soft Pop, Claymorphism, Notebook, Retro Arcade, Vintage Paper, Neo Brutalism, Solar Dusk, Bold Tech, Cyberpunk, Darkmatter, Perpetuity, Elegant Luxury, Mocha Mousse, Starry Night, Nature, Kodama Grove, Sage Garden, Ocean Breeze, Northern Lights).

### A. "One ask. 28 looks." — design-system wheel ★ recommended
- **Hook (01):** "One ask. / **28 looks.**" (gradient pill). The full wheel, with each window showing the *same* Kiln & Shelf home page in a different system. Hub: "SPIN FOR A LOOK · same store, every style". "Swipe to spin →". Ideally a looping video of the wheel turning, as in the reference.
- **Wheel holds:** 14 real design systems, each window showing the same store re-skinned. Rim text = system names.
- **Outline**
  - 01 Hook (above).
  - 02 The ask: the real Chatly Design composer with "An online store for handmade ceramics: home page, product page and cart." plus Web/Mobile. Top window "?". Hub: "SAME ASK · WHICH LOOK?". Card: "Ask once. Then spin through looks before you pick one."
  - 03–07 One notch per swipe: big live-preview hero in that system + Chatly card "Design system: *Name* [category]". Hub lines:
    - Modern Minimal: "Clean & quiet"
    - Neo Brutalism: "Loud & blocky"
    - Cosmic Night: "After dark"
    - Bubblegum: "Sweet & round"
    - Mono: "Just type"
  - 08 Vintage Paper (the earthy Kiln & Shelf look from your PDF): window gets the blue selection, card "✓ Picked · Every screen follows it". Hub: "STOP HERE".
  - 09 Payoff: "Every screen follows it." The PDF's 4-screen canvas (Home/Shop/Product/Cart). Card: "Want changes? Just ask. Then hit **Build** for a live, responsive site." The locked wheel peeks in below.
  - 10 CTA: the full wheel again, the hub now holding the "Chatly AI Design" wordmark and "YOUR ASK. YOUR LOOK." Button "Try Chatly AI Design" · "Link in bio · chatlyai.app/design".
- **Real UI and outputs:** the composer and design-system names/cards from chatlyai.app/design. Each hero and window should be a **real Chatly output**: run the same ask once and switch through each system. That's 6 hero captures plus 14 window thumbnails, made in Chatly itself rather than with an image generator.
- **Why it beats the current deck:** each swipe looks completely different (yellow brutalism → dark cosmic → pink bubblegum), so there's real novelty per slide. The wheel gives a counted "how many more?" pull. It sells the most visual thing the product does (instant restyling across every screen) instead of a 5-step tutorial. It also fixes the reference's missing payoff with a pick → every screen → build → CTA ending.

### B. "What are you building?" — use-case wheel
- **Hook:** the wheel with the hub "WHAT DO YOU WANT TO DESIGN?" (your existing hook line, now with a reason to swipe).
- **Wheel holds:** ask → result pairs across the use cases the PDF names: landing page, online store, dashboard, mobile app (web and mobile), plus template categories.
- **Outline:** for each use case, one notch per swipe, the slide shows:
  - **Top:** the real output screen.
  - **Mid card:** the one-sentence ask in Chatly's chat style.
  - **Hub:** "Landing page" / "Dashboard"…

  The last-but-one slide puts an empty window at the top: "Yours goes here." CTA: "What will you ask for?" chatlyai.app/design.
- **Why:** it shows breadth and the "ask" mechanic directly. **Risk:** every result is a fresh project, so it needs 6–8 strong real outputs, and the variety comes from layouts more than colour, so it's less striking per swipe.

### C. "Every screen, one canvas" — flow wheel
- **Hook:** "One sentence. Every screen." The wheel holds every screen of a single project (Home, Shop, Product, Cart, then Checkout added by asking).
- **Outline:** each swipe turns to the next screen of the flow. The card shows what that screen does. On the "Checkout" slide the window starts empty and the card shows the chat ask "Add a checkout screen with delivery options" → "1 screen added". Payoff: Build → live preview on desktop + phone. CTA.
- **Why:** it reuses your PDF's story almost 1:1 and is the most accurate "how it works". **Risk:** every window is the same style, so the wheel reads as samey, the weakest of the three for stopping the scroll.

### Recommendation: **A**
A has the strongest visual contrast between swipes and the clearest built-in curiosity (28 looks, ▲ pointer). It maps exactly onto a real, named, countable feature. Its last two slides also absorb the key steps of B and C (just ask, Build). Concept B could be a follow-up post using the same wheel template.

## 4. Mockups (concept A): `mockups/slide-01 … slide-10.png`
Code-drawn rough mockups at 1080×1350.
- **Reused from the PDF:** the Chatly logo, the "AI Design" wordmark, the 4-screen canvas (slide 9) and the Kiln & Shelf content.
- **Design-system names and categories** are the real ones from the live page. **Palettes** are eyeballed from the live cards, and each window is a hand-drawn approximation, **not real Chatly output**.
- **Production:** replace every hero and window with real captures from Chatly. No paid AI image generation was used, and none is needed for this concept.

**Open checks before production**
- Name: the live page calls it **"Chatly Design"** but the PDF says "Chatly AI Design".
- Light (PDF) vs dark (live) UI, and the "Eco" vs "Balanced" chip.
- Is the 28 count stable?
- Is the slide 9 canvas really in the Vintage Paper style? It's from the PDF and I paired it with Vintage Paper by eye.
- The live page itself labels one entry point "Start with a prompt". Keep that card out of frame, since the copy rule is "ask".
