# OryLabs Website

A responsive website for Ory Path Labs that presents diagnostic tests, wellness packages,
laboratory information and contact options.

## Overview

The application provides a simple public-facing experience for patients and visitors:

- Explore the OryLabs home page, membership benefits and frequently asked questions
- Browse individual diagnostic tests
- Search tests by name
- Filter tests by category
- View wellness packages and their included investigations
- Find the laboratory address and directions
- Contact the laboratory by WhatsApp, phone or email

## Technology Stack

- **React 19** - Component-based user interface
- **TypeScript** - Typed application code
- **Vite** - Development server and production build tooling
- **React Router** - Client-side page navigation
- **Tailwind CSS** - Utility CSS integration
- **Framer Motion** - Smooth UI animations
- **Lucide React** - Interface and contact icons
- **ESLint** - Source code linting

The app is fully client-side and does not currently require a database or API server.

## Updating Locations and Visual Assets

The supplied map pins used by the home-page directory are maintained in
[`src/data/locations.ts`](./src/data/locations.ts). For each location, keep the
original directions URL and update its name, coordinates, map query, address
and phone only when those details have been verified. Set `verification` to
`confirmed` only after confirming the location belongs to Ory Path Labs.
Operating hours and contact numbers are intentionally omitted when they are
not verified. Do not display a branch total until the locations have been
independently checked for duplicates.

Existing visual assets are kept in `src/assets/`. The home introduction uses
`our-purpose-optimized.jpg`; the membership slide uses
`membership-hero-optimized.jpg`. Replace these
with appropriately licensed, compressed assets, preserve accurate alternative
text, and do not present illustrative artwork as an actual laboratory or staff
photograph. The former hero video is no longer requested by the application.

## Pages

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Lab introduction, benefits, wellness previews, FAQs and location directory |
| `/tests-packages` | Tests & Packages | Searchable tests and wellness package details |
| `/contact` | Contact Us | Address, map, WhatsApp, calling and email details |

Unknown routes redirect to the home page.

## Prerequisites

- Node.js `20.19+` or `22.12+`
- npm

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/prakhar315/Orylabs.git
   cd Orylabs
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown by Vite, usually:

   ```text
   http://localhost:5173
   ```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Contact Configuration

Contact details used by the website are maintained in the relevant source components:

- WhatsApp: `9120369064`
- Calling: `9120369064`, `7233064378`
- Email: `orypathlabspvtltd@gmail.com`
- Address: Bhawani Complex Shop No.17, Near BJP Office, Civil Line Road, Akbarpur,
  Ambedkar Nagar

WhatsApp opens a pre-filled diagnostic-services message and requires the user to press Send.
Phone links use the `tel:` protocol and open the device's calling application on mobile.

## Project Structure

```text
orylabs/
├── public/             # Public static files and icons
├── src/
│   ├── assets/         # Images and media
│   ├── components/     # Shared header and footer components
│   ├── pages/          # Home, tests/packages and contact pages
│   ├── App.tsx         # Route configuration
│   ├── App.css         # Global app styles
│   ├── index.css       # Base and shared styles
│   └── main.tsx        # React entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Building for Production

Create an optimized build with:

```bash
npm run build
```

The generated files are placed in `dist/`. When deploying to a static host, configure
an SPA fallback so all application routes resolve to `index.html`.
