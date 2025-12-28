# Day-in-the-Life Timeline Page

An immersive, scroll-driven timeline experience inspired by Oura Ring's "How It Works" page. Features lifestyle video backgrounds with interactive data overlay cards showcasing health & wellness metrics throughout a typical day.

## 🎯 Features

- **5 Timeline Sections**: Morning Wake-Up → Midday Movement → Afternoon Balance → Evening Recovery → Night Sleep
- **Responsive Design**: Mobile-first approach with elegant desktop two-column layout
- **Video Integration**: Auto-play/pause videos based on scroll position
- **Interactive Data Cards**: Animated charts, gauges, and metrics overlaid on videos
- **Smooth Animations**: GSAP-powered scroll animations with reduced-motion support
- **Accessibility**: WCAG AA compliant with proper ARIA labels and keyboard navigation
- **Performance Optimized**: Lazy loading, video preloading, and efficient rendering

## 📁 Project Structure

```
syntion-web-page/
├── index.html              # Main timeline page
├── css/
│   └── styles.css         # Complete styling (mobile-first, responsive)
├── js/
│   └── timeline.js        # Video controls & GSAP animations
├── assets/
│   ├── videos/            # Video files (MP4 + WebM)
│   └── icons/             # SVG icons
└── README.md              # Documentation
```

## 🚀 Quick Start

### 1. Clone & Setup

```bash
git clone <repository-url>
cd syntion-web-page
```

### 2. Add Video Assets

Place your video files in the `assets/videos/` directory:

**Required videos (MP4 + WebM formats):**
- `morning-wakeup.mp4` / `morning-wakeup.webm`
- `midday-movement.mp4` / `midday-movement.webm`
- `afternoon-balance.mp4` / `afternoon-balance.webm`
- `evening-recovery.mp4` / `evening-recovery.webm`
- `night-sleep.mp4` / `night-sleep.webm`

**Optional poster images (JPG):**
- `morning-poster.jpg`
- `midday-poster.jpg`
- `afternoon-poster.jpg`
- `evening-poster.jpg`
- `night-poster.jpg`

### 3. Video Specifications

For optimal performance, videos should meet these specs:

- **Format**: MP4 (H.264) + WebM (VP9) for browser compatibility
- **Resolution**: 1920x1080 minimum
- **Aspect Ratio**: 16:9
- **File Size**: < 3MB per video (optimized for web)
- **Frame Rate**: 24-30fps
- **Duration**: 10-20 seconds (looping)
- **Audio**: None (videos are muted)

### 4. Optimize Videos (Optional)

Use FFmpeg to optimize your videos:

```bash
# Convert to optimized MP4
ffmpeg -i input.mp4 -vcodec h264 -acodec aac -strict -2 -b:v 1500k -vf scale=1920:1080 morning-wakeup.mp4

# Convert to WebM
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 1500k -vf scale=1920:1080 morning-wakeup.webm
```

### 5. Open in Browser

Simply open `index.html` in a modern browser:

```bash
# Using Python's built-in server
python3 -m http.server 8000

# Or using Node's http-server
npx http-server -p 8000
```

Visit: `http://localhost:8000`

## 🎨 Design System

### Color Palette

| Element | Color | Hex |
|---------|-------|-----|
| Page Background | Warm Cream | `#F5F1ED` |
| Card Background | Dark Semi-transparent | `rgba(26, 38, 50, 0.85)` |
| Text on Light | Dark Blue-Gray | `#2C3E50` |
| Text on Dark | White | `#FFFFFF` |
| Muted Text | Light Gray | `#4A5568` |
| Accent/Progress | Teal | `#00A4CC` |

### Typography

**Fonts Used:**
- **Headings**: Inter (400, 500, 600)
- **Italic Text**: Playfair Display Italic
- **Body**: Inter (400)

**Font Sizes:**
- Heading (Mobile): 32px
- Heading (Desktop): 40-44px
- Body: 16-18px
- Data Card Labels: 11px (uppercase)
- Data Card Values: 32-56px

### Responsive Breakpoints

- **Mobile**: < 768px (single column, stacked layout)
- **Tablet**: 768px - 1023px (wider cards, more spacing)
- **Desktop**: 1024px+ (two-column with vertical timeline)
- **Large Desktop**: 1440px+ (enhanced spacing)

## 🧩 Component Breakdown

### Section 1: Morning Wake-Up (6:00 AM)
**Data Card**: Readiness Score with circular gauge
- Crown icon
- Score: 86 (Optimal)
- Circular progress ring (80% filled)

### Section 2: Midday Movement (12:00 PM)
**Data Card**: Activity Stats
- Step count: 8,432
- Progress bar (65%)
- Active minutes: 156

### Section 3: Afternoon Balance (3:00 PM)
**Data Card**: Heart Rate Chart
- Line chart visualization
- Current HR: 68 bpm

### Section 4: Evening Recovery (6:00 PM)
**Data Card**: Recovery Metric
- HRV Score: 92
- Circular icon animation

### Section 5: Night Sleep (10:00 PM)
**Data Card**: Sleep Stages
- Total sleep: 7h 42m
- Stacked bar chart (Awake, REM, Light, Deep)
- Legend with time breakdown

## ⚙️ JavaScript Features

### Video Controller
- **Auto-play/pause** based on scroll position (IntersectionObserver)
- **Lazy loading** - videos load only when near viewport
- **Preloading** - next video preloads when current is visible
- **Error handling** - graceful fallback if videos fail

### GSAP Animations

**Mobile:**
- Video fade in (0.8s)
- Data card slide up (0.6s, 0.2s delay)
- Text fade in (0.6s, 0.4s delay)

**Desktop:**
- Timeline dot scale in (0.4s)
- Text slide from left (0.6s)
- Media slide from right (0.6s)
- Data card entrance (0.5s)

**Data Visualizations:**
- Circular gauge progress animation
- Progress bar fill animation
- Sleep stage bars stagger animation
- Chart line draw animation
- Number count-up animation

### Performance Features
- Reduced motion support (`prefers-reduced-motion`)
- Debounced resize handler
- Loading shimmer for videos
- FPS monitoring (development mode)

## 🎯 Browser Support

- ✅ Chrome 90+ (recommended)
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11 (not supported)

### Required Browser Features
- CSS Grid
- CSS Custom Properties
- IntersectionObserver API
- HTML5 Video
- Backdrop Filter

## 📱 Mobile Optimizations

- Touch-friendly interactions
- Reduced animation complexity
- Optimized video loading
- Mobile-first CSS approach
- Viewport meta tag for proper scaling

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading hierarchy
- **ARIA Labels**: All videos and interactive elements labeled
- **Keyboard Navigation**: Full keyboard support
- **Focus Indicators**: Visible focus states
- **Reduced Motion**: Respects user preferences
- **Color Contrast**: WCAG AA compliant (4.5:1 minimum)
- **Screen Reader**: Hidden descriptive text for context

## 🔧 Customization Guide

### Changing Colors

Edit `css/styles.css` and update the color values:

```css
/* Page background */
body {
    background-color: #F5F1ED; /* Change this */
}

/* Accent color */
.gauge-progress,
.timeline-dot {
    stroke: #00A4CC; /* Change this */
}
```

### Modifying Time Labels

Edit `index.html` and change the `data-time` attributes:

```html
<section class="timeline-section" data-time="7:30 AM">
    <!-- Update time-badge and time-label spans -->
</section>
```

### Adjusting Animation Speed

Edit `js/timeline.js`:

```javascript
const CONFIG = {
    videoThreshold: 0.5,    // Video visibility threshold
    animationDelay: 0.2,    // Stagger delay between elements
    lazyLoadOffset: '200px' // Video preload distance
};
```

### Adding New Sections

1. Copy an existing `<section class="timeline-section">` block in `index.html`
2. Update the `data-time` and `data-section` attributes
3. Replace video sources and data card content
4. Animations will automatically apply

## 🐛 Troubleshooting

### Videos not playing
- Check video file paths match HTML source tags
- Ensure videos are in MP4/WebM format
- Check browser console for errors
- Some browsers block autoplay - user interaction may be required

### Animations not working
- Verify GSAP CDN links are loaded (check Network tab)
- Check browser console for JavaScript errors
- Ensure `ScrollTrigger` plugin is loaded

### Layout issues on mobile
- Clear browser cache
- Check viewport meta tag is present
- Test in different mobile browsers

### Performance issues
- Reduce video file sizes (< 3MB recommended)
- Enable lazy loading in `js/timeline.js`
- Check FPS in development mode

## 🚢 Deployment

### Static Hosting (Recommended)

**Netlify:**
```bash
# Drop folder or connect GitHub repo
# Auto-deploy on push
```

**Vercel:**
```bash
vercel deploy
```

**GitHub Pages:**
```bash
git push origin main
# Enable Pages in repo settings
```

### Traditional Hosting

Upload all files via FTP/SFTP to your web server's public directory.

## 📊 Performance Metrics

**Target Metrics:**
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

**Lighthouse Score Goals:**
- Performance: 90+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Credits

**Design Inspiration**: Oura Ring "How It Works" page
**Animation Library**: GSAP (GreenSock Animation Platform)
**Fonts**: Google Fonts (Inter, Playfair Display)

## 📞 Support

For issues or questions:
- Open a GitHub issue
- Check browser console for errors
- Review troubleshooting section above

---

**Built with ❤️ for modern web experiences**
