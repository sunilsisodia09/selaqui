# DDPS Pithuwala School Website

A responsive school website starter built with Next.js 15, React 19, TypeScript and custom CSS.

## Run locally (Windows PowerShell)

```powershell
cd ddps-pithuwala
npm install
npm run dev
```
Open http://localhost:3000

## Production build

```powershell
npm run build
npm run start
```

## Before publishing
- Verify the school address, phone, email, affiliation details and all copy.
- Replace sample gallery / campus photos with school-owned photographs.
- Update admission dates, fee information and notices.
- Connect the enquiry form to an email/API/CRM. It currently validates in the browser and displays a demo confirmation only.
- Add official documents under `public/documents/`.

## Project structure
- `app/` routes, layout and global styling
- `components/` reusable header, footer and content components
- `public/images/` image placeholders and local school photography
- `public/documents/` official PDFs and notices

The reference URL was supplied by the user. Automated retrieval of that website was unavailable in this environment, so this is an original school-site implementation using a clean, premium school identity and editable sample content, not a pixel-perfect copy.
