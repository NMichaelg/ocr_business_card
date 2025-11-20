# 📱 Real-Time Business Card Reader

A modern, real-time business card reader built with React and Tesseract.js OCR technology. Capture business cards using your device's camera and automatically extract contact information.

## ✨ Features

### Core Functionality
- **📸 Real-time Camera Capture**: Access device camera with support for both front and rear cameras
- **🔍 OCR Text Recognition**: Uses Tesseract.js for accurate optical character recognition
- **📊 Smart Data Parsing**: Automatically extracts and categorizes contact information:
  - Name
  - Job Title
  - Company
  - Email Address
  - Phone Number
  - Website
  - Physical Address

### User Experience
- **🎯 Focus Frame Overlay**: Visual guide showing optimal card positioning
- **📈 Progress Tracking**: Real-time OCR processing progress indicator
- **🎨 Beautiful UI**: Modern gradient design with smooth animations
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **🔗 Quick Actions**: 
  - Click email to compose message
  - Click phone to make call
  - Click website to visit
- **📋 Copy to Clipboard**: Export extracted data for easy sharing
- **📄 Raw Text Viewer**: Inspect original OCR output

### Accessibility
- **🎤 Permission Management**: Clear error messaging for camera access issues
- **♿ Keyboard Support**: Full keyboard navigation support
- **🔄 Error Handling**: Graceful error messages for device compatibility

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **OCR Engine**: Tesseract.js 6.0.1
- **Styling**: CSS3 with modern features
- **Package Manager**: npm

## 📋 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── CameraView.jsx      # Main camera and capture component
│   │   └── CameraView.css      # Styling for camera view
│   ├── hooks/
│   │   └── useTesseract.js     # Custom hook for Tesseract initialization
│   ├── utils/
│   │   └── parser.js           # Business card data parsing logic
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global app styles
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── package.json                # Project dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Modern browser with camera support
- Camera permissions enabled

### Installation

1. Navigate to the frontend directory:
```bash
cd ocr_business_card/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173/` (or the port shown in terminal)

## 📖 Usage

1. **Grant Camera Permission**: Allow the app to access your device's camera
2. **Position Card**: Place a business card within the focus frame overlay
3. **Capture**: Click the "📸 Capture Card" button to photograph the card
4. **Wait for Processing**: The app will process the image and extract information
5. **Review Results**: Check the extracted contact information
6. **Export**: Copy to clipboard or click links to interact with the data

## 🧠 Data Parsing Logic

The parser uses intelligent heuristics to identify:

- **Email**: Regex pattern matching for standard email format
- **Phone**: US phone number regex with validation
- **Website**: URL detection including common domains
- **Name**: Typically the first prominent text line
- **Job Title**: Keywords like "Manager", "Director", "Engineer", "CEO", etc.
- **Company**: Remaining text after title identification

## 🎨 Styling & Responsive Design

The application includes:
- **Gradient Background**: Modern purple gradient (667eea → 764ba2)
- **Adaptive Layout**: Flexbox-based responsive design
- **Mobile Optimized**: Touch-friendly buttons and interactions
- **Animations**: Smooth transitions and pulsing focus frame
- **Dark Mode Ready**: Can be easily extended with dark theme

## 🔧 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm build

# Preview production build
npm preview

# Run ESLint
npm run lint
```

## ⚙️ Configuration

### Camera Options
Edit `CameraView.jsx` to modify camera constraints:
```javascript
video: {
  facingMode: 'environment', // 'user' for front camera
  width: { ideal: 1280 },
  height: { ideal: 720 },
}
```

### OCR Language
Change the language in the `processImage` function:
```javascript
await Tesseract.recognize(imageData, 'eng', { // Change 'eng' to other language codes
```

## 🐛 Troubleshooting

### Camera Not Working
- Check browser permissions
- Ensure HTTPS or localhost (required for camera access)
- Try "Retry" button in permission error screen
- Check if another tab is using the camera

### Poor OCR Results
- Ensure good lighting on the card
- Keep card flat and parallel to camera
- Position card within focus frame
- Try re-capturing with better angle/focus

### Performance Issues
- Close unnecessary browser tabs
- Update browser to latest version
- Clear browser cache
- Use a more powerful device

## 🔒 Privacy & Security

- **No Cloud Storage**: All processing happens locally in the browser
- **No Data Transmission**: Business card data never leaves your device
- **No Tracking**: Application does not collect or track user data
- **Open Source**: Code is transparent and auditable

## 📱 Browser Support

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome  | ✅      | ✅     |
| Firefox | ✅      | ✅     |
| Safari  | ✅      | ✅     |
| Edge    | ✅      | ✅     |

**Note**: Requires browser support for:
- MediaDevices API (getUserMedia)
- Canvas API
- Web Workers (for Tesseract.js)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Create build: `npm run build`
2. Deploy the `dist` folder to your hosting service

### Deploy to GitHub Pages
```bash
# Update vite.config.js with base path
npm run build
# Deploy dist folder to gh-pages branch
```

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Tesseract.js Docs](https://github.com/naptha/tesseract.js)
- [Vite Guide](https://vitejs.dev)
- [MediaDevices API](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

## 🤝 Contributing

Improvements and bug reports are welcome! Consider:
- Better OCR preprocessing (contrast, rotation detection)
- Additional language support
- Contact export formats (vCard, CSV)
- Image preprocessing for better recognition
- Multi-card support

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- [Tesseract.js](https://github.com/naptha/tesseract.js) for OCR capabilities
- React community for excellent documentation
- Vite team for blazing fast builds

---

**Happy capturing! 📸**
