# Project Prompt: Dreambox Studios — Editorial Photography & Cinema Atelier

## CRITICAL EXECUTION RULES (READ FIRST)
- **DO NOT read, open, inspect, base64-encode, or load any image or video files** from `/Photos`, `/Dreambox studio vedio`, `/reference vedio`, `/public/assets`, or `Dreambox logo.jpg` into your context—only list filenames if needed, or reference clean relative paths (`/logo/logo.jpg`, `/assets/gallery/photo-1.png`–`photo-44.png`, `/assets/videos/reel-1.mp4`–`reel-7.mp4`).
- **Use ONLY Dreambox Studios photography and videos** (wedding, pre-wedding, model & fashion, maternity, family, and portrait shoots from `IMG_*.PNG` and `.mp4` reels)—zero interior/wall decor stock images.
- **Strict Aspect-Ratio Fitting:** All `720×1280` (`9:16`) videos must render inside `aspect-[9/16]` or full-bleed mobile containers without black bars or zoom clipping; all portrait photos (`0.71–0.90` ratio) must render inside `aspect-[4/5]` / `aspect-[3/4]` frames with face-safe `object-[50%_18%]` framing (and `object-contain` inside modals/lightboxes).

---

## 1. Brand Vision & Differentiation Strategy (Inspired by House On The Clouds, Improvised for Dreambox)
Create an unhurried, museum-grade editorial portfolio and booking web application for **Dreambox Studios** (`@dreambox_studio.in`), based in **Indiranagar & Koramangala, Bangalore**.

### What We Adopt from House On The Clouds (Editorial Soul)
- **Art-Book Storytelling Flow:** Asymmetric magazine-style spacing, generous negative space, and curated real-shoot narratives where scrolling feels like turning through a fine-art monograph rather than browsing a template.
- **Brand Manifesto:** A poetic, wide-tracked studio statement introducing Dreambox's non-intrusive, emotion-first philosophy.
- **Dedicated Creative Branches:** Distinct visual chapters for **Photography**, **Cinema Films**, **Editorial & Model Lookbooks**, and **Intimate Milestones (Maternity & Family)**.

### How We Improvise So It Does NOT Look Similar
1. **Warm Alabaster & Editorial Clay Palette (Instead of Stark Black & White):** Pair crisp gallery white (`#FFFFFF`) and warm alabaster (`#FAF8F5`) with soft stone (`#F3F1EC`), deep espresso charcoal (`#161618`), and muted terracotta-bronze (`#C99684` / `#8B5E3C`)—bringing South Indian warmth rather than cold monochrome.
2. **2-Second Brand Splash + Native Mobile-App UX (Instead of Static Desktop Hamburger):**
   - Load a centered **2-second Dreambox Studios logo splash screen** with a smooth circular progress ring on every initial load and browser refresh.
   - Provide an app-style top bar (`BOOK NOW →`) and a **fixed 5-tab mobile bottom navigation dock** (`Home`, `Stories`, `Gallery`, `Packages`, `Contact`) with active-section pill highlights.
3. **Asymmetric Reel 3 Video Hero:** Full-bleed vertical cinema (`Reel 3`) on mobile screens, and a balanced split-editorial frame (`9:16` uncropped film beside typography) on desktop so faces and motion fit 100% cleanly in the viewport.
4. **Interactive Client Conversion Tools:** Transparent INR (`₹`) package & single-session calculator, live color-grading previewer, playable cinema reel drawer, and direct WhatsApp + Instagram (`@dreambox_studio.in`) discovery.

---

## 2. Visual Identity & Typography
- **Primary Canvas:** Crisp White (`#FFFFFF`) & Warm Alabaster (`#FAF8F5`)
- **Surface Cards & Dividers:** Soft Stone (`#F3F1EC`) with `1px` hairline borders (`#E4E0D8`)
- **Primary Ink:** Deep Studio Charcoal (`#161618`) and Muted Slate (`#52525B`)
- **Editorial Accents:** Warm Bronze (`#8B5E3C`), Rose-Terracotta (`#C99684` for primary hero pill CTA), and Obsidian (`#1E161C` / `#18181B`)
- **Contrast Band (Cinema & Album Monograph):** Matte Darkroom Charcoal (`#141416`) with `#FAF8F5` text
- **Typography:**
  - **Headings:** `Cormorant Garamond` / `Playfair Display` (editorial italic accents, unhurried tracking)
  - **Body & Micro-Labels:** `Plus Jakarta Sans` / `Inter` (wide-tracked uppercase labels `tracking-[0.2em]`)

---

## 3. Page Architecture & Sections

### Phase 0: 2-Second Logo Splash Screen (Every Load & Refresh)
- Centered `/logo/logo.jpg` inside an animated circular progress stroke on `#FAF8F5` lasting `2000ms` on every mount/refresh, smoothly crossfading into the Home Hero.

### Section 1: App-Style Sticky Header & Mobile Bottom Dock
- Sticky translucent header (`#FFFFFF/95`, `backdrop-blur-md`) with circular Dreambox logo, `Bangalore · Photo & Cinema` sublabel, minimal desktop links (`STORIES`, `WORK`, `SERVICES`, `FILMS`, `PACKAGES`, `CONTACT`), WhatsApp icon, and `BOOK NOW →` pill.
- Fixed mobile bottom dock (`Home`, `Stories`, `Gallery`, `Packages`, `Contact`) with soft tinted active pill indicator.

### Section 2: Split-Editorial Reel 3 Video Hero & Brand Manifesto
- **Hero:** Plays **Reel 3** (`/assets/videos/reel-6.mp4`) with `Muted / Sound On` toggle—full-bleed on mobile, framed uncropped `9:16` cinema reel beside editorial typography on desktop (`BANGALORE • KARNATAKA`, *"Crafting Timeless Visual Stories"*, `WEDDINGS • PRE-WEDDING • MODEL PORTFOLIOS • FILMS`, *"You Dream It, We Frame It"*, dual CTAs `VIEW PACKAGES →` and `BOOK CONSULTATION →`).
- **Brand Manifesto Band (HOTC-Inspired Editorial Statement):**
  - Centered typographic essay: *"We document the quiet pauses, the unscripted laughter, and the heirloom moments that outlive trends."*
  - Subtle **Credibility Metrics Bar**: `10+ Years` · `500+ Celebrations & Shoots` · `4.9 ★ Google Rating` · `Bangalore & Destination`.

### Section 3: Curated Real Stories (Asymmetric Photo Essays — HOTC Improvisation)
- Asymmetric 2-column magazine cards showcasing **4 Signature Commissions** (a Heritage Wedding, a Destination Pre-Wedding, a Model & Fashion Editorial, and a Maternity & Family Story).
- Clicking any story opens a **Story Monograph Modal** showing the narrative note, venue, camera/film stock notes, and a multi-frame photo essay strip from that specific shoot (rather than a single isolated photo).

### Section 4: Filterable Photos & Videos Gallery (`#work`)
- **Filter Tabs:** `All Work`, `Weddings & Rituals`, `Pre-Wedding & Couples`, `Model & Fashion Shoots`, `Maternity, Baby & Family`, `Portraits & Commercial`, `Videos & Reels`.
- **Aspect-Safe Masonry Grid:** Portrait photos in `aspect-[3/4]` / `aspect-[4/5]` (`object-[50%_18%]`), video cards in exact `aspect-[9/16]` with hover playback preview, and a scrollable `max-h-[90svh]` Lightbox Modal (`object-contain` for photos, exact `aspect-[9/16]` player for videos) with *"Book a Similar Shoot"*.

### Section 5: Creative Branches & Services (`#services`)
- Editorial `aspect-[4/5]` portrait cards with starting INR pricing:
  1. **Luxury Weddings & Receptions** (`From ₹75,000`)
  2. **Model & Fashion Portfolio Shoots** (`From ₹12,500`)
  3. **Pre-Wedding & Engagement Stories** (`From ₹45,000`)
  4. **Maternity, Newborn & Baby Milestones** (`From ₹15,000`)
  5. **Cultural & Family Ceremonies** (*Namakaranam*, *Langha Voni*, *Griha Pravesh*, `From ₹25,000`)
  6. **Executive Headshots & Commercial Films** (`From ₹8,500`)

### Section 6: Interactive Color-Grading & Light Study
- Live tone switcher on a featured portrait comparing **True-to-Life Editorial**, **Warm Heritage Film**, and **Timeless Monochrome**.

### Section 7: Matte Darkroom Cinema Reels & 3D Lay-Flat Album (`#141416` Band)
- **Horizontal Cinema Reels Strip:** Swipeable `aspect-[9/16]` cards for Dreambox's short films with a compact `9:16` full-screen video player modal.
- **Interactive 3D Lay-Flat Album Viewer (*"Made to be held"*):** Double-page `aspect-[4/5]` archival spread with 3D CSS page-turn animations.

### Section 8: Transparent Collections, Single Sessions & Quote Builder (`#packages`)
- Tab switcher between **Wedding Collections** (`The Moment` ₹75,000 · `The Story` ₹1,65,000 · `The Heirloom` ₹3,25,000 + real-time INR add-on calculator) and **Single-Session Shoots** (Executive Headshots ₹8,500 · Model & Fashion Portfolio ₹12,500 · Baby Milestone ₹15,000 · Maternity ₹18,000 · Pre-Wedding ₹45,000).

### Section 9: Client Testimonials & Editorial Prep Journal
- Verified couple, model, and corporate reviews with shoot thumbnails and Bangalore venue strip (*Taj West End*, *The Leela Palace*, *Bangalore Palace*, *Tamarind Tree*, *ITC Windsor*).
- 3 concise prep guides (*Morning Muhurtham Light*, *Model & Couple Wardrobe Guide*, *Executive Portrait Lighting*) with modal reader view.

### Section 10: Studio Consultation, Instagram Showcase, FAQs & Footer (`#contact`)
- Split layout on `#FAF8F5`: Indiranagar / Koramangala address, studio hours (`10:00 AM – 8:00 PM`), **WhatsApp Concierge**, dedicated **Check Latest Reels on Instagram (`@dreambox_studio.in`)** card, collapsible **Booking FAQs**, and availability inquiry form with *"Send via WhatsApp"* integration.
- Floating WhatsApp button (`bottom-20` on mobile, `bottom-6` on desktop) and `pb-24` mobile footer clearance above the app dock.
