# Contributing to Desa Wisata Silungkang Oso

Terima kasih atas minat Anda untuk berkontribusi pada website Desa Wisata Silungkang Oso! 🎉

## 📋 Code of Conduct

Proyek ini mengikuti prinsip-prinsip:
- Saling menghormati dan profesional
- Fokus pada pengembangan wisata berkelanjutan
- Menghargai budaya dan tradisi lokal
- Kolaborasi yang konstruktif

## 🚀 Cara Berkontribusi

### 1. Issues & Bug Reports

Jika Anda menemukan bug atau ingin mengusulkan fitur baru:

1. **Cek issues yang sudah ada** untuk menghindari duplikasi
2. **Buat issue baru** dengan template yang sesuai
3. **Berikan detail yang jelas** tentang masalah atau usulan

### 2. Pull Requests

1. **Fork repository** ini
2. **Buat branch baru** untuk fitur/perbaikan Anda:
   ```bash
   git checkout -b feature/nama-fitur
   # atau
   git checkout -b fix/nama-bug
   ```
3. **Commit perubahan** dengan pesan yang deskriptif:
   ```bash
   git commit -m "feat: tambah animasi hover pada destination cards"
   ```
4. **Push branch** dan buat Pull Request

### 3. Development Setup

```bash
# Clone your fork
git clone https://github.com/your-username/desa-wisata-silungkang-oso.git
cd desa-wisata-silungkang-oso

# Install dependencies
npm install

# Start development server
npm run dev

# Run type checking
npm run type-check

# Run linting
npm run lint
```

## 🎨 Guidelines

### Code Style

- **TypeScript** untuk semua file JavaScript
- **Functional components** dengan hooks
- **Consistent naming** (camelCase untuk variables, PascalCase untuk components)
- **ESLint** untuk linting
- **Prettier** untuk formatting

### Component Structure

```tsx
// ComponentName.tsx
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface ComponentProps {
  // Define props with TypeScript
}

export function ComponentName({ prop }: ComponentProps) {
  const { language, t } = useLanguage();
  
  return (
    <section className="...">
      {/* JSX content */}
    </section>
  );
}
```

### CSS & Styling

- **Tailwind CSS** untuk styling
- **Custom CSS variables** dalam `:root` untuk design tokens
- **Responsive design** mobile-first
- **Accessibility** considerations

### Naming Conventions

- **Files:** PascalCase untuk components (`ComponentName.tsx`)
- **Variables:** camelCase (`userName`, `isLoading`)
- **Constants:** UPPER_SNAKE_CASE (`API_BASE_URL`)
- **CSS Classes:** kebab-case (sudah dihandle Tailwind)

## 🌍 Internationalization

Untuk menambah teks yang bisa diterjemahkan:

```tsx
// Gunakan useLanguage hook
const { t } = useLanguage();

// Implementasi terjemahan
{t('key', {
  IND: 'Teks dalam Bahasa Indonesia',
  ENG: 'Text in English'
})}
```

## 📸 Images & Assets

- **Gunakan Unsplash** untuk gambar berkualitas tinggi
- **Optimasi ukuran** gambar untuk web
- **Alt text** yang deskriptif untuk accessibility
- **Lazy loading** untuk performance

## 🧪 Testing

Sebelum submit PR, pastikan:

- [ ] Code compile tanpa error
- [ ] Linting passed (`npm run lint`)
- [ ] Type checking passed (`npm run type-check`)
- [ ] Responsive di mobile dan desktop
- [ ] Accessibility considerations
- [ ] Performance tidak menurun

## 📝 Commit Messages

Gunakan format conventional commits:

- `feat:` untuk fitur baru
- `fix:` untuk bug fixes
- `docs:` untuk dokumentasi
- `style:` untuk perubahan styling
- `refactor:` untuk refactoring
- `perf:` untuk performance improvements
- `test:` untuk testing

Contoh:
```
feat: tambah QR code scanner untuk destinasi wisata
fix: perbaiki responsive layout pada mobile
docs: update README dengan instruksi deployment
style: ubah color palette sesuai brand guidelines
```

## 🎯 Priority Areas

Kami sangat membutuhkan kontribusi di area:

1. **Performance Optimization**
   - Image optimization
   - Bundle size reduction
   - Loading states

2. **Accessibility Improvements**
   - ARIA labels
   - Keyboard navigation
   - Screen reader support

3. **SEO Enhancements**
   - Meta tags optimization
   - Structured data
   - Site speed improvements

4. **Content & Translation**
   - Proofreading text content
   - English translation improvements
   - Cultural accuracy

5. **New Features**
   - Interactive maps
   - Booking system integration
   - Social media integration
   - Virtual tour features

## 📞 Questions?

Jika ada pertanyaan tentang contributing:

- **Create an issue** dengan label `question`
- **Email:** info@silungkangoso.id
- **Diskusi:** Gunakan GitHub Discussions

## 🏆 Recognition

Kontributor akan diakui di:
- README.md contributors section
- Release notes
- Website credits page

---

**Terima kasih telah membantu mengembangkan pariwisata Silungkang Oso! 🙏**