# Deployment Guide - Web App

Quick guide to deploy your Vegetable Voice Code web app to production.

## 🎯 Deployment Options

### Option 1: Netlify (Easiest - Recommended)

**Deploy via Drag & Drop (No CLI needed)**

1. Visit https://app.netlify.com/drop
2. Drag the `webapp` folder onto the page
3. Done! Get a live URL instantly

**Deploy via CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd /Users/panu/dev/shortcodes/webapp
netlify deploy --prod

# Follow prompts
# Site name: vegetable-voice-code (or your choice)
# Publish directory: . (current directory)
```

**Custom Domain (Optional)**
- Go to Netlify dashboard
- Domain settings → Add custom domain
- Update DNS records

**Result**:
- URL: https://vegetable-voice-code.netlify.app
- Automatic HTTPS
- Global CDN
- Automatic deployments on push (if connected to Git)

---

### Option 2: Vercel (Fast & Free)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd /Users/panu/dev/shortcodes/webapp
vercel

# Follow prompts
# Project name: vegetable-voice-code
# Deploy? Yes

# For production:
vercel --prod
```

**Result**:
- URL: https://vegetable-voice-code.vercel.app
- Automatic HTTPS
- Edge network
- Zero configuration

---

### Option 3: GitHub Pages (Free Hosting)

```bash
# 1. Create GitHub repo
git init
git add .
git commit -m "Initial commit"

# 2. Create repo on GitHub
# Go to github.com → New Repository

# 3. Push code
git remote add origin https://github.com/yourusername/vegetable-voice.git
git branch -M main
git push -u origin main

# 4. Enable GitHub Pages
# Go to repo → Settings → Pages
# Source: main branch
# Folder: /webapp
# Save
```

**Result**:
- URL: https://yourusername.github.io/vegetable-voice/
- Free forever
- Automatic updates on push

---

### Option 4: Firebase Hosting (Google Cloud)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize project
cd /Users/panu/dev/shortcodes/webapp
firebase init hosting

# Configure:
# - Create new project or use existing
# - Public directory: . (current)
# - Single-page app: No
# - GitHub deploys: Optional

# Deploy
firebase deploy
```

**Result**:
- URL: https://your-project.web.app
- Google infrastructure
- Free tier available

---

### Option 5: Cloudflare Pages

1. Sign up at https://pages.cloudflare.com/
2. Connect GitHub repo (or upload files)
3. Build settings: None needed (static site)
4. Deploy

**Result**:
- Fast global CDN
- Unlimited bandwidth (free tier)
- Automatic HTTPS

---

## 🔧 Pre-Deployment Checklist

Before deploying, ensure:

- [x] All files present in webapp folder
- [ ] Test locally first (open index.html)
- [ ] Test on mobile device
- [ ] Grant microphone permission works
- [ ] Speech recognition works
- [ ] PWA install works
- [ ] Offline mode works (after first visit)

## 🌐 Post-Deployment Setup

### 1. Test the Live Site

```bash
# Visit your deployed URL
# Test on multiple devices:
# - Android Chrome
# - iOS Safari (limited)
# - Desktop Chrome
```

### 2. Install as PWA

On Android:
1. Open site in Chrome
2. Menu → "Install app"
3. Confirm microphone permission
4. Test offline (turn off WiFi)

### 3. Share with Users

Create a short URL:
- Use bit.ly or tinyurl
- Example: bit.ly/vegcode
- Print QR code for shop counter

### 4. Monitor Usage (Optional)

Add analytics (optional):

```javascript
// Add to app.js after line 1
if (window.gtag) {
    gtag('event', 'vegetable_recognized', {
        vegetable: vegetable.name,
        code: vegetable.shortCode
    });
}
```

## 📱 Mobile-Specific Setup

### Android Installation

1. **Create Install Instructions Card**
   ```
   📲 Install App:
   1. Open bit.ly/vegcode in Chrome
   2. Tap menu (⋮) → "Install app"
   3. Allow microphone
   4. Done!
   ```

2. **Print QR Code**
   - Generate QR code for your URL
   - Print and place at billing counter
   - Customers/staff can scan to install

### iOS Installation (Safari)

```
📲 Install on iPhone:
1. Open URL in Safari
2. Tap Share button
3. "Add to Home Screen"
4. Microphone permission when first used
```

Note: iOS has limited Web Speech API support. Recommend Android for best experience.

## 🔒 HTTPS Requirement

PWA and speech recognition require HTTPS. All recommended hosts provide automatic HTTPS:

✅ Netlify - Automatic
✅ Vercel - Automatic
✅ GitHub Pages - Automatic
✅ Firebase - Automatic
✅ Cloudflare Pages - Automatic

**Development**: localhost is exempt (works without HTTPS)

## 🚀 Custom Domain Setup

### Example with Netlify

1. Buy domain (Namecheap, GoDaddy, Google Domains)
2. Netlify dashboard → Domain settings
3. Add custom domain: `vegcode.shop`
4. Update DNS records:
   ```
   Type: CNAME
   Name: @
   Value: your-site.netlify.app
   ```
5. Wait 24-48 hours for DNS propagation
6. HTTPS certificate auto-generated

## 📊 Performance Optimization

Already optimized, but for even faster loading:

### 1. Compress Images (if you add icons)
```bash
# Use TinyPNG or ImageOptim
# Target: <50KB per icon
```

### 2. Minify Files (optional)
```bash
# CSS
npx csso styles.css -o styles.min.css

# JavaScript
npx terser app.js -o app.min.js
```

### 3. Enable Compression
Most hosts enable gzip/brotli automatically. Check:
```bash
curl -H "Accept-Encoding: gzip" -I https://your-site.com
```

## 🔄 Update Process

### Update the Live Site

```bash
# Make changes locally
vim vegetables.js  # Add new vegetable

# Test locally
open index.html

# Re-deploy
netlify deploy --prod
# or
vercel --prod
# or
git push  # (if using GitHub Pages)
```

**No app store approval needed!** Updates are instant.

## 🎯 Recommended Setup for Small Shops

**Best Choice**: Netlify + Custom Domain

1. Deploy to Netlify (free)
2. Buy domain: `yourstorename.shop` ($10/year)
3. Connect domain in Netlify
4. Share URL: `yourstorename.shop`
5. Print QR code for counter
6. Train staff (5 minutes)

**Total Cost**: ~$10/year (just domain)
**Update Time**: Instant (no app store delays)
**Works On**: Any Android phone with Chrome

## 🆘 Troubleshooting Deployment

### "Site not loading"
- Check URL is correct
- Wait a few minutes (DNS/deployment)
- Clear browser cache

### "HTTPS certificate error"
- Wait 24 hours for SSL setup
- Check domain DNS is correct

### "PWA not installing"
- Ensure site is HTTPS
- Check manifest.json is accessible
- Try different browser (Chrome recommended)

### "Speech not working on deployed site"
- Confirm microphone permission granted
- HTTPS must be enabled
- Test on Chrome/Edge (not Firefox)

## 📝 Quick Deploy Commands

```bash
# Fastest deploy (Netlify)
cd webapp
npx netlify-cli deploy --prod --dir=.

# Alternative (Vercel)
cd webapp
npx vercel --prod

# GitHub Pages (one-time setup)
git init && git add . && git commit -m "Deploy"
git push origin main
# Then enable Pages in GitHub settings
```

## 🎉 Success Checklist

After deployment, verify:

- [ ] Site loads on desktop Chrome
- [ ] Site loads on mobile Chrome
- [ ] Microphone permission works
- [ ] Speech recognition responds <1s
- [ ] All 20 vegetables recognized
- [ ] PWA install option appears
- [ ] Works offline after first visit
- [ ] Vibration feedback works
- [ ] Dark mode activates (if device dark mode on)

---

## Next Steps

1. **Deploy** using Netlify (easiest)
2. **Test** on actual store device
3. **Train** cashiers (5 min demo)
4. **Monitor** for issues
5. **Update** dictionary as needed

**Your web app is production-ready! 🚀**

Deploy now: `npx netlify-cli deploy --prod --dir=webapp`

---

**Need Help?** Check webapp/README.md for troubleshooting.
