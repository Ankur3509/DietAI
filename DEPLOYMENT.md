# Deploying DietAI to Netlify

This guide will walk you through hosting your DietAI application on Netlify.

## Prerequisites
- A [GitHub](https://github.com/) account.
- A [Netlify](https://www.netlify.com/) account.
- Git installed on your computer.

## Step 1: Prepare Your Project
(Done!) We have already added a `public/_redirects` file to ensure the app works correctly when you refresh pages on the live site.

## Step 2: Push Code to GitHub

1. **Initialize Git**:
   Open a terminal in your project folder (`c:\Users\aaroh\OneDrive\Desktop\DietAI`) and run:
   ```bash
   git init
   ```

2. **Add Files**:
   Stage all your files for the first commit:
   ```bash
   git add .
   ```

3. **Commit**:
   Save your snapshot:
   ```bash
   git commit -m "Initial commit - DietAI MVP"
   ```

4. **Create a Repo on GitHub**:
   - Go to [GitHub.com](https://github.com) -> Click **New Repository**.
   - Name it `diet-ai-mvp` (or similar).
   - Make it **Public** (or Private).
   - Do **NOT** verify "Initialize with README" (we already have local files).
   - Click **Create repository**.

5. **Connect and Push**:
   Copy the commands shown under "…or push an existing repository from the command line". They will look like this:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/diet-ai-mvp.git
   git push -u origin main
   ```

## Step 3: Deploy on Netlify

1. **Log in to Netlify**: Go to [app.netlify.com](https://app.netlify.com).
2. **Add New Site**: Click **"Add new site"** -> **"Import from an existing project"**.
3. **Connect to Git**: Choose **GitHub**. Authorize Netlify if asked.
4. **Pick Repo**: Search for `diet-ai-mvp` and select it.
5. **Configure Build**:
   Netlify should auto-detect React/Vite settings, but double-check these:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. **Deploy**: Click **"Deploy Site"**.

## Step 4: Final Check
- Wait 1-2 minutes. Netlify will give you a URL (e.g., `https://random-name-123.netlify.app`).
- **Open the URL**:
  - Test **Signup**.
  - Test **Dashboard**.
  - Test **Refresh**: Go to the Dashboard and refresh the page. If it stays on the Dashboard and doesn't say "Page Not Found", the `_redirects` file is working!

## Troubleshooting
- **White Screen?** Check the Browser Console (F12) for errors.
- **Routing Error (404)?** Ensure `public/_redirects` exists in your repo.
