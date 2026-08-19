# 🚀 How to Go Live — Step-by-Step Guide

## Option A: Vercel (Recommended — Easiest & Free)

### Step 1 — Push to GitHub

1. Go to **https://github.com/new** → create a new repo called `portfolio`
2. Open terminal in your `Portfolio` folder:
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/mn2399051-nayak/portfolio.git
git push -u origin main
```

### Step 2 — Deploy on Vercel

1. Go to **https://vercel.com**
2. Sign up / Log in with your GitHub account
3. Click **"New Project"** → Import your `portfolio` repo
4. Settings (auto-detected):
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy** ✅

Your live URL: `https://portfolio-mn2399051-nayak.vercel.app`

---

## Option B: Netlify Drag & Drop (No Git needed)

1. Run in terminal:
```bash
npm run build
```
2. Go to **https://netlify.com/drop**
3. Drag & drop the **`dist/`** folder onto the page
4. Instantly get a live URL like `https://amazing-name-123.netlify.app` ✅

---

## Option C: GitHub Pages

1. In `package.json` add:
```json
"homepage": "https://mn2399051-nayak.github.io/portfolio",
```
2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```
3. Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```
4. Run:
```bash
npm run deploy
```

---

## 📌 After Going Live

Update your LinkedIn profile:
- **Website field** → paste your live portfolio URL
- **Featured section** → add the link with a screenshot

Update your GitHub profile README:
- Add the live link to your bio

