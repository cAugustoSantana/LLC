# 30DDM LLC Marketing Site

A one-page marketing and updates website for 30DDM LLC, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js** (latest, App Router)
- **TypeScript**
- **Tailwind CSS**
- **Static content only** (no CMS, no database)

## Project Structure

```
30ddm-marketing/
├── app/
│   ├── layout.tsx          # Root layout with metadata and font stack
│   ├── page.tsx             # Homepage with all sections
│   └── globals.css          # Tailwind imports and global styles
├── components/
│   ├── Hero.tsx             # Hero section with title, subtitle, description, CTA
│   ├── About.tsx            # About section
│   ├── Services.tsx         # Services section with 3 cards
│   ├── BlogSection.tsx      # Blog/Updates section
│   ├── Contact.tsx          # Contact section
│   └── Footer.tsx           # Footer with copyright and links
├── lib/
│   └── posts.ts             # Post type definition and data
└── public/                  # Static assets
```

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

Build the project for production:

```bash
npm run build
```

This will create an optimized production build in the `.next` directory.

### Start Production Server

```bash
npm start
```

## Deployment

This project is optimized for deployment on Vercel. The easiest way to deploy is:

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository on [Vercel](https://vercel.com/new)
3. Vercel will automatically detect Next.js and configure the build settings

Alternatively, you can use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Features

- Clean, professional one-page design
- Responsive layout (mobile-first)
- Static content management via `lib/posts.ts`
- SEO optimized with proper metadata
- System font stack (no external font dependencies)
- Ready for use as company profile, bank website link, or activity log

## License

Private - 30DDM LLC
