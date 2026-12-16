# RAAJ | NOVA – SU College BCA Student Portal

A responsive, SaaS-grade student portal built for the **BCA Department, SU College** using **React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, React Router DOM**, and **Supabase** integration architecture.

---

## Key Features

- **Cinematic Dark Theme**: Lightweight CSS-only black-and-white drifting cloud backdrop with purple & electric-blue neon glassmorphism and `prefers-reduced-motion` accessibility support.
- **Authentication & Role-Based Access**: Login (Email or Enrollment ID), Registration, Forgot Password, Remember Me, Logout confirmation, and Demo Mode with **Student**, **Teacher**, and **Admin** roles.
- **Student Dashboard**: NOVA & RAAJ branding, SU College hero banner, attendance summary, latest notices, recent study notes, quick access, and live notifications.
- **Academic Center**: Dedicated routed views for **BCA 1st Year**, **2nd Year**, and **3rd Year**, **Syllabus**, **Subject-wise Notes & Download Center**, **Attendance Analytics**, **Interactive Timetable**, and **PDF Preview**.
- **Student Community**: Notes Sharing with file validation (PDF, DOC, DOCX, PPT, PPTX up to 20 MB), Notice Board, Student Directory, and Student Portfolio / Projects Showcase.
- **College Information & Team Profiles**: Centralized configuration (`src/data/teamConfig.ts`) for **Principal**, **Class Teacher**, and **Developer** profiles with dedicated routes (`/college/principal`, `/college/teacher`, `/college/developer`), Back & Home navigation.
- **Admin & Faculty Console (`/admin`)**: Manage accounts, publish/delete notices, approve/delete shared files, update attendance, moderate portfolios, and edit team profiles. Students are blocked from admin actions.

---

## Demo Credentials

> **Note:** Demo Mode runs with local browser persistence (`localStorage` / `sessionStorage`). All academic and profile data is clearly labeled fictional sample data.

| Role | Email / Enrollment ID | Password |
| :--- | :--- | :--- |
| **Student** | `SUC-BCA-2024-1256` (or `rahul.bca@sucollege.demo`) | `student123` |
| **Teacher** | `amit.teacher@sucollege.demo` | `teacher123` |
| **Admin** | `admin@sucollege.demo` | `admin123` |

---

## Installation & Local Development

1. **Install Node.js 18+ LTS** (if not already installed).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure environment variables** (optional for Demo Mode):
   ```bash
   cp .env.example .env
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```

---

## Supabase Setup Instructions

1. Create a new project at [supabase.com](https://supabase.com).
2. Run the SQL schema in `supabase/schema.sql` inside the Supabase **SQL Editor**.
3. Create a Storage bucket named `study-materials` for PDF/DOC/PPT uploads.
4. Copy your Project URL and **public anon key** into `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   VITE_DEMO_MODE=false
   ```
   > **Security:** Never expose `service_role` keys in frontend code or `.env` files prefixed with `VITE_`.

---

## Production Build

```bash
npm run build
npm run preview
```

The optimized production bundle is generated in `dist/`.
