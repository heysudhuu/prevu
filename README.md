<div align="center">

<img src="public/images/prevu-logo.jpg" alt="Prevu Logo" width="260" />

# 🎓 PREVU
### Open-Source Academic Vault, Timed CBT Simulator & Peer Intelligence Platform
**Engineered for Chandigarh University • Department of Computer Science & Engineering**

<br />

[![Live Portal](https://img.shields.io/badge/Live%20App-prevutech.in-238636?style=for-the-badge&logo=cloudflare&logoColor=white)](https://prevutech.in)
[![Vercel Mirror](https://img.shields.io/badge/Mirror-prevu--psi.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://prevu-psi.vercel.app)
[![Figma Redesign](https://img.shields.io/badge/Figma-Mobile%20Design%20System-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149)
[![Release](https://img.shields.io/github/v/release/heysudhuu/prevu?style=for-the-badge&color=238636&label=Release)](https://github.com/heysudhuu/prevu/releases)
[![WhatsApp Community](https://img.shields.io/badge/WhatsApp-Community-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt)
[![Instagram](https://img.shields.io/badge/Instagram-%40prevuoffical-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/prevuoffical)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.3.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%26%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Admin-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-13-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br />

<p align="center">
  <strong>Prevu</strong> is a student-engineered academic ecosystem built to organize, verify, and deliver Previous Year Question Papers (<code>MST-1</code>, <code>MST-2</code>, <code>EST</code>), Study Hub notes &amp; playlists, <strong>CBT Mock Tests (Core CS, UHV-1, AMCAT &amp; 29+ Open Electives)</strong>, a <strong>CU SGPA/CGPA Academic Calculator</strong>, and AI-assisted study workflows — all in a fast, terminal-inspired dark interface designed in Figma.
</p>

<p align="center">
  <a href="#-whats-new--recent-updates">What's New</a> •
  <a href="#-figma-design-system--interface-showcase">Figma & Screenshots</a> •
  <a href="#-pro-user-power-workflows">Pro Workflows</a> •
  <a href="#-cbt-arena-catalog">CBT Catalog</a> •
  <a href="#-core-platform-modules">Core Modules</a> •
  <a href="#-system--pipeline-architecture">Architecture</a> •
  <a href="#-local-development-setup">Setup Guide</a>
</p>

</div>

---

## ✨ What's New & Recent Updates

- **CU Academic Calculator (`/calculator`):** Internal, external, online CBT, hybrid, and practical marks calculator with Marks → Approx SGPA/CGPA estimation and printable PDF reports.
- **29 Open Elective CBT Banks + `UHV-1` & `UCT294`:** Static edge-served JSON MCQ banks (`public/cbt-data/*.json`) plus Universal Human Values 1 (120 MCQs & 17 passages).
- **CBT Notes & Question Banks (`/cbt/notes`):** 4×10 card grid with category filter pills, instant search, 40 pre-generated 1st-page PDF thumbnails (`public/cbt-thumbs/*.jpg`), and direct static PDF preview/download on Cloudflare Workers.
- **Upgraded CBT Motion & UI/UX:** Sliding `layoutId` workspace & result tabs, live exam progress bar, `150ms ease-out` question transitions, SVG radial accuracy ring, spring config modal, and `prefers-reduced-motion` support.
- **Study Hub Mega-Menu & Partitions (`/study-material`):** Dedicated views for `All-in-One`, `PYQs`, `Notes & Assignments`, `Books`, `YouTube` (16:9 thumbnails), and `Drive` folders.
- **Auto-Generated PDF Thumbnails:** Automatic 1st-page JPEG thumbnail generation on `/upload` and smart top-margin whitespace trimming (`browserThumbnail.ts`).
- **CU 2026–27 Academic Radar, Privacy & Admin Redesign:** Rolling exam countdown, monochrome auth UI, `/privacy` cookie consent controls, redesigned `/admin` console, and SEO/canonical/sitemap updates for `prevutech.in`.

---

## 🎨 Figma Design System & Interface Showcase

Prevu's mobile-first redesign and responsive UI specs are maintained directly in **[Figma — Prevu All Pages Mobile Redesign](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149)**. Every production route mirrors these tokens, spacing rules, and portaled bottom-sheet ergonomics.

### 🖥️ Desktop & Figma Mobile Showcase

| Terminal Hero & Quick Launch | CBT Arena (`18 Subjects • 3,495 MCQs`) | Figma Mobile CBT Spec (`390px`) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-hero.jpg" alt="Prevu Terminal Hero" width="100%" /> | <img src="docs/screenshots/cbt-arena.jpg" alt="Prevu CBT Arena" width="100%" /> | <img src="docs/screenshots/figma-cbt-mobile.png" alt="Figma Mobile CBT Screen" width="230" /> |

<div align="center">
  <strong>Academic Resource Vault & Multi-Modal Filters (<code>/browse</code>)</strong><br /><br />
  <img src="docs/screenshots/resource-vault.jpg" alt="Prevu Resource Vault" width="85%" />
</div>

<br />

<div align="center">
  <strong>3D System Architecture &amp; Live Infrastructure (<code>prevutech.in</code>)</strong><br /><br />
  <img src="docs/screenshots/prevu-3d-architecture.jpg" alt="Prevu 3D Isometric System Architecture" width="90%" />
</div>

### 📐 Figma Artboards & Token Specification

| Artboard / Flow | Focus & UX Solution | Direct Figma Frame |
| :--- | :--- | :--- |
| **1. Study Hub (`/browse`)** | Mobile resource cards + filter sheet replacing wide clipped tables | [Open Node `1:2`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-2) |
| **2. PDF Reader (`/paper/[id]`)** | Compact toolbar, AMOLED toggle, annotator, and floating verified download pill | [Open Node `1:121`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-121) |
| **3. CBT Arena Hub (`/cbt`)** | High-contrast subject cards with 1-tap full mock launch & chapter sheet trigger | [Open Node `1:170`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-170) |
| **4. Subject Leaderboard** | Top-3 podium cards + mobile rank table sorted by accuracy and finish speed | [Open Node `2:2`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=2-2) |
| **5. Student Dashboard (`/dashboard`)** | 2×2 stat grid, live MST/EST countdowns, and semester-grouped contributions | [Open Node `2:116`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=2-116) |
| **6. Profile Studio (`/profile`)** | Segmented identity, university program setup, and CBT transcript audit | [Open Node `2:197`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=2-197) |
| **7. CBT Chapter Sheet** | Portaled `z-[90]` sheet above navbars with drag handle & unclipped option cards | [Open Node `15:2`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=15-2) |

<details>
<summary><strong>Design System Tokens (Terminal Git Default Palette & Typography)</strong></summary>

| Token Role | Value | Usage |
| :--- | :--- | :--- |
| **Canvas Background** | `#010409` / `#07070c` | Primary viewport backdrop & AMOLED base |
| **Elevated Surface** | `#0d1117` | Sheets, modals, navigation docks |
| **Interactive Card** | `#161b22` | Question options, pills, metric tiles |
| **Hairline Border** | `#30363d` / `rgba(56,189,248,0.2)` | Card strokes & focused inputs |
| **Primary Emerald** | `#238636` / `#3fb950` | Primary CTAs, verified badges, active pills |
| **Telemetry Cyan** | `#22d3ee` | Subject codes, question counters, links |
| **Leaderboard Amber** | `#f59e0b` | Top scorers, high-yield reappear tags |
| **Typography** | `Inter` + `IBM Plex Mono` | Clean UI headings paired with tabular code/scores |

</details>

---

## ⚡ Pro-User Power Workflows

Designed for speed during high-pressure `MST` / `EST` cram sessions:

| Power Feature | How to Trigger | What It Does |
| :--- | :--- | :--- |
| **Global Command Palette** | Press `Ctrl + K` / `⌘ + K` (Close: `Esc`) | Instant jump across Semesters 1–8, Courses, Tools, and 10 Live Themes |
| **Deep-Link CBT Launcher** | `/cbt?subject=FIN-301` (any code) | Opens the subject drawer and pre-loads its setup modal automatically |
| **10-Palette Theme Engine** | Header Theme Pill or `⌘K` → `Themes` | Live swap across *Terminal Git*, *Cosmic Violet*, *Matrix Cybersec*, *Tokyo Night*, *Dracula Pro*, *Catppuccin Mocha*, *Nord Frost*, *Monokai Pro*, *Cyberpunk Neon*, and *Solarized Dark* |
| **Interactive CLI (`cu-terminal`)** | Home Quick Launch → `cu-terminal` | Keyboard-driven command shell to query subjects, papers, and exam stats |
| **CBT Custom Practice Modes** | Chapter Drawer → Topic or Full Mix | Choose unit-by-unit or full mix, custom MCQ count (`3` to max), Fast/Normal/Relaxed timer, question shuffle, and inline passage grouping |
| **PDF Reader & Annotator** | `/paper/[id]` | Canvas reader with `AMOLED` dark invert, zoom controls, sticky-note/draw annotation overlay, AI Blueprint, and verified PDF download |
| **Semester Batch Export** | `/browse` → Batch Export | Bundles verified semester papers into a single client-side `.zip` via `JSZip` |
| **Zero-Penalty Error Reporting** | In-Test `Report` button | Flags ambiguous/broken questions to moderators without penalizing live attempt progress |

---

## 🎯 CBT Arena Catalog

> Practice full randomized mocks or drill individual chapters across **Core CS, UHV-1, AMCAT, and 29+ Open Electives** with instant explanations, timed countdowns, passage case-study grouping, and live campus rankings.

<details open>
<summary><strong>View All 18 Ready CBT Subjects & Verified Question Counts</strong></summary>

| Code | Subject Name | Category | Sem | Verified MCQs | Chapters / Modules |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `ACP-101` | Academic Career and Pathway Planning | Career & Life Skills | 1 | **160** | 5 Topics + Mix |
| `ENT-101` | Entrepreneurship Mindset *(Parts I–III + 17 Passages)* | Career & Life Skills | 1 | **311** | 9 Topics + Mix |
| `UHV-101` | Universal Human Values, Ethics and Life Skills-2 | UHV Mandatory | 1 | **165** | 16 Topics + Mix |
| `PSY-101` | Foundations of Psychology | Psychology & Well-Being | 1 | **80** | 4 Topics + Mix |
| `GP-102` | Microsoft 365 & Excel | General Proficiency | 1 | **160** | 4 Topics + Mix |
| `SDG-101` | Sustainable Development Goals, Ecology & Environment | Sustainability | 1 | **77** | 3 Topics + Mix |
| `ISK-101` | Interpersonal Skills & Intrapersonal Awareness | Career & Life Skills | 1 | **210** | 5 Topics + Mix |
| `GP-101` | GP – The Science of Well-Being | GP & Well-Being | 2 | **160** | 4 Topics + Mix |
| `COA-201` | Computer Organization & Architecture | Core Technical | 3 | **162** | 6 Topics + Mix |
| `TSK-201` | Team Skills & Professional Communication | Career & Life Skills | 3 | **326** | 6 Modules + Mix |
| `TMP-201` | Time Management, Problem Solving & Critical Thinking | Career & Life Skills | 3 | **357** | 4 Modules + Mix |
| `APT-301` | Quantitative Aptitude (Placements) | Quantitative Aptitude | 5 | **356** | 19 Topics + Mix |
| `LOG-301` | Logical Reasoning & Analytical Puzzles | Logical Reasoning | 5 | **99** | 7 Topics + Mix |
| `GPB-310` | Entrepreneurship Strategy: From Ideation to Exit | Career & Life Skills | 5 | **210** | 6 Modules + Mix |
| `GPB-502` | Introduction to Management (PRDV221) | Career & Life Skills | 5 | **210** | 4 Units + Mix |
| `FIN-301` | **Financial Management Specialization** *(Courses 1–7 + 10 Cases)* | Open Elective | 5 | **130** | 8 Modules + Mix |
| `FSO-307` | Digital Cyber Forensics & Mobile Device Security | Open Elective | 7 | **162** | 4 Modules + Mix |
| `CPE-301` | Cleaner Production & Circular Economy | Open Elective | 7 | **160** | 4 Modules + Mix |

<sub>Additionally registered upcoming technical slots: <code>23CSH-242</code> (Operating Systems) and <code>23CSH-243</code> (DBMS) — awaiting question contributions via <code>/cbt</code> Community Add MCQs or Admin Studio.</sub>

</details>

---

## 🧩 Core Platform Modules

### 1. 🤖 Vee Academic AI (`GlobalAcademicChatbot`)
* **Floating AI Tutor:** Accessible site-wide via the animated **Vee Mascot** pill (`z-40`, tucked beneath portaled modals/sheets).
* **Syllabus-Aligned Quick Prompts:** Derivations, formula recaps, PYQ high-yield breakdowns, and instant concept clarifications.

### 2. 🗄️ Academic Resource Vault (`/browse`, `/upload`, `/vault`)
* **3 Upload Modalities:** Direct verified PDFs, **Google Drive** semester folder bundles, and **YouTube** lecture playlists with auto-extracted metadata & thumbnails.
* **Normalized Taxonomy:** Indexed across Semesters 1–8, Exam Cycles (`MST-1`, `MST-2`, `EST`, `Reappear`), Branches, and Course Codes.
* **Offline-First PWA Vault:** Service worker caching retains saved study materials during campus Wi-Fi congestion.

### 3. 🛡️ Academic Tools & Governance
* **CU Academic Calculator (`/calculator`):** Internal, external, online CBT, hybrid, and practical marks breakdown with SGPA/CGPA estimation and printable PDF reports.
* **CBT Notes & Question Banks (`/cbt/notes`):** Searchable, category-filtered PDF compendiums (AMCAT, Core CS/GATE, Open Electives) with 1st-page PDF thumbnails.
* **Backlog Rescue Hub (`/reappear`):** Remedial PYQs, 80/20 high-yield crash packs, and reappear assignments.
* **Study Planner (`/study-planner`):** Personalized exam countdown tracker and syllabus unit checklists.
* **Offline Vault (`/vault`) & Privacy (`/privacy`):** Service-worker saved papers and transparent cookie/data consent controls.
* **Commit Heatmap & Arcade Snake:** Interactive contribution graph on the homepage.
* **Admin Studio (`/admin`):** Redesigned admin console with live analytics, CBT manager, moderation queues, and flagged report resolution.

---

## 🏛️ System & Pipeline Architecture

Prevu runs on a **Next.js 16 App Router** stack combining **Firebase Auth**, **Supabase PostgreSQL + Storage**, **Offline PWA Caching**, and **OpenAI Tutor APIs**.

```mermaid
flowchart LR
    classDef client fill:#0d1117,stroke:#58a6ff,stroke-width:2px,color:#e6edf3
    classDef auth fill:#161b22,stroke:#f0883e,stroke-width:2px,color:#e6edf3
    classDef server fill:#0d1117,stroke:#3fb950,stroke-width:2px,color:#e6edf3
    classDef data fill:#161b22,stroke:#a371f7,stroke-width:2px,color:#e6edf3
    classDef ai fill:#0d1117,stroke:#39d353,stroke-width:2px,color:#e6edf3

    subgraph L1["1 · Client, Figma UI & PWA Layer"]
        UI["React 19 UI + ⌘K Command Palette"]:::client
        CBT["CBT Engine (Core CS, UHV-1, AMCAT & 29+ Open Electives)"]:::client
        VEE["Vee AI Mascot & Chat Drawer"]:::ai
        SW["Service Worker (Offline Vault)"]:::client
    end

    subgraph L2["2 · Identity & Edge Guard"]
        FB["Firebase Auth (Google / Email)"]:::auth
        CK["HttpOnly Cookie Session"]:::auth
        MW["Edge RBAC & JWT Verifier"]:::auth
    end

    subgraph L3["3 · Next.js 16 Server Pipeline"]
        RSC["React Server Components"]:::server
        SA["Validated Server Actions"]:::server
        LP["GDrive & YouTube Link Parser"]:::server
        CD["Smart Cohort Dispatcher"]:::server
    end

    subgraph L4["4 · Data, Storage & AI"]
        PG[("Supabase PostgreSQL + RLS")]:::data
        ST[("Supabase Asset Storage")]:::data
        LLM["OpenAI API (gpt-4o-mini)"]:::ai
    end

    UI -->|"Auth Token"| FB
    FB -->|"Signed Cookie"| CK
    CK -->|"Verify"| MW
    MW --> RSC

    UI -->|"Offline Cache"| SW
    UI -->|"Practice / Mock"| CBT
    CBT -->|"Upsert Score"| SA

    VEE -->|"Academic Query"| LLM
    UI -->|"Uploads & Requests"| SA
    SA --> LP
    SA --> CD
    SA --> PG
    SA --> ST
    CD -->|"Semester Alerts"| PG
    RSC <-->|"Indexed Queries"| PG
```

---

## 📁 Project Structure

```text
Prevu/
├── docs/screenshots/              # README desktop & Figma mobile UI showcases
├── public/
│   ├── cbt-data/                  # 29 Open Elective JSON MCQ banks (edge-served)
│   ├── cbt-notes/                 # 40+ Question Bank & CBT Note PDFs
│   ├── cbt-thumbs/                # Auto-generated 1st-page JPEG thumbnails
│   ├── images/                    # Mascot, logo & PWA icon assets
│   └── llms.txt                   # Machine-readable LLM site index
├── scripts/
│   └── generate-cbt-thumbnails.mjs # Playwright + pdf.js thumbnail generator
├── src/
│   ├── app/                       # Next.js 16 App Router pages & Server Actions
│   │   ├── admin/                 # Redesigned moderation, analytics & CBT console
│   │   ├── browse/                # Academic Resource Vault & multi-filters
│   │   ├── calculator/            # CU Marks, SGPA & CGPA Calculator
│   │   ├── cbt/                   # CBT Arena, /cbt/notes & /cbt/contribute
│   │   ├── dashboard/             # Student workspace & progress overview
│   │   ├── paper/[id]/            # PDF canvas reader, dark mode & annotations
│   │   ├── privacy/               # Privacy & cookie consent center
│   │   ├── profile/               # Student identity, settings & CBT transcript
│   │   ├── reappear/              # Backlog Rescue Hub
│   │   ├── requests/              # Peer paper request & vouch board
│   │   ├── study-material/        # Partitioned Study Hub (PYQs, Notes, Books, YT, Drive)
│   │   ├── study-planner/         # Exam prep planner
│   │   ├── upload/                # Multi-modal uploader + auto PDF thumbnails
│   │   └── vault/                 # Offline PWA Vault
│   ├── components/
│   │   ├── ai/                    # Vee Academic AI chatbot & hints
│   │   ├── annotator/             # PDF canvas drawing & sticky-note overlay
│   │   ├── calculator/            # CU marking engine & printable report UI
│   │   ├── cbt/                   # Animated CBT Hub, Config Modal & Exam Runner
│   │   ├── landing/               # Terminal hero, cu-terminal, Hall of Fame
│   │   ├── navigation/            # Live Exam Radar, Study Hub Mega-Menu, Mobile Nav
│   │   └── search/                # Global ⌘K Command Palette
│   └── lib/
│       ├── cbt/                   # CBT registry, overrides & subject MCQ banks
│       ├── pdf/                   # Browser PDF thumbnail & whitespace trimmer
│       └── constants/             # 10-palette theme definitions (themes.ts)
├── COMPLETE_SUPABASE_SCHEMA.sql   # Core relational schema
├── RUN_IN_SUPABASE_CBT_TABLES.sql # CBT leaderboard, overrides & flags tables
├── COMMUNITY_REQUESTS_HELP_SCHEMA.sql
└── SECURE_SUPABASE_RLS.sql        # Row Level Security policies
```

---

## 🗄️ Database Schema

<details>
<summary><strong>View Mermaid ER Diagram (Users, Resources, Subjects, Notifications)</strong></summary>

```mermaid
erDiagram
    USERS ||--o{ RESOURCES : "uploads"
    USERS ||--o{ BOOKMARKS : "saves"
    USERS ||--o{ RESOURCE_UPVOTES : "upvotes"
    USERS ||--o{ PAPER_REQUESTS : "requests"
    USERS ||--o{ REQUEST_RESPONSES : "contributes"
    USERS ||--o{ STUDENT_NOTIFICATIONS : "receives"
    BRANCHES ||--o{ SUBJECTS : "contains"
    SUBJECTS ||--o{ RESOURCES : "classified_under"
    EXAM_TYPES ||--o{ RESOURCES : "categorized_by"
    PAPER_REQUESTS ||--o{ REQUEST_RESPONSES : "receives_help"

    USERS {
        text id PK
        text email
        text name
        text username
        text role
        integer semester
        timestamp created_at
    }

    RESOURCES {
        uuid id PK
        text title
        text file_url
        text file_type
        integer semester
        uuid subject_id FK
        uuid exam_type_id FK
        text uploaded_by FK
        boolean is_approved
        boolean is_reappear
        text reappear_type
        text resource_link_type
        text external_url
        text youtube_video_id
        text thumbnail_url
        timestamp created_at
    }

    SUBJECTS {
        uuid id PK
        text name
        text code
        integer semester
        uuid branch_id FK
    }

    EXAM_TYPES {
        uuid id PK
        text name
        text code
    }

    STUDENT_NOTIFICATIONS {
        uuid id PK
        text user_id FK
        text title
        text message
        text type
        text link
        boolean is_read
        timestamp created_at
    }
```

</details>

---

## 🔒 Security, Privacy & Policies

* **Zero Plaintext Credentials:** Authentication runs via Firebase Auth; sessions use `HttpOnly`, `SameSite=Lax`, `Secure` cookies verified server-side by `firebase-admin`.
* **Row Level Security (RLS):** Supabase policies restrict writes to authenticated resource owners and verified moderators/admins.
* **PostgREST Query Sanitization:** Search queries escape special filter tokens before querying Supabase.
* **See [SECURITY.md](SECURITY.md)** for responsible disclosure guidelines.

<details>
<summary><strong>Platform Policies, Academic Integrity & Fair Use Terms</strong></summary>

1. **Academic Integrity:** All PYQs, notes, and CBT banks are strictly for preparation and self-assessment. Uploading or requesting ongoing live exam material is prohibited.
2. **CBT Fair Play:** Reattempting a mock updates the leaderboard entry with the student's latest accuracy and completion time; automated bots/scraping invalidate scores.
3. **Moderation Queue:** Community uploads and contributed MCQs undergo admin approval before public indexing.
4. **Fair Use & Takedowns:** Operates for non-commercial educational study under Fair Dealing (Section 52, Indian Copyright Act, 1957). Copyright holders may file a GitHub Issue for 24–48h takedown.
5. **Data Autonomy:** Students can permanently delete their profile and account records from Profile Settings.

</details>

---

## 💻 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16.3.3](https://nextjs.org/) (App Router, Server Actions, Webpack/Turbopack) |
| **UI & Motion** | [React 19.2](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Framer Motion 13](https://www.framer.com/motion/), `GSAP`, `Lottie`, [Lucide React](https://lucide.dev/) |
| **Design System** | [Figma (`Prevu-All-Pages-Mobile-Redesign`)](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149) |
| **Authentication** | [Firebase Client SDK 12](https://firebase.google.com/) & [Firebase Admin SDK 13](https://firebase.google.com/docs/admin/setup) |
| **Database & Storage** | [Supabase 2.112](https://supabase.com/) (PostgreSQL + Storage), [Turso libSQL](https://turso.tech/) (Analytics DB), [Upstash Redis](https://upstash.com/) (Cache & Rate Limiter) |
| **Edge & Hosting** | [Cloudflare Workers](https://workers.cloudflare.com/) (`@opennextjs/cloudflare`, `Wrangler`), Vercel, Netlify |
| **Utilities** | `JSZip`, `pdf-lib`, `pdf-parse`, `nodemailer`, `@vercel/analytics`, `Playwright` |
| **Tooling** | TypeScript 5, ESLint 9 |

---

## 🛠️ Local Development Setup

### 1. Clone & Install
```bash
git clone https://github.com/heysudhuu/prevu.git
cd prevu
npm install
```

### 2. Configure Environment Variables
Create `.env.local` in the project root:

<details>
<summary><strong>Click to expand <code>.env.local</code> template</strong></summary>

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Firebase Client SDK
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your_project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Admin Access
SUPER_ADMIN_EMAIL=admin@cuchd.in
```

</details>

### 3. Run Supabase SQL Migrations
In your Supabase SQL Editor, run the root `.sql` scripts in order:
1. `COMPLETE_SUPABASE_SCHEMA.sql`
2. `RUN_IN_SUPABASE_CBT_TABLES.sql`
3. `COMMUNITY_REQUESTS_HELP_SCHEMA.sql`
4. `SECURE_SUPABASE_RLS.sql`

### 4. Start & Verify
```bash
npm run dev          # Start local server at http://localhost:3000
npx tsc --noEmit     # Verify TypeScript types
npm run lint         # Run ESLint
npm run build        # Test production build
```

---

## 🚀 Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fheysudhuu%2Fprevu)

### Cloudflare Workers (Primary — `prevutech.in`)
```bash
npm run build:cf     # Build via @opennextjs/cloudflare
npm run preview:cf   # Local Cloudflare Workers preview
npm run deploy:cf    # Deploy to Cloudflare Workers via Wrangler
```

### Vercel / Netlify (Mirror)
1. Push your fork/repo to GitHub.
2. Import the project in **Vercel** or **Netlify**.
3. Configure all `.env.local` environment variables in your hosting dashboard and deploy.

---

## 🌐 Community & Contributing

* 💬 **WhatsApp Community:** [Join Prevu Official WhatsApp Group](https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt)
* 📸 **Instagram:** [@prevuoffical](https://www.instagram.com/prevuoffical)
* 🎨 **Figma Redesign File:** [Prevu All Pages Mobile Redesign](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149)

Contributions, verified MCQ banks, UI improvements, and bug fixes are welcome:

```bash
git checkout -b feat/my-feature
git commit -m "feat: add new feature"
git push origin feat/my-feature
```

---

<div align="center">
  <br />
  <strong>Engineered for the students of Chandigarh University.</strong><br />
  <sub>Licensed under the <a href="LICENSE">MIT License</a> • Independent student initiative; not officially affiliated with Chandigarh University administration.</sub>
</div>
