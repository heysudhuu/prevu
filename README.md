<div align="center">

<br />

<img src="public/images/prevu-logo.jpg" alt="PREVU_ Logo" width="280" />

<h3>Open-Source Academic Vault, Timed CBT Simulator &amp; CU Marks Intelligence</h3>

<p>
  <sub>Engineered for Chandigarh University • Department of Computer Science &amp; Engineering</sub>
</p>

<br />

[![Live App](https://img.shields.io/badge/Live-prevutech.in-10b981?style=for-the-badge&logo=cloudflare&logoColor=white)](https://prevutech.in)
[![Vercel Mirror](https://img.shields.io/badge/Mirror-prevu--psi.vercel.app-0d1117?style=for-the-badge&logo=vercel&logoColor=white)](https://prevu-psi.vercel.app)
[![Figma Design](https://img.shields.io/badge/Figma-Design%20System-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149)
[![Release](https://img.shields.io/github/v/release/heysudhuu/prevu?style=for-the-badge&color=238636&label=Release)](https://github.com/heysudhuu/prevu/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-eab308?style=for-the-badge)](LICENSE)

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.3.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%26%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Turso](https://img.shields.io/badge/Turso-libSQL-4FF8D2?style=flat-square&logo=turso&logoColor=black)](https://turso.tech/)
[![Upstash](https://img.shields.io/badge/Upstash-Redis-00E9A3?style=flat-square&logo=upstash&logoColor=black)](https://upstash.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Admin-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-13-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br />

<p align="center">
  <strong>Prevu</strong> is a student-built academic platform delivering verified Previous Year Questions (<code>MST-1</code>, <code>MST-2</code>, <code>EST</code>),<br />
  a partitioned <strong>Study Hub</strong>, <strong>45+ CBT Mock Test Banks</strong>, a <strong>CU SGPA/CGPA Calculator</strong>, and <strong>Vee AI</strong> —<br />
  running at the edge on Cloudflare Workers with a terminal-inspired dark UI.
</p>

<p align="center">
  <a href="#-3d-system-architecture">3D Architecture</a> •
  <a href="#-whats-new--platform-highlights">What's New</a> •
  <a href="#-uiux--figma-showcase">UI/UX Showcase</a> •
  <a href="#-power-workflows">Power Workflows</a> •
  <a href="#-cbt-arena-catalog">CBT Catalog</a> •
  <a href="#-local-development-setup">Setup</a> •
  <a href="#-deployment">Deploy</a>
</p>

</div>

---

## 🧊 3D System Architecture

<div align="center">
  <img src="docs/screenshots/prevu-3d-architecture.jpg" alt="Prevu 3D Isometric System Architecture" width="92%" />
  <br />
  <sub><b>3-Tier Edge &amp; Cloud Stack:</b> Next.js 16 App Router + Cloudflare Workers Edge → Firebase Admin, Vee AI (<code>gpt-4o-mini</code>) &amp; SMTP → Supabase PostgreSQL/Storage, Turso libSQL &amp; Upstash Redis</sub>
</div>

---

## ✨ What's New & Platform Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎯 CBT Arena &amp; Notes (<code>/cbt</code>, <code>/cbt/notes</code>)</h3>
      <ul>
        <li><b>29 Open Elective JSON Banks + <code>UHV-1</code> &amp; <code>UCT294</code>:</b> Served statically from <code>public/cbt-data/*.json</code> for instant edge loading.</li>
        <li><b>40+ Question Bank PDFs:</b> 4×10 grid layout with animated category filter pills, instant search, and direct static PDF preview/download.</li>
        <li><b>40 Auto-Generated 1st-Page Thumbnails:</b> Pre-rendered JPEG covers (<code>public/cbt-thumbs/</code>) plus smart whitespace-trimming browser previews.</li>
        <li><b>Motion &amp; Micro-UX:</b> Sliding <code>layoutId</code> tabs, live exam progress bar, <code>160ms ease-out</code> question transitions, and SVG radial score ring.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🧮 CU Academic Calculator (<code>/calculator</code>)</h3>
      <ul>
        <li><b>All CU Marking Schemes:</b> Internal, external, online CBT, hybrid, and practical weightage calculations.</li>
        <li><b>Marks → Approx SGPA &amp; CGPA:</b> Instant semester GPA estimation (login required only to save subjects).</li>
        <li><b>Printable PDF Reports:</b> Clean, print-ready academic breakdown sheets.</li>
      </ul>
      <h3>📚 Study Hub &amp; Upload Pipeline</h3>
      <ul>
        <li><b>2-Column Mega-Menu &amp; Partitions:</b> Dedicated views for <code>All-in-One</code>, <code>PYQs</code>, <code>Notes</code>, <code>Books</code>, <code>YouTube</code> (16:9 thumbnails), and <code>Drive</code>.</li>
        <li><b>Auto PDF Thumbnails on Upload:</b> Client-side 1st-page JPEG generation in <code>/upload</code>.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🤖 Vee AI &amp; Student Tools</h3>
      <ul>
        <li><b>Vee Academic AI:</b> Site-wide floating tutor for derivations, formula recaps, and PYQ breakdowns.</li>
        <li><b>CU 2026–27 Academic Radar:</b> Live rolling MST/EST exam countdowns and syllabus readiness.</li>
        <li><b>Backlog Rescue (<code>/reappear</code>) &amp; Planner (<code>/study-planner</code>):</b> Targeted crash packs and unit checklists.</li>
        <li><b>Offline PWA Vault (<code>/vault</code>):</b> Service-worker caching for zero-network campus study.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🛡️ Admin Console, Privacy &amp; SEO</h3>
      <ul>
        <li><b>Redesigned Admin Console (<code>/admin</code>):</b> Live Turso analytics, System Health diagnostics, CBT manager, and moderation queues.</li>
        <li><b>Monochrome Auth &amp; Privacy (<code>/privacy</code>):</b> Clean login/signup UI with granular cookie/GTM consent controls.</li>
        <li><b>SEO &amp; Discovery:</b> Dynamic <code>sitemap.xml</code>, <code>robots.txt</code>, <code>llms.txt</code>, and self-referencing canonical URLs on <code>prevutech.in</code>.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🎨 UI/UX & Figma Showcase

> Prevu's responsive interface is designed in **[Figma — Prevu All Pages Mobile Redesign](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149)** with `Inter` + `IBM Plex Mono`, portaled bottom sheets, and a 10-palette live theme engine.

| Terminal Hero & Quick Launch | CBT Arena (`Core CS, UHV-1 & Open Electives`) | Figma Mobile CBT Spec (`390px`) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-hero.jpg" alt="Prevu Terminal Hero" width="100%" /> | <img src="docs/screenshots/cbt-arena.jpg" alt="Prevu CBT Arena" width="100%" /> | <img src="docs/screenshots/figma-cbt-mobile.png" alt="Figma Mobile CBT Screen" width="220" /> |

<div align="center">
  <br />
  <img src="docs/screenshots/resource-vault.jpg" alt="Prevu Resource Vault" width="88%" />
  <br />
  <sub><b>Academic Resource Vault (<code>/browse</code>)</b> — Multi-modal filters, semester taxonomy &amp; batch ZIP export</sub>
</div>

<br />

<details>
<summary><strong>📐 Figma Artboards &amp; Design System Tokens</strong></summary>

| Artboard / Flow | UX Highlight | Direct Frame |
| :--- | :--- | :--- |
| **1. Study Hub (`/browse`)** | Mobile resource cards + filter sheet replacing clipped tables | [Node `1:2`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-2) |
| **2. PDF Reader (`/paper/[id]`)** | Compact toolbar, AMOLED toggle, annotator &amp; floating download pill | [Node `1:121`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-121) |
| **3. CBT Arena Hub (`/cbt`)** | High-contrast subject cards with 1-tap launch &amp; chapter sheet | [Node `1:170`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-170) |
| **4. Subject Leaderboard** | Top-3 podium cards + rank table sorted by accuracy &amp; speed | [Node `2:2`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=2-2) |
| **5. Student Dashboard (`/dashboard`)** | 2×2 stat grid, live MST/EST countdowns &amp; contributions | [Node `2:116`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=2-116) |
| **6. Profile Studio (`/profile`)** | Segmented identity, program setup &amp; CBT transcript audit | [Node `2:197`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=2-197) |
| **7. CBT Chapter Sheet** | Portaled `z-[90]` sheet above navbars with drag handle | [Node `15:2`](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=15-2) |

| Token Role | Value | Usage |
| :--- | :--- | :--- |
| **Canvas** | `#010409` / `#07070c` | Primary viewport backdrop &amp; AMOLED base |
| **Surface / Card** | `#0d1117` / `#161b22` | Sheets, modals, option cards, metric tiles |
| **Border** | `#30363d` / `rgba(56,189,248,0.2)` | Card strokes &amp; focused inputs |
| **Accents** | `#238636` · `#22d3ee` · `#f59e0b` | Verified CTAs (Emerald), Codes (Cyan), Rankings (Amber) |
| **Typography** | `Inter` + `IBM Plex Mono` | Clean UI headings paired with tabular code &amp; scores |

</details>

---

## ⚡ Power Workflows

| Workflow | Shortcut / Route | What It Does |
| :--- | :--- | :--- |
| **Global Command Palette** | `Ctrl + K` / `⌘ + K` | Instant jump across Semesters 1–8, Courses, Tools, and 10 Live Themes |
| **Deep-Link CBT Launcher** | `/cbt?subject=FIN-301` | Opens the subject drawer and pre-loads its setup modal automatically |
| **10-Palette Theme Engine** | Header Theme Pill or `⌘K` | Live swap across *Terminal Git*, *Cosmic Violet*, *Tokyo Night*, *Dracula Pro*, *Catppuccin Mocha*, *Nord Frost*, *Cyberpunk Neon*, and more |
| **Interactive CLI (`cu-terminal`)** | Home → `cu-terminal` | Keyboard-driven command shell to query subjects, papers, and exam stats |
| **PDF Reader &amp; Annotator** | `/paper/[id]` | Canvas reader with `AMOLED` dark invert, zoom, drawing/sticky-note overlay, and AI Blueprint |
| **Semester Batch Export** | `/browse` → Batch Export | Bundles verified semester papers into a single client-side `.zip` via `JSZip` |

---

## 🎯 CBT Arena Catalog

> Practice full randomized mocks or drill individual chapters across **Core CS, `UHV-1`, `UCT294`, AMCAT, and 29 Open Electives** with instant explanations, timed countdowns, passage case-study grouping, and live campus rankings.

<details>
<summary><strong>View Core, Skill &amp; Mandatory CBT Subjects + 29 Open Elective Banks</strong></summary>

| Code | Subject Name | Category | Sem | Verified MCQs | Chapters / Modules |
| :--- | :--- | :--- | :---: | :---: | :---: |
| `ACP-101` | Academic Career and Pathway Planning | Career &amp; Life Skills | 1 | **160** | 5 Topics + Mix |
| `ENT-101` | Entrepreneurship Mindset *(Parts I–III + 17 Passages)* | Career &amp; Life Skills | 1 | **311** | 9 Topics + Mix |
| `UHV-101` | Universal Human Values, Ethics and Life Skills-2 | UHV Mandatory | 1 | **165** | 16 Topics + Mix |
| `UHV-1` | Universal Human Values 1 *(+ 17 Passages)* | UHV Mandatory | 1 | **120** | Topic + Mix |
| `PSY-101` | Foundations of Psychology | Psychology &amp; Well-Being | 1 | **80** | 4 Topics + Mix |
| `GP-102` | Microsoft 365 &amp; Excel | General Proficiency | 1 | **160** | 4 Topics + Mix |
| `SDG-101` | Sustainable Development Goals, Ecology &amp; Environment | Sustainability | 1 | **77** | 3 Topics + Mix |
| `ISK-101` | Interpersonal Skills &amp; Intrapersonal Awareness | Career &amp; Life Skills | 1 | **210** | 5 Topics + Mix |
| `GP-101` | GP – The Science of Well-Being | GP &amp; Well-Being | 2 | **160** | 4 Topics + Mix |
| `COA-201` | Computer Organization &amp; Architecture | Core Technical | 3 | **162** | 6 Topics + Mix |
| `TSK-201` | Team Skills &amp; Professional Communication | Career &amp; Life Skills | 3 | **326** | 6 Modules + Mix |
| `TMP-201` | Time Management, Problem Solving &amp; Critical Thinking | Career &amp; Life Skills | 3 | **357** | 4 Modules + Mix |
| `APT-301` | Quantitative Aptitude (Placements) | Quantitative Aptitude | 5 | **356** | 19 Topics + Mix |
| `LOG-301` | Logical Reasoning &amp; Analytical Puzzles | Logical Reasoning | 5 | **99** | 7 Topics + Mix |
| `GPB-310` | Entrepreneurship Strategy: From Ideation to Exit | Career &amp; Life Skills | 5 | **210** | 6 Modules + Mix |
| `GPB-502` | Introduction to Management (PRDV221) | Career &amp; Life Skills | 5 | **210** | 4 Units + Mix |
| `FIN-301` | **Financial Management Specialization** *(Courses 1–7 + 10 Cases)* | Open Elective | 5 | **130** | 8 Modules + Mix |
| `FSO-307` | Digital Cyber Forensics &amp; Mobile Device Security | Open Elective | 7 | **162** | 4 Modules + Mix |
| `CPE-301` | Cleaner Production &amp; Circular Economy | Open Elective | 7 | **160** | 4 Modules + Mix |

<sub>Plus **29 Open Elective JSON MCQ banks** (`AAO-260`, `AEO-381`, `AEO-382`, `AGO-217`–`AGO-224`, `ANO-441`–`ANO-444`, `ARO-220`–`ARO-221`, `ASO-321`–`ASO-423`, `BBO-307`–`BBO-309`, `BEO-452`, `BLO-104`–`BLO-218`) served from <code>public/cbt-data/*.json</code>, and <code>UCT294</code>.</sub>

</details>

---

## 🏛️ Architecture, Project Structure & Schema

<details>
<summary><strong>View System Pipeline Flowchart (Mermaid)</strong></summary>

```mermaid
flowchart LR
    classDef client fill:#0d1117,stroke:#58a6ff,stroke-width:2px,color:#e6edf3
    classDef auth fill:#161b22,stroke:#f0883e,stroke-width:2px,color:#e6edf3
    classDef server fill:#0d1117,stroke:#3fb950,stroke-width:2px,color:#e6edf3
    classDef data fill:#161b22,stroke:#a371f7,stroke-width:2px,color:#e6edf3
    classDef ai fill:#0d1117,stroke:#39d353,stroke-width:2px,color:#e6edf3

    subgraph L1["1 · Client, Edge Assets & PWA Layer"]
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

    subgraph L3["3 · Next.js 16 + Cloudflare Workers"]
        RSC["React Server Components"]:::server
        SA["Validated Server Actions"]:::server
        LP["GDrive & YouTube Link Parser"]:::server
        CD["Smart Cohort Dispatcher"]:::server
    end

    subgraph L4["4 · Data, Storage, Cache & AI"]
        PG[("Supabase PostgreSQL + Storage")]:::data
        TR[("Turso libSQL (Analytics)")]:::data
        RD[("Upstash Redis (Cache & Ratelimit)")]:::data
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
    SA --> TR
    SA --> RD
    RSC <-->|"Indexed Queries"| PG
```

</details>

<details>
<summary><strong>View Project Directory Structure</strong></summary>

```text
Prevu/
├── docs/screenshots/              # 3D architecture diagram, desktop & Figma UI showcases
├── public/
│   ├── cbt-data/                  # 29 Open Elective JSON MCQ banks (edge-served)
│   ├── cbt-notes/                 # 40+ Question Bank & CBT Note PDFs
│   ├── cbt-thumbs/                # Auto-generated 1st-page JPEG thumbnails
│   ├── images/                    # PREVU_ logo, mascot & PWA icon assets
│   └── llms.txt                   # Machine-readable LLM site index
├── scripts/
│   └── generate-cbt-thumbnails.mjs # Playwright + pdf.js thumbnail generator
├── src/
│   ├── app/                       # Next.js 16 App Router pages & Server Actions
│   │   ├── admin/                 # Redesigned moderation, analytics & System Health console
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

</details>

<details>
<summary><strong>View Database Schema (Mermaid ER Diagram)</strong></summary>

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

* **Zero Plaintext Credentials:** Firebase Auth sessions use `HttpOnly`, `SameSite=Lax`, `Secure` cookies verified server-side by `firebase-admin`.
* **Row Level Security (RLS) & Rate Limiting:** Supabase RLS restricts writes to resource owners/admins, backed by Upstash Redis rate limiting.
* **Consent-First Telemetry:** Analytics (`SiteAnalyticsTracker` + GTM) respect user cookie preferences managed at `/privacy`.
* **See [SECURITY.md](SECURITY.md)** for responsible disclosure guidelines.

<details>
<summary><strong>Academic Integrity &amp; Fair Use Terms</strong></summary>

1. **Academic Integrity:** All PYQs, notes, and CBT banks are strictly for preparation and self-assessment. Uploading or requesting ongoing live exam material is prohibited.
2. **CBT Fair Play:** Reattempting a mock updates the leaderboard entry with the student's latest accuracy and completion time; automated bots/scraping invalidate scores.
3. **Moderation Queue:** Community uploads and contributed MCQs undergo admin approval before public indexing.
4. **Fair Use & Takedowns:** Operates for non-commercial educational study under Fair Dealing (Section 52, Indian Copyright Act, 1957). Copyright holders may file a GitHub Issue for 24–48h takedown.
5. **Data Autonomy:** Students can permanently delete their profile and account records from Profile Settings.

</details>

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

<div align="center">
  <img src="docs/screenshots/community-banner.svg" alt="Prevu Community & Open Source" width="100%" />
  <br /><br />

  [![Website](https://img.shields.io/badge/Website-prevutech.in-0ea5e9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://prevutech.in)
  [![WhatsApp](https://img.shields.io/badge/WhatsApp-Community-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt)
  [![Instagram](https://img.shields.io/badge/Instagram-%40prevuoffical-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/prevuoffical/)
  [![Reddit](https://img.shields.io/badge/Reddit-u%2FPrevu__CU-FF4500?style=for-the-badge&logo=reddit&logoColor=white)](https://www.reddit.com/user/Prevu_CU/)
  [![Figma](https://img.shields.io/badge/Figma-Mobile%20Redesign-F24E1E?style=for-the-badge&logo=figma&logoColor=white)](https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149)
  [![GitHub](https://img.shields.io/badge/GitHub-heysudhuu%2Fprevu-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/heysudhuu/prevu)

</div>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>💬 Student Channels</h4>
      <ul>
        <li><b>Website:</b> <a href="https://prevutech.in">prevutech.in</a></li>
        <li><b>WhatsApp Community:</b> <a href="https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt">Join Official Group</a></li>
        <li><b>Instagram:</b> <a href="https://www.instagram.com/prevuoffical/">@prevuoffical</a></li>
        <li><b>Reddit:</b> <a href="https://www.reddit.com/user/Prevu_CU/">u/Prevu_CU</a></li>
        <li><b>Figma Design System:</b> <a href="https://www.figma.com/design/fsHsJW2OlaBCXJWuwnf4Ji/Prevu-All-Pages-Mobile-Redesign?node-id=1-149">All Pages Mobile Redesign</a></li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h4>🚀 Quick Contribution Flow</h4>

```bash
git checkout -b feat/my-feature
git commit -m "feat: add new feature"
git push origin feat/my-feature
```

<sub>PRs for verified MCQ banks, PYQs, UI/UX polish, and bug fixes are always welcome!</sub>
    </td>
  </tr>
</table>

---

<div align="center">
  <br />
  <strong>Engineered for the students of Chandigarh University.</strong><br />
  <sub>Licensed under the <a href="LICENSE">MIT License</a> • Independent student initiative; not officially affiliated with Chandigarh University administration.</sub>
</div>
