# Project Prompt: Dreambox Studios — Quiet-Luxury Fine-Art Monograph & Cinema Atelier

## CRITICAL EXECUTION RULES (READ FIRST)
- **DO NOT read, open, inspect, base64-encode, or load any image or video files** from `/Photos`, `/Dreambox studio vedio`, `/reference vedio`, `/public/assets`, or `Dreambox logo.jpg` into your context—only list filenames if needed, or reference clean relative paths (`/logo/logo.jpg`, `/assets/gallery/photo-1.png`–`photo-44.png`, `/assets/videos/reel-1.mp4`–`reel-7.mp4`).
- **Use ONLY Dreambox Studios photography and cinema reels** (weddings, pre-weddings, model & fashion editorials, maternity, family milestones, and portraits)—zero interior/wall decor images.
- **Strict Aspect-Ratio Integrity:** Every `720×1280` (`9:16`) video must render in an exact `9:16` or full-bleed mobile viewport with zero black bars or head clipping; every portrait photograph must render in `aspect-[4/5]` / `aspect-[3/4]` with face-safe `object-[50%_18%]` framing (and `object-contain` inside fullscreen viewers).

---

## 1. Aesthetic Direction: "Quiet Luxury" (Inspired by House On The Clouds)
Design the Dreambox Studios digital flagship (`@dreambox_studio.in`, Bangalore) like a museum exhibition or a *Kinfolk* / *Vogue* fine-art monograph—**never like a SaaS landing page or promotional brochure**.

### Core Design Laws (Non-Negotiable)
1. **Zero UI Clutter:** Eliminate chunky rounded cards (`rounded-2xl`), pill badges, star-rating boxes, floating stats bars, and loud stacked promotional buttons.
2. **Sharp, Borderless Editorial Framing:** Photographs sit flat and architectural (`rounded-none`, zero drop shadows, zero thick white padding frames)—allowing skin tones, silk textures, and natural light to command 100% attention.
3. **Generous Museum Whitespace:** Sections breathe with `py-24` to `py-36` vertical rhythm and wide asymmetric margins (`max-w-[1400px]`), so every scroll feels calm, deliberate, and expensive.
4. **Restrained Palette:**
   - **Primary Canvas:** Warm Gallery Ivory (`#FAF9F6`) & Pure Museum White (`#FFFFFF`)
   - **Muted Stone Divider Surface:** `#F2EFE9` with whisper-thin `1px` hairlines (`#E5E0D8`)
   - **Primary Ink:** Deep Espresso Charcoal (`#141413`) & Muted Warm Slate (`#66635E`)
   - **Single Understated Accent:** Aged Antique Umber (`#7C5D43`) used sparingly for italic emphasis and hairline hover underlines
   - **Cinema Contrast Chapter:** Matte Obsidian (`#0E0E0F`) with `#FAF9F6` ivory ink reserved exclusively for Motion Films & Archival Albums

### Typography System
- **Display & Chapter Titles:** Light-weight editorial serif (`Cormorant Garamond`, weights `300`/`400`) with graceful italic phrases.
- **Navigation, Captions & Body:** Clean, light sans-serif (`Plus Jakarta Sans`, weight `300`/`400`), uppercase micro-labels tracked wide (`tracking-[0.26em]`, `10px–11px`), and airy body line-height (`1.8`).

---

## 2. Page Flow & Sections

### Phase 0: 2-Second Signature Logo Reveal (Every Load & Refresh)
- Quiet `#FAF9F6` warm ivory screen with `/logo/logo.jpg` centered inside a hairline `1px` antique-umber progress ring completing in `2000ms` on initial load and every page refresh—then dissolving softly into the Hero.

### Section 1: Whisper-Quiet Header, Full-Screen Editorial Menu Overlay & Mobile Hairline Dock
- Transparent over hero transitioning to `bg-[#FAF9F6]/90 backdrop-blur-md` with a `1px` hairline border on scroll.
- Clean text links (`PHOTOGRAPHY`, `FILMS`, `STORIES`, `INVESTMENT`, `INQUIRE`) + discreet `MENU` trigger opening a full-screen `#111110` split editorial overlay menu with preview portrait and studio coordinates.
- Mobile hairline 5-tab dock (`Home`, `Stories`, `Gallery`, `Films`, `Inquire`) with subtle active underline indicator.

### Section 2: Full-Screen Cinematic Video Hero (Reel 3 Only)
- Plays **Reel 3** (`/assets/videos/reel-6.mp4`, `autoPlay muted loop playsInline`) — full-bleed on mobile, refined split/darkened composition on desktop where `9:16` fits cleanly without head clipping.
- Minimalist overlay: `BANGALORE · DESTINATION`, *"Quietly observing life’s truest chapters."*, and whisper-quiet `EXPLORE STORIES` + `SOUND ON / OFF` controls.

### Section 3: The Brand Manifesto
- Expansive whitespace centered around an architectural serif statement + Dreambox's 4 creative houses (`WEDDINGS` · `MODEL & EDITORIAL` · `MATERNITY & FAMILY` · `4K CINEMA`).

### Section 4: Asymmetric Real Stories (Coffee-Table Monograph Spreads)
- Staggered borderless `aspect-[4/5]` spreads for Heritage Wedding, Destination Pre-Wedding, Model & Couture Lookbook, and Maternity & Family Story, opening a multi-frame monograph modal.

### Section 5: Photography & Videos Archive (`#work`)
- Hairline text-tab filter bar (`All`, `Weddings`, `Pre-Wedding`, `Model & Fashion`, `Maternity & Family`, `Portraits`, `Cinema Reels`) with borderless `aspect-[3/4]` / `aspect-[4/5]` photos and `aspect-[9/16]` video cards + full-screen Lightbox.

### Section 6: Creative Disciplines & Offerings (Typographic Index)
- 2-column editorial index with hover-reveal portrait preview (`Luxury Weddings`, `Model & Fashion Portfolio`, `Pre-Wedding`, `Maternity & Newborn`, `Cultural Ceremonies`, `Executive Portraits & Commercial`).

### Section 7: Cinema Films & Hand-Bound Albums (`#0E0E0F` Darkroom Chapter)
- Horizontal `aspect-[9/16]` cinema reels strip + compact `9:16` darkroom player modal + 3D lay-flat linen album viewer (*"Made to be held"*).

### Section 8: Commissions & Investment Guide (`#packages`)
- Architectural typographic columns for Wedding Collections (`The Moment`, `The Story`, `The Heirloom` + coverage add-ons) and Private Studio Sessions (`Executive Portraits`, `Model & Fashion Portfolio`, `Baby Milestones`, `Maternity Essay`, `Pre-Wedding Story`).

### Section 9: Words, Venues & Journal Notes
- Large italic pull-quotes with square shoot portraits, subtle venue strip, and 3 minimal journal notes with clean reader modals.

### Section 10: Get In Touch (`#contact`)
- Split composition on `#FAF9F6` with Indiranagar/Koramangala studio hours, WhatsApp link, Instagram (`@dreambox_studio.in`) showcase, accordion FAQs, minimalist underline-style inquiry form, and discreet floating WhatsApp icon.
