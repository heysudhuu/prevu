<div align="center">

<img src="public/images/vee-mascot.png" alt="Vee AI Mascot" width="72" />

# 🎓 PREVU
### Open-Source Academic Vault, CBT Simulator & Peer Intelligence Platform
**Engineered for Chandigarh University • Department of Computer Science & Engineering**

<br />

[![Release](https://img.shields.io/github/v/release/heysudhuu/prevu?style=for-the-badge&color=238636&label=Release)](https://github.com/heysudhuu/prevu/releases)
[![WhatsApp Community](https://img.shields.io/badge/WhatsApp-Join%20Community-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt)
[![Instagram](https://img.shields.io/badge/Instagram-%40prevuoffical-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/prevuoffical)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16.3.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%26%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%26%20Admin-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

<br />

<p align="center">
  <strong>Prevu</strong> is a student-engineered academic ecosystem built to organize, verify, and deliver Previous Year Question Papers (MST-1, MST-2, EST), topper notes, timed CBT mock exams, and AI-assisted academic support — all in a fast, terminal-inspired dark interface.
</p>

<p align="center">
  <a href="#-interface-showcase">Screenshots</a> •
  <a href="#-core-platform-modules">Core Modules</a> •
  <a href="#-system--pipeline-architecture">Architecture</a> •
  <a href="#-project-structure">Project Structure</a> •
  <a href="#-local-development-setup">Setup Guide</a> •
  <a href="#-community--socials">Community</a>
</p>

---

</div>

## 📸 Interface Showcase

| Terminal Hero & Live Vault Stream | CBT Arena (17+ Subjects • 3,371+ MCQs) |
| :---: | :---: |
| <img src="docs/screenshots/home-hero.jpg" alt="Prevu Terminal Hero" width="100%" /> | <img src="docs/screenshots/cbt-arena.jpg" alt="Prevu CBT Arena" width="100%" /> |

<div align="center">
  <strong>Academic Resource Vault & Multi-Modal Filters</strong><br /><br />
  <img src="docs/screenshots/resource-vault.jpg" alt="Prevu Resource Vault" width="85%" />
</div>

---

## 📋 Why Prevu?

Academic resources across large engineering cohorts often suffer from scattered chat links, expired Google Drives, blurry scans, and missing syllabus context during exam week. **Prevu** solves this with:

* **Normalized Academic Taxonomy:** Indexed across Semesters 1–8, Exam Cycles (`MST-1`, `MST-2`, `EST`, `Reappear`), Course Codes, Branches, and Subject IDs.
* **Zero-Clutter Exam Prep:** Streamlined vault cards with instant in-browser PDF preview, `JSZip` batch downloads, and direct WhatsApp/native sharing.
* **Offline-First PWA Vault:** Service worker caching keeps saved study materials accessible even during campus network congestion.

---

## ⚡ Core Platform Modules

### 1. 🎯 Prevu CBT Arena (`/cbt`)
* **17+ Subjects & 3,371+ Official MCQs:** Covers Career & Tech (`ACP-101`, `ENT-101`, `GP-101`, `GP-102`, `GPB-310`, `GPB-502`, `ISK-101`, `TSK-201`, `TMP-201`), Placement Aptitude, Open Electives (`FSO-307`), and Humanities & Ethics (`PSY-101`, `SDG-101`, `UHV-101`).
* **Responsive Card Grid & Chapter Drawer:** Launch a full timed mock test in one click or open the slide-over chapter drawer to practice unit-by-unit with instant explanations.
* **Live Campus Rankings & Challenge Sharing:** Automatically records latest scores on the subject leaderboard and generates formatted WhatsApp challenge links.
* **Smart PDF-to-MCQ Parser:** Converts raw question banks and notes into structured MCQs.

### 2. 🤖 Vee Academic AI (`GlobalAcademicChatbot`)
* **Floating AI Tutor:** Accessible from any page via the animated **Vee Mascot** (`VeeMascotIcon`) pill.
* **Exam-Focused Assistance:** Quick-prompt chips for derivations, formula summaries, and syllabus-aligned explanations.

### 3. 🗄️ Academic Resource Vault & Multi-Modal Uploads (`/browse`, `/upload`)
* **3 Contribution Modalities:** Upload direct PDFs, share entire **Google Drive** semester folders, or curate **YouTube** lecture playlists with automatic metadata and thumbnail previews.
* **Multi-Dimensional Filtering:** Filter by Academic Year (1st–4th Year), Semester (1–8), Exam Type, Branch, or Course Code.
* **In-Browser PDF Canvas & Batch Export:** Preview papers with zoom/dark-mode controls or download semester packs as a `.zip` via `JSZip`.

### 4. 🧭 Sleek Capsule Navigation & Live Exam Radar
* **Live Academic Radar Ribbon:** Displays active semester status and countdowns to upcoming `MST` / `EST` exams.
* **Framer Motion Capsule Dock:** Instant switching across `Study Hub`, `CBT`, `Reappear`, `Community`, global omni-search (`⌘K`), and `10-Palette Theme Engine`.

### 5. 🛡️ Dedicated Academic Tools
* **Backlog Rescue Hub (`/reappear`):** Remedial PYQs, 80/20 crash notes, and high-frequency question banks.
* **Study Planner (`/study-planner`):** Personalized exam countdown and unit-tracking workspace.
* **Interactive Terminal & Commit Snake Game:** Playable arcade snake directly on the homepage contribution heatmap.
* **Smart Cohort Notifications:** Paper requests and community help alerts ping batchmates in the matching semester.

---

## 🏛️ System & Pipeline Architecture

Prevu runs on a modern **Next.js 16 App Router** pipeline combining **Firebase Auth**, **Supabase PostgreSQL + Storage**, **Offline PWA Caching**, and **Vee Academic AI**.

```mermaid
flowchart LR
    classDef client fill:#0d1117,stroke:#58a6ff,stroke-width:2px,color:#e6edf3
    classDef auth fill:#161b22,stroke:#f0883e,stroke-width:2px,color:#e6edf3
    classDef server fill:#0d1117,stroke:#3fb950,stroke-width:2px,color:#e6edf3
    classDef data fill:#161b22,stroke:#a371f7,stroke-width:2px,color:#e6edf3
    classDef ai fill:#0d1117,stroke:#39d353,stroke-width:2px,color:#e6edf3

    subgraph L1["1 · Client & PWA Layer"]
        UI["React 19 UI + Capsule Dock"]:::client
        CBT["CBT Arena Engine (17+ Subjects)"]:::client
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
├── public/images/                 # Mascot & static assets (vee-mascot.png, PWA icons)
├── docs/screenshots/              # README showcase screenshots
├── src/
│   ├── app/                       # Next.js 16 App Router pages & Server Actions
│   │   ├── browse/                # Resource Vault & filters
│   │   ├── cbt/                   # CBT Arena & mock exam routes
│   │   ├── paper/[id]/            # Paper detail view & PDF preview
│   │   ├── reappear/              # Backlog Rescue Hub
│   │   ├── study-material/        # Curated notes vault
│   │   ├── study-planner/         # Exam prep planner
│   │   ├── admin/                 # Moderation & paper management console
│   │   └── upload/                # Multi-modal resource upload flow
│   ├── components/
│   │   ├── ai/                    # Vee Academic AI chatbot
│   │   ├── cbt/                   # CBT Hub, Exam Runner, Share Modal
│   │   ├── landing/               # Terminal hero, PYQ vault, Hall of Fame, Themes
│   │   └── mascot/                # Animated VeeMascotIcon & RoamingRobot
│   └── lib/
│       └── cbt/                   # CBT registry & subject MCQ banks
├── COMPLETE_SUPABASE_SCHEMA.sql   # Core relational schema
├── RUN_IN_SUPABASE_CBT_TABLES.sql # CBT leaderboard & overrides tables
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

* **Zero Plaintext Credentials:** Authentication runs via Firebase Auth; sessions use `HttpOnly`, `SameSite=Lax`, `Secure` cookies verified by `firebase-admin`.
* **Row Level Security (RLS):** Supabase policies restrict mutations to authenticated owners and verified moderators/admins.
* **PostgREST Query Sanitization:** Search expressions sanitize special filter characters before querying Supabase.
* **See [SECURITY.md](SECURITY.md)** for vulnerability reporting.

<details>
<summary><strong>Platform Policies, Academic Integrity & DMCA Terms</strong></summary>

1. **Academic Integrity:** All PYQs, notes, and CBT practice banks are strictly for preparation, revision, and self-assessment. Uploading or requesting live/ongoing exam papers is prohibited.
2. **CBT Fair Play:** Reattempting a mock test updates the student's leaderboard entry with their latest score and completion time. Automated scraping or botting invalidates scores.
3. **Moderation Queue:** User-contributed papers, Drive bundles, and links go through admin verification before public indexing.
4. **Fair Use & Takedowns:** Prevu operates for non-commercial educational study under Fair Dealing (Section 52, Indian Copyright Act, 1957). Copyright holders may open a GitHub Issue for takedown within 24–48 hours.
5. **Privacy & Data Autonomy:** Prevu does not sell student data. Users can permanently delete their account and profile records from Profile Settings.
6. **Disclaimer:** Built independently by students; not officially affiliated with Chandigarh University administration.

</details>

---

## 💻 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 16.3.3](https://nextjs.org/) (App Router, Server Actions, Turbopack/Webpack) |
| **UI & Motion** | [React 19.2](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Framer Motion 13](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/) |
| **Authentication** | [Firebase Client SDK 12](https://firebase.google.com/) & [Firebase Admin SDK 13](https://firebase.google.com/docs/admin/setup) |
| **Database & Storage** | [Supabase 2.112](https://supabase.com/) & `@supabase/ssr` |
| **Utilities** | `JSZip` (batch downloads), `pdf-parse`, `@vercel/analytics` |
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
Create a `.env.local` file in the project root:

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
In your Supabase SQL Editor, execute the root `.sql` scripts in order:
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

1. Push your fork/repo to GitHub.
2. Import the project in **Vercel** or **Netlify**.
3. Add all `.env.local` environment variables in your hosting dashboard and deploy.

---

## 🌐 Community & Socials

Stay connected with fellow Chandigarh University students, request missing papers, and get exam updates:

* 💬 **WhatsApp Community:** [Join Prevu Official WhatsApp Group](https://chat.whatsapp.com/I8GLpajPi397aWEhz61Vnt)
* 📸 **Instagram:** [@prevuoffical](https://www.instagram.com/prevuoffical)

---

## 👥 Contributing

Contributions, MCQ banks, UI improvements, and bug fixes are always welcome!

1. **Fork** the repository
2. Create a feature branch (`git checkout -b feat/my-feature`)
3. Commit your changes (`git commit -m "feat: add new feature"`)
4. Push to your branch (`git push origin feat/my-feature`)
5. Open a **Pull Request**

---

<div align="center">
  <br />
  <strong>Developed with ❤️ for the students of Chandigarh University.</strong><br />
  <sub>Licensed under the <a href="LICENSE">MIT License</a> • Not officially affiliated with Chandigarh University administration.</sub>
</div>
