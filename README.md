# WagosMatrix - Algorithmic Trading Indicator Website

Production-ready website for WagosMatrix trading indicator SaaS platform.

## Project Structure

```
wagosmatrix-website/
├── index.html          # Main landing page
├── checkout.html       # Pricing and checkout page
├── guide.html          # Documentation and guide page
├── matrix-bg.js        # Holographic particle network background
├── netlify.toml        # Netlify deployment configuration
├── .gitignore          # Git ignore rules
├── README.md           # This file
├── EURUSD_2026-08-02_03-45-00_40819.png    # Trading image
├── XAUUSD_2026-08-02_03-44-44_e7a03.png    # Trading image
├── AUDUSD_2026-08-02_03-44-31_d06da.png    # Trading image
└── GOLD.mp4            # Trading video
```

## Features

- **Holographic particle network background** using HTML5 Canvas
- **Responsive design** for all screen sizes
- **Glassmorphism UI** with transparent panels
- **Cyan neon glow effects** throughout
- **Three main pages**: Home, Guide, and Pricing
- **Animated countdown timer** on homepage
- **Interactive terminal comparison** showing WagosMatrix vs traditional indicators
- **Currency pair showcase** with hover effects
- **Technical breakdown section** ("Under the Hood")
- **Pricing section** with lifetime access offer
- **Professional footer** with legal disclaimers

## Color Palette

- Background: `#000104` (Deep Space Dark)
- Panels: `#111827` (Deep Navy)
- Primary Accent: `#65E9E6` (Neon Cyan)
- Text: `#9CA3AF` (Soft Gray)
- White: `#FFFFFF`

## Deployment

### Netlify (Recommended)

1. **Drag and Drop:**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Drag the entire `wagosmatrix-website` folder into the "Sites" area
   - Netlify will automatically deploy your site

2. **Git Integration:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/wagosmatrix-website.git
   git push -u origin main
   ```
   Then connect your GitHub repository to Netlify.

### Vercel

1. **Using Vercel CLI:**
   ```bash
   npm install -g vercel
   vercel login
   cd wagosmatrix-website
   vercel
   ```

2. **Using GitHub:**
   - Push to GitHub as shown above
   - Import repository in Vercel dashboard
   - Deploy automatically

### GitHub Pages

1. Create a GitHub repository
2. Push the `wagosmatrix-website` folder
3. Go to repository Settings → Pages
4. Select source as "main branch"
5. Your site will be available at `https://YOUR_USERNAME.github.io/wagosmatrix-website`

## Custom Domain Setup

### Netlify
1. Go to Domain Settings in Netlify
2. Add your custom domain
3. Update DNS records as instructed

### Vercel
1. Go to Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Uses Tailwind CSS CDN for styling
- Vanilla JavaScript for animations (no heavy frameworks)
- Optimized particle network for 60FPS performance
- Responsive images and layouts

## Security

- Content Security Policy headers configured
- XSS protection enabled
- Frame options set to DENY

## Support

For issues or questions, contact the WagosMatrix team.

## License

© 2024 WagosMatrix. All rights reserved.