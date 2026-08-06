# Aurevix AI — Where AI Meets Business Strategy

![Aurevix AI](https://img.shields.io/badge/Aurevix_AI-Premium_AI_Consulting-6B1F3A?style=for-the-badge&labelColor=3B1020)

> **Premium AI-powered business strategy platform** that helps organizations transform data into intelligent decisions using artificial intelligence, analytics, automation, and decision intelligence.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v3 |
| **Animations** | Framer Motion |
| **Database** | SQLite (dev) / PostgreSQL (prod) via Prisma ORM |
| **Authentication** | NextAuth.js (Credentials + JWT) |
| **API** | Next.js API Routes (REST) |
| **Deployment** | Vercel-ready |

---

## 📋 Features

### Public Website
- ✅ Premium hero with animated AI network canvas
- ✅ Services showcase with glassmorphism cards
- ✅ Solutions overview with bento grid layout
- ✅ Dynamic case studies with detail pages
- ✅ Blog/insights system with categories and search
- ✅ Contact form with database storage
- ✅ Newsletter subscription
- ✅ Testimonials carousel
- ✅ FAQ accordion
- ✅ Dark mode toggle
- ✅ Smooth page animations with Framer Motion
- ✅ Fully responsive design
- ✅ SEO optimized with Open Graph tags

### Admin Dashboard
- ✅ Secure admin authentication
- ✅ Dashboard overview with statistics
- ✅ Blog post CRUD management
- ✅ Case study CRUD management
- ✅ Contact message management
- ✅ Subscriber management

### API Endpoints
- ✅ `POST /api/auth` — Authentication
- ✅ `GET/POST /api/blog` — Blog posts
- ✅ `GET/PUT/DELETE /api/blog/[id]` — Single blog post
- ✅ `GET/POST /api/case-studies` — Case studies
- ✅ `GET/PUT/DELETE /api/case-studies/[id]` — Single case study
- ✅ `GET/POST /api/contact` — Contact submissions
- ✅ `POST /api/subscribe` — Newsletter subscription
- ✅ `GET /api/admin/stats` — Dashboard statistics

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd aurevix-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up the database**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Seed the database**
   ```bash
   npm run db:seed
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

7. **Open** [http://localhost:3000](http://localhost:3000)

### Admin Access

After seeding the database:
- **URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Email**: `admin@aurevix.ai`
- **Password**: `AurevixAdmin2026!`

---

## 📁 Project Structure

```
aurevix-ai/
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Database seeder
├── public/                   # Static assets
├── src/
│   ├── app/
│   │   ├── admin/            # Admin dashboard pages
│   │   │   ├── blog/
│   │   │   ├── case-studies/
│   │   │   ├── contacts/
│   │   │   ├── dashboard/
│   │   │   ├── login/
│   │   │   ├── subscribers/
│   │   │   └── layout.tsx
│   │   ├── api/              # REST API routes
│   │   │   ├── auth/
│   │   │   ├── blog/
│   │   │   ├── case-studies/
│   │   │   ├── contact/
│   │   │   ├── subscribe/
│   │   │   └── admin/
│   │   ├── about/
│   │   ├── case-studies/
│   │   ├── contact/
│   │   ├── insights/
│   │   ├── services/
│   │   ├── solutions/
│   │   ├── globals.css
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Home page
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── hero/             # Hero background
│   │   ├── layout/           # Navbar, Footer
│   │   ├── providers/        # Theme provider
│   │   └── ui/               # Reusable components
│   ├── lib/
│   │   ├── auth.ts           # NextAuth config
│   │   ├── prisma.ts         # Prisma client
│   │   └── utils.ts          # Utilities
│   └── types/
│       └── index.ts          # TypeScript types
├── .env.example
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎨 Brand Design System

| Token | Color | Usage |
|---|---|---|
| Burgundy | `#6B1F3A` | Primary brand color |
| Dark Burgundy | `#3B1020` | Dark backgrounds |
| Cream | `#F8F1E7` | Light backgrounds |
| White | `#FFFFFF` | Cards, sections |
| Gold | `#C9A227` | Accents, highlights |
| Dark Text | `#1A1A1A` | Body text |

**Typography**: Plus Jakarta Sans (headings) + Inter (body)

---

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set environment variables:
   - `DATABASE_URL` — Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` — Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` — Your production URL
4. Deploy!

### PostgreSQL Setup (Production)

Update `.env`:
```env
DATABASE_URL="postgresql://user:password@host:5432/aurevix?schema=public"
```

Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Run migrations:
```bash
npx prisma db push
npm run db:seed
```

---

## 📄 License

© 2026 Aurevix AI. All rights reserved.
