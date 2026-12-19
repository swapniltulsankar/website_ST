# Swapnil Tulsankar – Portfolio

A personal portfolio website for Swapnil Tulsankar, senior HR leader (Head – Human Resources, Metro Brands Ltd.).

It is a static site: plain HTML, CSS and JavaScript, with no build step and no dependencies.

## Features

- Full-height hero with portrait, animated role typing and floating stat cards
- Dark and day view toggle (remembers your choice and follows the system setting by default)
- Scroll reveal animations, count-up numbers, scroll progress bar
- Custom cursor, magnetic buttons, ripple clicks and 3D photo tilt on desktop
- Interactive career timeline (tabs), filterable transformation case studies with pop-up details
- A step-through change management playbook (Pidilite 22 → 9 grade restructuring)
- HRMS journey timeline, research and frameworks accordion, recognition and education
- Responsive for mobile, keyboard accessible, and respects "reduce motion" settings

## Structure

```
index.html            Page content
assets/css/styles.css Styles and themes
assets/js/main.js     Interactions and case-study content
assets/img/           Photos
```

To edit case-study text, change the `PROJECTS` list near the top of `assets/js/main.js`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → pick the branch and `/ (root)`.
