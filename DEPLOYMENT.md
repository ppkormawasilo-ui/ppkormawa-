# 🚀 Panduan Deployment Website Desa Wisata Silungkang Oso

## 📋 Persiapan Sebelum Deployment

### 1. Install Dependencies

```bash
npm install
# atau
yarn install
```

### 2. Test Local Development

```bash
npm run dev
# Website akan berjalan di http://localhost:5173
```

### 3. Build untuk Production

```bash
npm run build
npm run preview
# Test build lokal di http://localhost:4173
```

## 🌐 Deployment ke Vercel (Recommended)

### Method 1: Deploy via GitHub (Otomatis)

1. **Push ke GitHub Repository**
   ```bash
   git add .
   git commit -m "Initial commit: Desa Wisata Silungkang Oso website"
   git branch -M main
   git remote add origin https://github.com/username/desa-wisata-silungkang-oso.git
   git push -u origin main
   ```

2. **Connect ke Vercel**
   - Kunjungi [vercel.com](https://vercel.com)
   - Login dengan GitHub account
   - Click "New Project"
   - Import repository GitHub Anda
   - Vercel akan otomatis detect settings

3. **Configure Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm ci`

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Untuk production deployment
vercel --prod
```

### 3. Setup Custom Domain (Opsional)

1. Di Vercel dashboard, go to project settings
2. Click "Domains"
3. Add custom domain: `www.silungkangoso.id`
4. Follow DNS configuration instructions

## 🌍 Deployment ke Netlify

### Method 1: Drag & Drop

1. Build project: `npm run build`
2. Kunjungi [netlify.com](https://netlify.com)
3. Drag folder `dist/` ke Netlify deploy area

### Method 2: Git Integration

1. Connect GitHub repository
2. Set build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`

## 🐳 Deployment dengan Docker

### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build & Run

```bash
docker build -t silungkang-oso-website .
docker run -p 80:80 silungkang-oso-website
```

## ☁️ Deployment ke Cloud Platforms

### AWS S3 + CloudFront

1. **Upload ke S3 Bucket**
   ```bash
   aws s3 sync dist/ s3://silungkang-oso-website --delete
   ```

2. **Configure CloudFront Distribution**
   - Origin: S3 bucket
   - Default root object: `index.html`
   - Error pages: redirect 404 to `index.html`

### Google Cloud Storage

```bash
gsutil -m rsync -r -d dist/ gs://silungkang-oso-website
gsutil web set -m index.html -e index.html gs://silungkang-oso-website
```

## 🔧 Environment Variables untuk Production

### Vercel

1. Go to project dashboard
2. Settings → Environment Variables
3. Add variables:
   ```
   VITE_CONTACT_EMAIL=info@silungkangoso.id
   VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
   ```

### Netlify

1. Site settings → Environment variables
2. Add variables dengan prefix `VITE_`

## 📊 Analytics & Monitoring

### Google Analytics 4

1. Create GA4 property
2. Add Measurement ID ke environment variables
3. Website akan otomatis track visitors

### Vercel Analytics

1. Enable di Vercel dashboard
2. Otomatis track Core Web Vitals

## 🔍 SEO Optimization

### Submit ke Search Engines

1. **Google Search Console**
   - Verify domain ownership
   - Submit sitemap: `https://yoursite.com/sitemap.xml`

2. **Bing Webmaster Tools**
   - Import from Google Search Console

### sitemap.xml

File sudah tersedia di `/public/sitemap.xml` dan akan otomatis accessible di `https://yoursite.com/sitemap.xml`

## 🛡️ Security Headers

Headers security sudah dikonfigurasi di `vercel.json`:

- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY  
- X-XSS-Protection: 1; mode=block
- Referrer-Policy: strict-origin-when-cross-origin

## 📱 Performance Optimization

### Sudah Implemented

- ✅ Lazy loading components
- ✅ Image optimization
- ✅ Code splitting
- ✅ Minification
- ✅ Gzip compression
- ✅ Cache headers

### Monitor Performance

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

## 🔄 CI/CD dengan GitHub Actions

Workflow sudah dikonfigurasi di `.github/workflows/deploy.yml`:

1. Otomatis test & build pada setiap push
2. Deploy ke Vercel jika tests pass
3. Type checking & linting

### Setup Secrets di GitHub

1. Go to repository Settings → Secrets and variables → Actions
2. Add secrets:
   ```
   VERCEL_TOKEN=your_vercel_token
   ORG_ID=your_vercel_org_id  
   PROJECT_ID=your_vercel_project_id
   ```

## 📞 Support & Troubleshooting

### Common Issues

1. **Build Error**: Check `npm run type-check` dan `npm run lint`
2. **404 on Refresh**: Ensure SPA redirect is configured
3. **Images Not Loading**: Check image paths dan Unsplash API

### Contact

- **Email**: info@silungkangoso.id
- **GitHub Issues**: Report bugs di repository
- **Documentation**: Lihat README.md untuk detail teknis

---

**Happy Deploying! 🎉**

*Website Desa Wisata Silungkang Oso - Membanggakan Wisata Sumatra Barat*