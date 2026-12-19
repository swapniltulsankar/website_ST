# Swapnil Tulsankar – Portfolio

A personal portfolio website for Swapnil Tulsankar, senior HR leader (Head – Human Resources, Metro Brands Ltd.).

It is a static site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Features

- Full-height hero with portrait, animated role typing and floating stat cards
- "The Cover Story" editorial theme (magazine masthead, cover lines, paper and ink with a deep red accent)
- Day and night view toggle with an animated circular transition (remembers your choice, follows the system setting by default)
- Scroll reveal animations, count-up numbers, scroll progress bar
- Animated entrances, hover lifts and click ripples (no cursor-following effects)
- Interactive career timeline (tabs), filterable transformation case studies with pop-up details
- A step-through change management playbook (Pidilite 22 → 9 grade restructuring)
- Research & articles section (filled from a simple list), HRMS journey, frameworks, recognition and education
- Connect section for counsel, advisory, panels, speaking and mentoring, with a form that opens a pre-written email
- Responsive for mobile, keyboard accessible, and respects "reduce motion" settings

## Structure

```
index.html            Page content
assets/css/styles.css Styles and themes
assets/js/main.js     Interactions and case-study content
assets/img/           Photos
```

To edit case-study text, change the `PROJECTS` list near the top of `assets/js/main.js`.

To add an article summary or link, fill in `summary`, `venue`, `year` and `url` on its entry in the `ARTICLES` list in the same file. The comment above it shows the fields and an example. While the list is empty, the section shows a "coming soon" note.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → `main` and `/ (root)`.

## Deploy on Vercel

1. Sign in at https://vercel.com with your GitHub account.
2. Click **Add New… → Project**, then **Import** the `website_st` repository. If it isn't listed, click "Adjust GitHub App Permissions" and give Vercel access to it.
3. On the configure screen, set **Framework Preset** to **Other**. Leave Build Command and Output Directory empty, and keep Root Directory as `./`.
4. Click **Deploy**. After about a minute you get a link like `website-st.vercel.app`.
5. Optional custom domain: Project → **Settings → Domains** → add your domain and follow the DNS records Vercel shows.

Every push to `main` redeploys the site automatically. `vercel.json` turns on clean URLs, makes browsers always check for new CSS/JS, and caches images and video for a day. After changing CSS or JS, bump the `?v=` number on their links in `index.html` so returning visitors get the new files straight away.
