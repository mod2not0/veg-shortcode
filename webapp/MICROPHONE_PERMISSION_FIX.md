# Microphone Permission - Troubleshooting Guide

## Issue: "Allow microphone" prompt appears every time

This is a common issue with Web Speech API. Here's why it happens and how to fix it.

## Why This Happens

The Web Speech API behavior varies by browser:

**Chrome/Edge (Desktop)**
- ✅ Remembers permission after first grant
- Works smoothly

**Chrome (Android)**
- ⚠️ May prompt every time in some versions
- Depends on Chrome version and Android version
- Related to site security context (HTTP vs HTTPS)

**Safari (iOS/Mac)**
- ❌ Limited Web Speech API support
- May not work reliably

## ✅ Solutions (in order of preference)

### Solution 1: Use HTTPS (Recommended)

The Web Speech API works best over HTTPS. Deploy your app:

```bash
# Deploy to Netlify (automatic HTTPS)
cd webapp
npx netlify-cli deploy --prod --dir=.
```

Then access via the HTTPS URL provided. Permission will be remembered!

**Why it works**: Browsers trust HTTPS sites more and cache permissions.

---

### Solution 2: Updated Code (Already Applied!)

I've updated the code to:
1. Request microphone permission upfront using `getUserMedia()`
2. Prevent multiple simultaneous starts
3. Handle permission errors gracefully

**Changes made:**
- Added `requestMicrophonePermission()` method
- Called during app initialization
- Prevents repeated prompts

**Test it**: Reload the page and grant permission once. Should work for subsequent uses.

---

### Solution 3: Install as PWA

Installing the app as a PWA helps with permissions:

**On Android:**
1. Open app in Chrome
2. Menu (⋮) → "Install app"
3. Grant microphone permission
4. Permission persists across sessions

**Why it works**: Installed PWAs get persistent permissions.

---

### Solution 4: Browser Settings (Manual)

Manually grant permanent permission:

**Chrome Desktop:**
1. Click lock icon (🔒) in address bar
2. Site settings → Microphone
3. Change to "Allow"

**Chrome Android:**
1. Open app
2. Tap lock/info icon in address bar
3. Permissions → Microphone → Allow

**Edge:**
1. Click lock icon in address bar
2. Permissions → Microphone → Allow

---

### Solution 5: Use Chrome Flags (Android)

Enable persistent permissions:

1. Open `chrome://flags` in Chrome
2. Search: "Persistent permissions"
3. Enable
4. Restart Chrome

---

### Solution 6: Alternative - Android App

If web permissions are too frustrating, use the Android app instead:

```bash
# Build Android app (see FINAL_SETUP_GUIDE.md)
cd /Users/panu/dev/shortcodes
# Follow Android build instructions
```

**Pros of Android app:**
- ✅ Permission granted once, remembered forever
- ✅ Truly offline (no internet needed)
- ✅ No browser dependency

**Cons:**
- ❌ 55MB vs 100KB
- ❌ Harder to deploy
- ❌ Android only

---

## 🧪 Testing the Fix

After applying solutions above:

1. **Clear browser data** (Settings → Privacy → Clear browsing data)
2. **Reload app**
3. **Grant permission** when first prompted
4. **Close and reopen tab**
5. **Test again** - should NOT prompt

If still prompting:
- Try deploying to HTTPS
- Try installing as PWA
- Check browser console for errors

---

## 🔍 Debug: Check Permission Status

Add this to browser console to check permission state:

```javascript
// Check microphone permission
navigator.permissions.query({ name: 'microphone' }).then(result => {
    console.log('Microphone permission:', result.state);
    // Should be: "granted", "prompt", or "denied"
});
```

**Expected**: "granted" after first use
**If "prompt"**: Permission not persisting (use HTTPS)
**If "denied"**: Manually enable in browser settings

---

## 📱 Platform-Specific Notes

### Android Chrome (Best Support)
- ✅ Works well over HTTPS
- ✅ PWA installation recommended
- ⚠️ HTTP may prompt repeatedly

### iOS Safari (Limited)
- ⚠️ Web Speech API has restrictions
- ⚠️ May not work reliably
- 💡 Consider Android-only deployment

### Desktop Chrome/Edge
- ✅ Excellent support
- ✅ Permissions persist
- ✅ Works on HTTP and HTTPS

---

## 🎯 Recommended Setup

**For Production (Shop Environment):**

1. **Deploy to HTTPS** (Netlify/Vercel/Firebase)
   ```bash
   npx netlify-cli deploy --prod --dir=webapp
   ```

2. **Share HTTPS URL** with shop staff

3. **Install as PWA** on each device
   - Chrome → Menu → Install app

4. **Grant permission once**
   - Will persist after PWA install

5. **Test offline mode**
   - Turn off WiFi
   - Should still work!

**Total setup time**: 5 minutes per device
**Permission prompts**: Once per device (persistent after)

---

## 🆘 Still Having Issues?

### Check Browser Version
```javascript
console.log(navigator.userAgent);
```

**Minimum versions:**
- Chrome: 33+
- Edge: 79+
- Safari: Not recommended for this feature

### Check HTTPS
```javascript
console.log(window.location.protocol);
// Should be: "https:" (not "http:")
```

### Check Permission API
```javascript
console.log('Permissions API:', 'permissions' in navigator);
// Should be: true
```

### Alternative: Continuous Recognition

If you want one permission for entire session:

```javascript
// In app.js, change:
this.recognition.continuous = true;

// Then start once and keep listening
// (increases battery usage)
```

---

## 📊 Comparison: Permission Behavior

| Scenario | Permission Prompts |
|----------|-------------------|
| HTTP localhost | Every time ❌ |
| HTTP hosted | Every time ❌ |
| HTTPS hosted | Once ✅ |
| HTTPS + PWA | Once ✅ |
| Android app | Once ✅ |

**Best**: HTTPS + PWA installation

---

## 🎉 Expected Behavior After Fix

1. First visit: Grant permission ✅
2. Close tab
3. Reopen app
4. Tap microphone: **No prompt!** ✅
5. Works offline (if PWA)

---

## Quick Fix Summary

**Immediate (for testing)**:
- Code already updated ✅
- Reload page, grant permission once

**Production (recommended)**:
```bash
# Deploy with HTTPS
npx netlify-cli deploy --prod --dir=webapp

# Share URL
# Install as PWA on devices
# Done! Permission persists ✅
```

**Alternative**:
- Build Android app (permission truly persistent)
- See `FINAL_SETUP_GUIDE.md`

---

## Need Help?

1. Check browser console for errors
2. Try HTTPS deployment first
3. Test PWA installation
4. Fall back to Android app if needed

The code changes I made should help, but **HTTPS deployment is the real fix** for production use!

