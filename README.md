# 🎬 YouTube Shorts Auto Scroll Extension

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Chrome](https://img.shields.io/badge/Chrome-Extension-yellow.svg)

**Automatically scroll to the next YouTube Short when the current one ends - hands-free browsing!**

[Installation](#-installation) • [Features](#-features) • [Usage](#-usage) • [Contributing](#-contributing)

</div>

---

## ✨ Features

- 🚀 **Automatic Scrolling** - Moves to the next Short when video ends
- 🎯 **Smart Detection** - Multiple methods to detect video end
- 🔄 **Toggle ON/OFF** - Easy control via popup interface
- 🎨 **Beautiful UI** - Clean, modern popup design
- 🔒 **Privacy First** - No data collection, minimal permissions
- ⚡ **Lightweight** - Fast and efficient performance
- 🎮 **Seamless** - Works only on YouTube Shorts pages

## 📸 Screenshots

### Extension Popup
Beautiful purple gradient UI with toggle switch to control auto-scrolling.

### Auto-Scroll in Action
Watch Shorts hands-free as the extension automatically moves to the next video!

## 📥 Installation

### Method 1: Chrome Web Store (Coming Soon)
*Extension will be published to Chrome Web Store soon!*

### Method 2: Load Unpacked (Developer Mode)

1. **Download** this repository:
   - Click the green "Code" button above
   - Select "Download ZIP"
   - Extract the ZIP file to a folder

2. **Open Chrome Extensions:**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Enable **"Developer mode"** (toggle in top-right corner)

3. **Load the Extension:**
   - Click **"Load unpacked"**
   - Select the extracted folder
   - The extension is now installed! ✅

4. **Pin the Extension (Optional):**
   - Click the puzzle icon 🧩 in Chrome toolbar
   - Find "YouTube Shorts Auto Scroll"
   - Click the pin icon 📌

## 🎯 Usage

1. **Visit YouTube Shorts**
   ```
   https://www.youtube.com/shorts
   ```

2. **Watch Shorts**
   - Start watching any Short
   - When the video ends, the extension automatically scrolls to the next one
   - No manual swiping needed!

3. **Control Auto-Scroll**
   - Click the extension icon in the toolbar
   - Toggle the switch to turn ON/OFF
   - Current status shows: "Auto Scroll: ON" or "Auto Scroll: OFF"

## 🛠️ How It Works

The extension uses multiple detection methods:

1. **Video Monitoring** - Checks video progress every 500ms
2. **Event Listeners** - Listens for video 'ended' events
3. **Multiple Scroll Methods**:
   - Clicks YouTube's next button
   - Simulates Arrow Down key press
   - Scrolls the Shorts container
   - Falls back to window scrolling

4. **Smart URL Detection** - Activates only on YouTube Shorts pages

## 📁 Project Structure

```
youtube-shorts-autoscroll/
├── manifest.json          # Extension configuration
├── content.js            # Main auto-scroll logic
├── popup.html            # Extension popup interface
├── popup.js              # Popup functionality
├── README.md             # This file
├── LICENSE               # MIT License
└── INSTALLATION_GUIDE.md # Detailed installation steps
```

## 🔧 Technical Details

- **Manifest Version:** 3 (latest)
- **Permissions:** `activeTab` only (minimal and safe)
- **Browser Support:** Chrome, Edge, Brave, and other Chromium browsers
- **Content Script:** Runs only on `youtube.com` domains
- **Injection Time:** `document_end` for optimal performance

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Ideas for Contributions:
- Add customizable scroll delay
- Support for other video platforms
- Add keyboard shortcuts
- Improve video detection
- Add dark/light theme toggle
- Create better icons

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Browser version
- Extension version

## 📋 Roadmap

- [ ] Publish to Chrome Web Store
- [ ] Add customizable delay settings
- [ ] Add statistics (Shorts watched, time saved)
- [ ] Support for YouTube mobile view
- [ ] Add keyboard shortcuts
- [ ] Create promotional video
- [ ] Add more themes

## 🔒 Privacy

This extension:
- ✅ Does NOT collect any user data
- ✅ Does NOT track your activity
- ✅ Does NOT require account login
- ✅ Only activates on YouTube Shorts pages
- ✅ Uses minimal permissions (`activeTab` only)
- ✅ Open source code - verify yourself!

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Created with ❤️ for seamless YouTube Shorts browsing

## 🌟 Support

If you find this extension helpful:
- ⭐ Star this repository
- 🐛 Report bugs
- 💡 Suggest new features
- 🔄 Share with friends

## 📞 Contact

- **Issues:** [GitHub Issues](../../issues)
- **Discussions:** [GitHub Discussions](../../discussions)

## 🙏 Acknowledgments

- Thanks to the Chrome Extension documentation
- Inspired by the need for hands-free YouTube Shorts browsing
- Built with modern web technologies

---

<div align="center">

**Enjoy hands-free YouTube Shorts browsing! 🎬✨**

Made with 💜 by the community

</div>
