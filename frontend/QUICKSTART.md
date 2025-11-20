# 🚀 Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd ocr_business_card/frontend
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```
The app will open at `http://localhost:5174/`

### Step 3: Grant Camera Permission
- Click "Allow" when browser asks for camera permission
- The camera feed should appear immediately

### Step 4: Test the Application
1. Hold a business card in front of the camera
2. Position it within the focus frame (the glowing rectangle)
3. Click **"📸 Capture Card"** button
4. Wait for OCR processing (shows progress bar)
5. Review extracted information

---

## 🎬 Feature Walkthrough

### Camera View
- **Focus Frame**: Glowing rectangle showing optimal card positioning
- **Video Stream**: Live camera feed on the right side
- **Capture Button**: Large purple button to capture card

### Processing
- **Progress Bar**: Shows OCR recognition progress (0-100%)
- **Real-time Updates**: Live feedback while processing

### Results
- **Structured Data**: Organized contact information with icons
- **Clickable Links**: 
  - Click email → compose message
  - Click phone → call number
  - Click website → open link
- **Raw Text**: View original OCR output (click "Show Raw OCR Text")
- **Quick Actions**:
  - **Clear Results**: Start fresh capture
  - **Copy to Clipboard**: Export all data

---

## 💡 Tips for Best Results

✅ **DO:**
- Use good lighting (avoid shadows on card)
- Position card parallel to camera
- Fill most of the focus frame with the card
- Keep card still while capturing
- Test with high-quality business cards first

❌ **DON'T:**
- Use blurry or tilted photos
- Capture cards at extreme angles
- Use dim/poor lighting
- Move the card during capture
- Expect 100% accuracy on all cards

---

## 🔧 Troubleshooting

### Camera Not Working?
```
Error: Camera permission denied
```
**Solution**: 
1. Check browser camera permissions in settings
2. Click "Retry" button in the error message
3. Reload the page (Ctrl+R)

### OCR Results Are Poor?
- Improve lighting conditions
- Try a different angle
- Position card more centered in frame
- Use cards with clear, printed text

### Browser Compatibility?
- Chrome/Chromium: ✅ Works great
- Firefox: ✅ Works great
- Safari: ✅ Works (may need permissions)
- Edge: ✅ Works great

---

## 📱 Mobile Testing

### On Phone/Tablet:
1. Open `http://localhost:5174/` on your mobile device
2. Or find your IP: Look at Vite output (Network: http://...)
3. Most features work on mobile (rear camera recommended)

### Tips for Mobile:
- Use rear camera for better lighting
- Stabilize phone on surface
- Tap buttons clearly
- Increase text size if needed (Settings → Display)

---

## 🎨 Customization

### Change Camera (Front/Rear)
Edit `src/components/CameraView.jsx` line ~25:
```javascript
facingMode: 'user'  // 'user' = front camera, 'environment' = rear
```

### Change App Colors
Edit `src/components/CameraView.css` for color scheme:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Change these hex colors to your preference */
```

### Add Your Logo
1. Add logo image to `src/assets/`
2. Update `src/App.jsx` to import and display it

---

## 📊 Understanding the Parser

The application automatically detects:

| Field | Detection Method |
|-------|-----------------|
| Email | Regex pattern (user@domain.com) |
| Phone | US phone number regex |
| Website | Domain pattern detection |
| Name | Usually first capitalized line |
| Job Title | Keywords (Manager, Director, etc.) |
| Company | Remaining text after role |

**Note**: Results depend on card layout and OCR accuracy

---

## 🚢 Deployment

### Build for Production
```bash
npm run build
```
This creates an optimized `dist/` folder

### Deploy to Netlify (Recommended)
```bash
# Option 1: Drag & drop dist folder to netlify.com
# Option 2: Use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to GitHub Pages
1. Update `vite.config.js` with your repo name
2. Run `npm run build`
3. Push `dist/` folder to `gh-pages` branch

---

## 📚 Next Steps

After getting comfortable with the app:

1. **Enhance Accuracy**: See `ENHANCEMENTS.md` for image preprocessing ideas
2. **Add Features**: Consider contact history, export formats, etc.
3. **Improve UI**: Customize colors, fonts, layout
4. **Performance**: Use browser DevTools to profile
5. **Testing**: Add unit tests with Vitest

---

## 🆘 Getting Help

### Common Issues

**Q: Port 5173 is in use**
```bash
# Kill process on that port, or:
npm run dev  # Will auto-use next available port
```

**Q: Module not found error**
```bash
# Reinstall dependencies
rm node_modules package-lock.json
npm install
```

**Q: Tesseract.js is slow**
- First run downloads ~70MB of data
- Subsequent runs use cache (much faster)
- This is normal and one-time only

**Q: Extracted data is inaccurate**
- Improve card image quality
- Use better lighting
- Try preprocessing (see ENHANCEMENTS.md)

---

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Tesseract.js Wiki](https://github.com/naptha/tesseract.js/wiki)
- [Vite Docs](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)

---

**You're all set! Happy capturing! 📸✨**
