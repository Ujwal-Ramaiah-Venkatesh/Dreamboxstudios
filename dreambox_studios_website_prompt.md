# Project Prompt: Dreambox Studios — Editorial Photography & Cinematography Portfolio

## CRITICAL EXECUTION RULES (READ FIRST)
- **DO NOT read, open, inspect, base64-encode, or load any image or video files** from `/Photos`, `/Dreambox studio vedio`, `/reference vedio`, `/public/assets`, or `Dreambox logo.jpg` into your context—only list filenames if needed, or reference clean relative paths (e.g., `/logo/logo.jpg`, `/assets/gallery/photo-1.png` through `photo-44.png`) in code.
- **Build the complete application cleanly in code** with graceful fallback frames so every component renders properly even if an asset path changes.
- **Respect the updated Gallery-First Visual Direction below**—avoid heavy black-and-gold themes; keep the canvas neutral, editorial, bright, and photo-centric so Dreambox Studios' photography is the hero.

---

## 1. Project Overview & Objective
Create a high-converting, gallery-first, editorial web application for **Dreambox Studios** (`@dreambox_studio.in`), a premier photography and cinematography studio based in **Bangalore, Karnataka, India**.

Inspired by leading Bangalore creative studios—**Royale Camera** (`royalecamera.com`), **Nevervoid** (`nevervoid.com`), and **Rajeshwari Photos** (`rajeshwariphotos.com`)—the website must immediately establish **credibility and client trust** on the home page by showcasing real, high-resolution signature work, transparent session/package pricing in INR (`₹`), verified client reviews, and friction-free booking via WhatsApp and online inquiry forms.

### Brand & Asset Paths
- **Brand Name:** Dreambox Studios (`@dreambox_studio.in`)
- **Location:** Indiranagar / Koramangala, Bangalore, Karnataka, India
- **Logo Path:** `/logo/logo.jpg` (with clean monochrome/minimalist SVG emblem fallback)
- **Media Paths:** Reference relative paths under `/assets/gallery/` (`photo-1.png` through `photo-44.png`, sourced from Dreambox's `IMG_*.PNG` wedding, maternity, model, and portrait shoots—excluding interior/wall decor `.webp` images) and `/assets/videos/` (`reel-1.mp4` through `reel-7.mp4`).

---

## 2. Visual Identity & Color Theme (Gallery-First Palette)
> **Design Principle:** Like a modern fine-art photography gallery (inspired by Nevervoid & Royale Camera), neutral backgrounds allow skin tones, silk garments, florals, and ambient lighting in photographs to shine without clashing with metallic gold or heavy dark-mode gimmicks.

- **Color Palette:**
  - **Primary Canvas:** Crisp Gallery White (`#FFFFFF`) & Warm Alabaster (`#FAF8F5`)
  - **Secondary Surfaces & Cards:** Soft Gallery Stone (`#F3F1EC`) with subtle hairline borders (`#E4E0D8`)
  - **Primary Typography / Ink:** Deep Studio Charcoal (`#161618`) for headlines; Muted Slate (`#52525B`) for body copy and metadata
  - **Refined Accent:** Warm Editorial Bronze / Espresso Umber (`#8B5E3C` / `#6F4E37`) for subtle labels, active states, and badges, paired with Rose-Terracotta (`#C99684`) and Solid Obsidian (`#1E161C` / `#18181B`) primary CTA pills
  - **Editorial Contrast Band (Cinema / Light-Study Section):** Matte Charcoal (`#141416`) with crisp `#FAF8F5` text reserved solely for cinema film reels and studio lighting showcases
- **Typography:**
  - **Headings:** Refined editorial serif (`Cormorant Garamond` / `Playfair Display`) with clean hierarchy and restrained italic accents
  - **Body & UI:** Clean modern sans-serif (`Plus Jakarta Sans` / `Inter`) with clear readability, subtle uppercase micro-labels (`tracking-[0.18em]`), and generous whitespace
- **Motion & Mobile-App Feel:**
  - **2-Second Logo Splash Screen:** On every initial load and browser refresh, display the Dreambox Studios logo centered on `#FAF8F5` with a smooth 2-second circular progress ring before revealing the home page.
  - **App-Like Navigation:** Clean top app header (`BOOK NOW →` pill) plus a fixed 5-tab mobile bottom navigation bar (`Home`, `Services`, `Gallery`, `Packages`, `Contact`) with active pill highlighting.

---

## 3. Home Page & Core Interactive Features (Trust & Showcase First)

### Section 1: Sticky App-Style Header & Mobile Bottom Navigation
- Clean white/translucent glass header (`#FFFFFF/95` with `backdrop-blur-md` and `1px` `#E4E0D8` border), left circular Dreambox logo + subtext, center desktop links (`WORK`, `SERVICES`, `STORIES`, `PACKAGES`, `JOURNAL`, `REVIEWS`, `CONTACT`), and right `BOOK NOW →` pill.
- Fixed mobile bottom app dock (`Home`, `Services`, `Gallery`, `Packages`, `Contact`) with active-section scroll tracking.

### Section 2: Signature Reel 3 Video Hero & Trust Fold (Mobile & Desktop)
- Single signature HTML5 `<video autoPlay muted loop playsInline>` hero running **Reel 3** (`/assets/videos/reel-6.mp4`) with a mute/unmute toggle—full-bleed `object-cover` on mobile viewports and a clean split-layout uncropped `9:16` cinema frame on desktop so the entire vertical film fits neatly inside the screen without zoom clipping.
- Centered/editorial overlay: `BANGALORE • KARNATAKA` pill badge, headline (*"Crafting Timeless Visual Stories"*), specialty strip (`WEDDINGS • PRE-WEDDING • MODEL PORTFOLIOS • FILMS`), italic tagline (*"You Dream It, We Frame It"*), and dual CTA pills (`VIEW PACKAGES →` and `BOOK CONSULTATION →`).
- **Credibility Strip (Directly Below Hero):**
  - `10+ Years` Experience · `500+` Celebrations & Shoots · `4.9 ★` Google Rating (`180+ Verified Reviews`) · `Bangalore & Beyond` Coverage.

### Section 3: Filterable Photos & Videos Gallery (Inspired by Royale Camera & Nevervoid)
- **Title:** *"Selected Work"* — *"Browse curated wedding photography, model & fashion portfolios, family milestones, and 4K cinema reels."*
- **Interactive Category Filter Tabs:**
  - `All Work` (showcases both Photos and Videos together)
  - `Weddings & Rituals` (South/North Indian traditions, Muhurtham, Christian & destination weddings)
  - `Pre-Wedding & Couples` (Outdoor estate & studio editorial sessions)
  - `Model & Fashion Shoots` (Agency comp cards, studio lookbooks, runway & couture styling)
  - `Maternity, Baby & Family` (Maternity, newborn, naming ceremonies, *Langha Voni*, *Griha Pravesh*)
  - `Portraits & Commercial` (Executive headshots, fitness, product & brand campaigns)
  - `Videos & Reels` (Hover-to-preview cinema cards with play indicator and full-screen video playback)
- **Masonry / Editorial Grid:** Clean matte framed photos and playable video cards with shoot location tag and **full-screen Lightbox Modal** (rendering either high-res photo or HTML5 `<video controls autoPlay>` player), camera/lens EXIF details, shoot story, and *"Book a Similar Shoot"*.

### Section 4: Interactive Color-Grading & Style Showcase (Inspired by Nevervoid)
- **Title:** *"Crafted in light & tone."*
- **Interactive Style Switcher:** Lets prospective clients toggle between Dreambox's signature post-production aesthetics on a featured portrait:
  1. **True-to-Life Editorial** (Natural skin tones, crisp daylight clarity)
  2. **Warm Heritage Film** (Soft Kodak-inspired warmth, creamy highlights)
  3. **Timeless Monochrome** (High-contrast fine-art black & white)
- Demonstrates technical mastery in lighting and color grading—building immediate confidence in quality.

### Section 5: Comprehensive Service Categories & Traditional Milestones (Inspired by Rajeshwari Photos & Royale Camera)
- Clean 2x3 or 3-column editorial service cards with real preview photography and starting price tags:
  1. **Luxury Weddings & Receptions** (Multi-day candid + traditional coverage, From ₹75,000)
  2. **Model & Fashion Portfolio Shoots** (Agency-ready comp cards, high-fashion lighting, indoor cyclorama & outdoor editorial looks, From ₹12,500)
  3. **Pre-Wedding & Engagement Stories** (Destination, heritage villas & studio, From ₹45,000)
  4. **Maternity, Newborn & Baby Milestones** (Safe, styled indoor & outdoor sessions, From ₹15,000)
  5. **Cultural & Family Ceremonies** (*Namakaranam*, Half-Saree / *Langha Voni*, *Griha Pravesh*, Milestone Birthdays, From ₹25,000)
  6. **Executive Headshots & Commercial Films** (LinkedIn, corporate lookbooks, 4K DGCA-certified drone, From ₹8,500)

### Section 6: Playable Cinema Reels & Studio Darkroom Contrast Feature (Matte Charcoal Band)
- A dedicated `#141416` darkroom contrast section highlighting **Dreambox Cinema Films & Studio Lighting**:
  - **Interactive 7-Reel Horizontal Cinema Strip:** Swipeable vertical/cinematic video cards (`/assets/videos/reel-1.mp4` through `reel-7.mp4`) with hover playback preview and full-screen click-to-play video modal (`controls` + `autoPlay`).
  - **Interactive 3D Lay-Flat Album Preview:** Realistic double-page spread viewer (*"Made to be held"*) showing how Dreambox delivers archival Belgian linen wedding albums.

### Section 7: Transparent Packages, Session Storefront & Custom Quote Builder (Inspired by Royale Camera)
- **Title:** *"Transparent Collections & Session Booking"*
- **Tab Switcher:** Toggle between **Wedding & Event Collections** and **Single-Session Shoots** (Executive Headshots ₹8,500, Model & Fashion Portfolio ₹12,500, Baby Milestone ₹15,000, Maternity Session ₹18,000, Pre-Wedding Day Shoot ₹45,000).
- **3-Column Wedding Tier Cards:**
  - **The Moment** — ₹75,000 (Intimate single-event coverage)
  - **The Story** — ₹1,65,000 (Full-day wedding photo + 4K highlight film)
  - **The Heirloom** — ₹3,25,000 (Multi-day wedding + feature film + archival linen album)
- **"Customize Your Coverage" Add-On Calculator:**
  - Real-time INR (`₹`) calculator with toggle pills: Extra Hours (+₹15,000), Second Photographer (+₹25,000), Drone Coverage (+₹20,000), Same-Day Reception Edit (+₹35,000), Archival Heirloom Album (+₹30,000), Pre-Wedding Shoot (+₹45,000).
  - `REQUEST THIS QUOTE` button scrolls to the booking form and auto-populates the selected collection and add-ons.

### Section 8: Client Testimonials, Google Reviews & Trust Proof (Inspired by Nevervoid)
- **Featured Couple & Corporate Reviews:** 3–4 authentic client stories paired with thumbnail photos from their actual shoots, star ratings (`5.0 ★`), and event locations (e.g., Taj West End, Bangalore Palace, Indiranagar Studio).
- **Venue & Client Experience Strip:** Highlighting venues and sectors served across Bangalore & South India.

### Section 9: Studio Journal & Shoot Prep Guides (Inspired by Nevervoid)
- 3 crisp editorial guide cards with modal reader previews to educate and convert visitors:
  - *"How to Prepare for a Morning Muhurtham for the Best Natural Light"*
  - *"What to Wear for Your Bangalore Pre-Wedding or Couple Session"*
  - *"Executive Headshots vs. Editorial Portraits: Choosing the Right Lighting"*

### Section 10: Date Availability, Studio Contact, FAQs & Footer
- **Split Layout on Warm Alabaster (`#FAF8F5`):**
  - **Left Column:** Bangalore studio address (Indiranagar 100 Ft Road / Koramangala), studio hours (`10:00 AM – 8:00 PM Daily`), direct phone, **instant WhatsApp chat button**, a dedicated **Check Latest Reels & Shoots on Instagram (`@dreambox_studio.in`)** card linking to `https://instagram.com/dreambox_studio.in`, and collapsible **Booking & Delivery FAQs** (turnaround time, raw files policy, travel/destination bookings, rescheduling).
  - **Right Column:** Clean **Check Availability & Request Proposal** form (Name, Email/Phone, Event Date, Venue/City, Pre-filled Package/Session Estimate, Shoot Notes) with instant confirmation state and direct *"Send via WhatsApp"* option.
- **Floating WhatsApp Concierge Pill:** Subtle bottom-right floating button (`bottom-20` on mobile, `bottom-6` on desktop) positioned cleanly above the fixed mobile bottom navigation bar.
- **Structured Footer:** Quick links, service categories, studio hours, privacy/booking terms summary, copyright, and generous bottom padding on mobile (`pb-24`) to clear the bottom app dock.

---

## 4. Technical Stack & Performance Guidelines
- **Framework:** React (Vite) + Tailwind CSS + Lucide Icons.
- **Motion & Video:** Framer Motion + Lenis smooth scroll + exact 2-second Dreambox logo splash screen on load and refresh, paired with `preload="metadata"` + `playsInline` HTML5 videos for smooth mobile and desktop playback.
- **Accessibility & Responsiveness:** High contrast (`>= 4.5:1` charcoal on white/alabaster), keyboard-accessible modals/filters, touch-friendly mobile carousels and app-style bottom tabs, and fast image loading with `loading="lazy"` on below-the-fold gallery items.
