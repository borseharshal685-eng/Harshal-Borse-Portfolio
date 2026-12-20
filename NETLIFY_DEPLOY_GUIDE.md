# Netlify Deployment Guide — Harshal Borse Portfolio

This project has been converted into a **pure HTML5, CSS3, and JavaScript** static website. It requires **zero build commands**, **no Node.js on Netlify**, and works immediately.

---

## Method 1: Netlify Drag & Drop (Easiest — 30 Seconds, No CLI or Git Needed)

1. Open your browser and log into [Netlify](https://app.netlify.com/).
2. Navigate to **Sites** (or go to [https://app.netlify.com/drop](https://app.netlify.com/drop)).
3. Open your file explorer on your computer to:
   ```
   D:\portfolio\public
   ```
   *(Or drag the entire `d:\portfolio\public` folder).*
4. Drag and drop the **`public`** folder into the Netlify Drop box.
5. **Done!** Netlify will deploy your website instantly and give you a live URL (e.g. `https://harshal-borse-portfolio.netlify.app`).

---

## Method 2: Deploying via GitHub to Netlify (Continuous Deployment)

If your portfolio is hosted on a GitHub repository:

1. Go to [Netlify Dashboard](https://app.netlify.com/) and click **"Add new site" > "Import an existing project"**.
2. Connect your **GitHub** account and choose your `portfolio` repository.
3. In **Build Settings**:
   - **Base directory**: *(Leave blank)*
   - **Build command**: *(Leave blank)*
   - **Publish directory**: `public`
4. Click **Deploy Site**.
5. Netlify will use the included `netlify.toml` file to automatically serve `public/index.html`, load the CSS/JS assets, and handle PDF downloads cleanly.

---

## Method 3: Netlify CLI (Terminal)

If you have Node/npm installed on your machine, you can deploy in one command:

```powershell
# Open terminal in D:\portfolio
cd D:\portfolio

# Deploy to Netlify
npx netlify-cli deploy --prod --dir=public
```

Follow the quick prompts in your terminal to link or create a new site.

---

## What Files Are in the `public` Folder?

```
d:\portfolio\public\
├── index.html                   # Complete portfolio markup with all 11 sections
├── Harshal_Borse_Resume.pdf     # Authenticated 825 KB resume PDF
├── _redirects                   # Netlify SPA fallback routing
├── css/
│   └── style.css                # Glassmorphism, scrollbars, and glow animations
└── js/
    └── script.js                # Vanilla JS: dynamic filters, interactive dashboard, modal, contact form
```

