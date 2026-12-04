# EasyIPTV Website - Simple Guide

Welcome to your new website! This guide will help you understand how your site works and how to manage it, even if you aren't a computer expert.

## What is this?
This is the official website for **EasyIPTV**. It is designed to show your customers why they should choose your service, how much it costs, and most importantly, how to set it up on their devices.

---

## Website Sections

### 1. Home Page
*   **Hero Section**: The big welcome area with your main offer.
*   **Pricing**: Where customers choose their subscription (Single vs Multiple connections).
*   **Reviews**: What your customers are saying about you.
*   **FAQ**: Answers to common questions.

### 2. Installation Guides
This is the most important part! It contains step-by-step instructions for:
*   **Fire TV Stick** (with video tutorial)
*   **Android TV & Phones**
*   **Smart TVs** (Samsung/LG)
*   **Apple Devices** (iPhone/iPad/Apple TV)
*   **Windows & Mac Computers**
*   **MAG Box** (Notice about incompatibility)

### 3. Contact Support
A simple page where customers can send you messages if they need help.

---

## How to Manage Your Site

### Updating Prices or Features
If you want to change a price or add a new feature to a plan:
1.  Go to the folder: `lib/`
2.  Open the file: `pricing.ts`
3.  Change the numbers in the `PRICES` table (one table per currency: CAD, USD, EUR).

### Updating Installation Guides
To change instructions for a specific device:
1.  Go to the folder: `components/installation/`
2.  Open the file for the device you want to change (e.g., `installation-firestick.tsx`).
3.  Edit the text steps as needed.

---

## How to Deploy (Make it Live)
Your site is set up to work with **Vercel**. 

1.  **Save your changes**: Whenever you change a file, save it.
2.  **Push to GitHub**: Use your Git tool to "Commit" and "Push" your changes.
3.  **Automatic Update**: Vercel will see your changes on GitHub and update your website automatically in about 1-2 minutes.

---

## For Developers
The site is built with **Astro** (React components as interactive islands, Tailwind CSS) and deployed on Vercel.

*   `npm install` then `npm run dev` — run the site locally.
*   `npm run build` — production build (output in `.vercel/output`).
*   `npm run check` / `npm run lint` — type check and lint.
*   Pages live in `src/pages/`, the shared layout in `src/layouts/base-layout.astro`, blog and news articles in `content/`.
*   The contact form (`/api/contact`) needs these environment variables on Vercel: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_FROM`, `CONTACT_TO`.
*   Node.js 22.23.4 or newer.

---

## Pro Tips
*   **Images**: Most images used are pulled from a central "CDN" (online storage). If you need to change a screenshot, just update the link in the code.
*   **Icons**: We use "Lucide Icons" for all the little pictures (like the TV or Phone icon). They are easy to swap if you want a different look.

**Need help?** Just ask your developer (me!) or check the code files directly. They are organized to be easy to read!
