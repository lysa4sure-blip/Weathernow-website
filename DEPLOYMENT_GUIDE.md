# WeatherNow Marketing Website - Deployment Guide

## 📋 Project Overview

This is a professional marketing website for the WeatherNow app built with Next.js, React, and Tailwind CSS. The website showcases app features, earning methods, testimonials, and drives downloads.

## 🏗️ Project Structure

```
weathernow-website/
├── app/
│   ├── layout.js          # Root layout with metadata
│   ├── page.js            # Main landing page
│   └── globals.css        # Global styles
├── components/
│   ├── Header.js          # Navigation header
│   ├── Hero.js            # Hero section
│   ├── Features.js        # Features showcase
│   ├── EarningMethods.js  # How to earn section
│   ├── HowItWorks.js      # Step-by-step guide
│   ├── Testimonials.js    # User testimonials
│   ├── FAQ.js             # Frequently asked questions
│   ├── CTA.js             # Call-to-action section
│   └── Footer.js          # Footer with links
├── styles/
│   └── globals.css        # Tailwind CSS imports
├── public/                # Static assets
├── package.json           # Dependencies
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS config
└── jsconfig.json          # Path aliases

```

## 🚀 Deployment Options

### Option 1: Deploy to Vercel (Recommended - Free)

Vercel is the official Next.js hosting platform. Deployment is automatic and free.

**Steps:**

1. **Push to GitHub:**
   ```bash
   cd /home/ubuntu/weathernow-website
   git init
   git add .
   git commit -m "Initial commit: WeatherNow marketing website"
   git remote add origin https://github.com/YOUR_USERNAME/weathernow-website.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site will be live at `weathernow-website.vercel.app`

3. **Add Custom Domain:**
   - Go to Vercel project settings
   - Click "Domains"
   - Add your domain (e.g., weathernow.app)
   - Follow DNS configuration steps

### Option 2: Deploy to Netlify (Free)

**Steps:**

1. **Build the project:**
   ```bash
   cd /home/ubuntu/weathernow-website
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Click "Deploy"

### Option 3: Deploy to AWS Amplify (Free tier available)

**Steps:**

1. **Connect to GitHub:**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
   - Click "New app" → "Host web app"
   - Connect your GitHub repository
   - Select branch: `main`

2. **Configure build settings:**
   - Build command: `npm run build`
   - Base directory: `.next`

3. **Deploy:**
   - Click "Save and deploy"
   - Your site will be live

### Option 4: Deploy to Firebase Hosting (Free)

**Steps:**

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   firebase login
   ```

2. **Initialize Firebase:**
   ```bash
   cd /home/ubuntu/weathernow-website
   firebase init hosting
   ```

3. **Build and deploy:**
   ```bash
   npm run build
   firebase deploy
   ```

### Option 5: Deploy to Your Own Server (VPS)

**Requirements:**
- Node.js server (DigitalOcean, Linode, AWS EC2, etc.)
- Domain name
- SSL certificate (Let's Encrypt - free)

**Steps:**

1. **SSH into your server:**
   ```bash
   ssh root@your_server_ip
   ```

2. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone your repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/weathernow-website.git
   cd weathernow-website
   npm install
   npm run build
   ```

4. **Install PM2 (process manager):**
   ```bash
   npm install -g pm2
   pm2 start npm --name "weathernow" -- start
   pm2 startup
   pm2 save
   ```

5. **Set up Nginx reverse proxy:**
   ```bash
   sudo apt-get install nginx
   sudo nano /etc/nginx/sites-available/default
   ```

   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name weathernow.app www.weathernow.app;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Enable SSL with Let's Encrypt:**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d weathernow.app -d www.weathernow.app
   ```

7. **Restart Nginx:**
   ```bash
   sudo systemctl restart nginx
   ```

## 🔧 Local Development

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Setup

1. **Install dependencies:**
   ```bash
   cd /home/ubuntu/weathernow-website
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   - Visit `http://localhost:3000`
   - Changes auto-reload

### Build for production

```bash
npm run build
npm start
```

## 📝 Customization

### Update Company Information

Edit `components/Footer.js` and `components/Header.js`:
- Business name
- Contact email
- Social media links
- Support information

### Update App Store Links

Edit `components/Hero.js` and `components/CTA.js`:
- Replace "Download on Android" buttons with actual app store links
- Add Amazon Appstore link
- Add Samsung Galaxy Store link

### Customize Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0a7ea4',      // Change primary color
  secondary: '#FFD700',    // Change secondary color
  dark: '#151718',         // Change dark color
  light: '#ECEDEE',        // Change light color
}
```

### Update Content

Edit individual component files in `components/`:
- Update feature descriptions
- Change testimonials
- Modify FAQ questions/answers
- Update earning examples

## 🔐 Security Checklist

- [ ] Update all contact information
- [ ] Add privacy policy page
- [ ] Add terms of service page
- [ ] Enable HTTPS/SSL
- [ ] Set up email verification for contact forms
- [ ] Add rate limiting to prevent abuse
- [ ] Enable CORS headers properly
- [ ] Update security headers in `next.config.js`

## 📊 Analytics Setup

### Google Analytics

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create new property for `weathernow.app`
3. Get your Measurement ID
4. Add to `app/layout.js`:

```javascript
<script async src={`https://www.googletagmanager.com/gtag/js?id=GA_ID`}></script>
<script dangerouslySetInnerHTML={{__html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
`}} />
```

### Hotjar (Session Recording)

1. Go to [hotjar.com](https://hotjar.com)
2. Create account and add site
3. Get tracking code
4. Add to `app/layout.js`

## 🚨 Troubleshooting

### Build errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port already in use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Module not found errors

```bash
# Reinstall dependencies
npm install --legacy-peer-deps
```

## 📱 Performance Optimization

- Images are optimized automatically by Next.js
- CSS is minified and tree-shaken
- JavaScript is code-split
- Static pages are pre-rendered
- Dynamic pages use ISR (Incremental Static Regeneration)

## 🔄 Continuous Deployment

### GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## 📞 Support & Maintenance

- Monitor uptime with UptimeRobot
- Set up error tracking with Sentry
- Monitor performance with Vercel Analytics
- Regular backups of content
- Update dependencies monthly

## 🎯 Next Steps

1. **Choose deployment platform** (Vercel recommended)
2. **Push code to GitHub**
3. **Deploy website**
4. **Add custom domain**
5. **Set up analytics**
6. **Monitor performance**
7. **Iterate based on user feedback**

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [React Documentation](https://react.dev)

---

**Website Status:** Ready for deployment ✓
**Last Updated:** April 2026
**Version:** 1.0.0

