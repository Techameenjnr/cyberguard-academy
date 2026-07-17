# 🛡️ CyberGuard Academy

A full-stack cybersecurity learning platform for beginners with 80% hands-on labs and project-based learning.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC)

## ✨ Features

- **🔐 Authentication** - JWT-based auth with secure session cookies
- **📚 8 Courses** - From fundamentals to ethical hacking
- **🔬 10+ Hands-On Labs** - Guided labs, challenges, CTF flags
- **🎮 Gamification** - XP, levels, streaks, achievements
- **📝 Notes System** - Full CRUD with optimistic updates
- **🔖 Bookmarks** - Save courses and labs
- **📊 Progress Tracking** - Track completion across courses
- **🌙 Dark Theme** - Cybersecurity-themed UI

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cyberguard-academy.git
cd cyberguard-academy

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL

# Push database schema
npx drizzle-kit push

# Seed with demo data
npx tsx src/db/seed.ts

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=your-secret-key-change-in-production
```

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Add environment variables:
   - `DATABASE_URL` - Your PostgreSQL connection string (use [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Railway](https://railway.app))
   - `JWT_SECRET` - A secure random string
4. Deploy!

### After Deployment

Run the seed script to populate demo data:

```bash
# Connect to your Vercel project
npx vercel link

# Run seed in production
npx vercel env pull .env.local
npx tsx src/db/seed.ts
```

## 🚂 Deploy to Railway

1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app)
3. Create a new project → Deploy from GitHub repo
4. Add a PostgreSQL database service
5. Railway auto-detects `DATABASE_URL`
6. Add `JWT_SECRET` environment variable
7. Deploy!

## 📁 Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Login, register, logout
│   │   ├── courses/      # Course CRUD
│   │   ├── labs/         # Lab CRUD + submissions
│   │   ├── notes/        # Notes CRUD
│   │   └── bookmarks/    # Bookmarks CRUD
│   ├── dashboard/        # Protected dashboard pages
│   ├── (auth)/           # Login/register pages
│   └── page.tsx          # Landing page
├── components/           # React components
├── db/
│   ├── schema.ts         # Drizzle ORM schema
│   ├── seed.ts           # Database seeder
│   └── index.ts          # Database connection
└── lib/
    ├── auth.ts           # JWT auth utilities
    └── utils.ts          # Helper functions
```

## 🔐 Demo Account

After seeding, use these credentials:

- **Email:** `demo@cyberguard.io`
- **Password:** `password123`

## 📊 Database Schema

- `users` - User accounts with XP, level, streak
- `courses` - Learning paths
- `modules` - Course modules
- `lessons` - Theory content
- `labs` - Hands-on exercises
- `user_progress` - Completion tracking
- `lab_submissions` - CTF flag submissions
- `notes` - User notes
- `bookmarks` - Saved items
- `achievements` - Gamification badges
- `user_achievements` - Earned achievements

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** PostgreSQL + Drizzle ORM
- **Auth:** JWT with jose
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript

## 📝 License

MIT License - feel free to use this for learning or your own projects!

---

Built with 💚 for aspiring cybersecurity professionals
