# Jamori Google Reply MVP

A clean static MVP for Jamori.

## Goal

This version focuses only on:

- Branding landing page
- Google review reply generator concept
- Copy/paste workflow
- German and English replies
- Clean file structure for GitHub Pages

No dashboard yet.  
No backend yet.  
No real AI API yet.

## File Structure

```text
jamori-google-reply-mvp/
├── index.html
├── css/
│   ├── base.css
│   ├── layout.css
│   └── components.css
├── js/
│   ├── app.js
│   └── reply-generator.js
├── sections/
│   ├── hero.html
│   ├── reply-tool.html
│   ├── trust.html
│   └── footer.html
├── assets/
└── docs/
```

## How it works

The site loads section files from the `sections/` folder into `index.html`.

The reply generator currently uses local JavaScript templates, not a paid AI API.

Later, this can be replaced with a real backend and AI provider.

## GitHub Pages

1. Upload all files to a GitHub repo.
2. Go to Settings → Pages.
3. Source: Deploy from branch.
4. Branch: main.
5. Folder: root.
6. Save.
