# 🏞️ Desa Wisata Silungkang Oso

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/username/desa-wisata-silungkang-oso)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://silungkang-oso.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> Website resmi Desa Wisata Silungkang Oso - Destinasi wisata alam, budaya, dan ekonomi kreatif di Kota Sawahlunto, Sumatera Barat.

## 🌟 Overview

Desa Wisata Silungkang Oso adalah sebuah desa wisata yang terletak di kaki pegunungan Kota Sawahlunto, Sumatera Barat. Website ini menampilkan keindahan alam, warisan budaya songket Silungkang, dan berbagai paket wisata yang tersedia untuk pengunjung.

### ✨ Features

- 🎨 **Modern & Responsive Design** - Desain elegan dengan color palette hijau alam dan emas songket
- 🌍 **Dual Language Support** - Bahasa Indonesia dan English
- 🗺️ **6 Destinasi Wisata Utama** dengan QR codes untuk navigasi Google Maps
- 🧵 **Showcase Songket Silungkang** - Warisan budaya UNESCO
- 📱 **Mobile-First Responsive** - Optimal di semua device
- ⚡ **Performance Optimized** - Lazy loading, code splitting, SEO ready
- ♿ **Accessibility Compliant** - WCAG guidelines
- 🎭 **Smooth Animations** - Micro-interactions dan hover effects

## 🏞️ Destinasi Wisata

1. **Pemandian Lubuak Lugha** - Pemandian air panas alami
2. **Camping Ground Guak Kumbuah** - Area perkemahan di hutan pinus
3. **Goa Kelambu** - Goa dengan stalaktit dan stalagmit
4. **Ngarai Kuniang** - Canyon dengan tebing tinggi
5. **Batu Runciang** - Formasi batu unik untuk fotografi
6. **Puncak Microwave Silungkang** - Puncak tertinggi untuk sunrise/sunset

## 🛠️ Tech Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS v4 + Custom Design System
- **Icons:** Lucide React
- **Fonts:** Playfair Display (headings) + Inter/Poppins (body)
- **Build Tool:** Vite
- **Deployment:** Vercel

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm atau yarn

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/username/desa-wisata-silungkang-oso.git
   cd desa-wisata-silungkang-oso
   ```

2. **Install dependencies**
   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # atau
   yarn dev
   ```

4. **Open browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--primary: #2f7a4f;      /* Hijau alam */
--accent: #c0882b;       /* Emas songket */
--secondary: #f5f5f5;    /* Abu-abu netral */

/* Songket Theme */
--songket-gold: #c0882b;
--songket-green: #2f7a4f;
--songket-cream: #fefce8;
--songket-dark: #1a1a1a;
```

### Typography

- **Headings:** Playfair Display (elegant serif)
- **Body Text:** Inter/Poppins (clean sans-serif)
- **UI Elements:** Poppins (consistent weights)

### Components

- Modern card layouts dengan subtle shadows
- Gradient backgrounds dan songket pattern overlays
- Interactive hover states dan smooth transitions
- Responsive navigation dengan active states

## 📁 Project Structure

```
desa-wisata-silungkang-oso/
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── Header.tsx       # Navigation header
│   ├── HeroSection.tsx  # Hero banner
│   ├── DestinationsSection.tsx  # 6 main destinations
│   ├── SongketShowcase.tsx      # Cultural showcase
│   └── ...
├── contexts/            # React contexts (Language)
├── hooks/              # Custom React hooks
├── styles/             # Global CSS dan design system
├── utils/              # Utility functions
└── public/             # Static assets
```

## 🌐 Deployment

### Vercel (Recommended)

1. **Deploy to Vercel**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Atau gunakan Vercel Button di atas**

### Manual Deployment

1. **Build project**
   ```bash
   npm run build
   ```

2. **Upload `dist/` folder ke hosting**

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)  
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## ♿ Accessibility

Website ini mengikuti WCAG 2.1 guidelines:

- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Focus indicators
- Alt text untuk images

## 🔍 SEO Features

- Semantic HTML structure
- Open Graph meta tags
- Twitter Card support
- Structured data (JSON-LD)
- Sitemap ready
- Fast loading times

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Development Guidelines

- Gunakan TypeScript untuk type safety
- Follow React best practices
- Maintain accessibility standards
- Keep components small dan reusable
- Add proper documentation

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Contact

**Desa Wisata Silungkang Oso**
- 📍 Silungkang Oso, Kota Sawahlunto, Sumatera Barat
- 📞 +62 813-6374-5210
- 📧 info@silungkangoso.id
- 🌐 [Website](https://silungkang-oso.vercel.app)

## 🙏 Acknowledgments

- Pemerintah Desa Silungkang Oso
- Komunitas pengrajin songket Silungkang
- Dinas Pariwisata Kota Sawahlunto
- [Unsplash](https://unsplash.com) untuk foto-foto berkualitas tinggi

---

<div align="center">

**Made with ❤️ for preserving Indonesian cultural heritage**

[Website](https://silungkang-oso.vercel.app) • [Documentation](./docs) • [Contributing](./CONTRIBUTING.md)

</div>