# TravelKuy - Platform Travel Documentation

## 📋 Ringkasan Proyek

Platform travel modern yang dibangun berdasarkan blueprint lengkap dengan fokus pada:
- **UVP**: "Eksplorasi Autentik dengan Harga Transparan"
- **Target**: Meningkatkan booking 20% dalam 6 bulan
- **Audiens**: Budget Backpacker (18-25) & Urban Professional (26-40)

## 🎨 Identitas Visual

### Palet Warna
- **Deep Marine Blue** (#003366) - Warna utama untuk kepercayaan
- **Sunrise Orange** (#FF8C00) - CTA dan aksi
- **Light Grey** (#F8F9FA) - Background

### Tipografi
- **Headings**: Montserrat (400, 500, 600, 700, 800)
- **Body**: Inter (300, 400, 500, 600, 700)

## 📁 Struktur Proyek

```
src/
├── app/
│   ├── components/
│   │   ├── ui/               # Shadcn UI components
│   │   ├── Navbar.tsx        # Navigation bar
│   │   ├── Footer.tsx        # Footer dengan kontak info
│   │   ├── Hero.tsx          # Hero section homepage
│   │   ├── HomePage.tsx      # Halaman utama
│   │   ├── DestinationsPage.tsx    # List destinasi dengan filter
│   │   ├── DestinationCard.tsx     # Card komponen destinasi
│   │   ├── DestinationDetailPage.tsx  # Detail & booking form
│   │   ├── BlogPage.tsx      # Blog & tips travel
│   │   └── ContactPage.tsx   # Form kontak & FAQ
│   ├── data/
│   │   ├── destinations.ts   # Mock data destinasi
│   │   └── blog.ts          # Mock data blog
│   └── App.tsx              # Main application
├── styles/
│   ├── fonts.css            # Import Google Fonts
│   ├── theme.css            # Custom theme & brand colors
│   └── tailwind.css         # Tailwind configuration
└── imports/
    ├── website-blueprint.md     # Blueprint lengkap
    └── travel-platform-plan.md  # Rencana platform
```

## 🎯 Fitur Utama

### 1. Homepage
- Hero section dengan search bar
- Why choose us (4 value propositions)
- Featured destinations (3 destinasi populer)
- Testimonials dari customer
- CTA section

### 2. Halaman Destinasi
- Filter berdasarkan kategori (Pantai, Gunung, Budaya, Petualangan)
- Filter berdasarkan harga (Budget, Medium, Premium)
- Search functionality
- Responsive grid layout

### 3. Detail Destinasi
- Informasi lengkap destinasi
- Highlights & inclusions
- Booking form yang lengkap
- Sticky booking card (desktop)

### 4. Blog
- Featured blog post
- Grid layout untuk artikel
- Newsletter subscription
- Kategori artikel

### 5. Contact
- Form kontak lengkap
- Info kontak & alamat
- FAQ section
- Map placeholder

## 🚀 Teknologi

- **Framework**: React 18.3.1 + Vite
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Router**: Custom state-based navigation

## 📊 Data Mock

### Destinasi (8 paket)
1. Surga Tersembunyi Bali - Rp 2.5jt
2. Petualangan Raja Ampat - Rp 8.5jt
3. Sunrise Bromo Adventure - Rp 1.8jt
4. Ekspedisi Komodo - Rp 6.5jt
5. Ubud Cultural Journey - Rp 2.2jt
6. Borobudur Heritage Tour - Rp 1.5jt
7. Lombok Beach Escape - Rp 3.2jt
8. Yogyakarta Heritage - Rp 1.9jt

### Blog Posts (3 artikel)
1. 5 Tempat Tersembunyi di Ubud
2. Tips Hemat Traveling ke Raja Ampat
3. Pengalaman Mendaki Bromo

## 🔄 Integrasi Supabase (Future)

### Schema Database yang Direkomendasikan

```sql
-- Tabel Destinasi
create table destinations (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  location text,
  price numeric,
  description text,
  image_url text,
  rating decimal default 5.0,
  duration text,
  category text,
  highlights jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Tabel Booking/Inquiry
create table bookings (
  id uuid default uuid_generate_v4() primary key,
  destination_id uuid references destinations(id),
  user_name text not null,
  user_email text not null,
  user_phone text,
  travel_date date,
  participants integer default 1,
  message text,
  status text default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Tabel Blog Posts
create table posts (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  excerpt text,
  content text,
  author text,
  published_at timestamp with time zone,
  category text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Tabel Contact/Inquiries
create table inquiries (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  status text default 'new',
  created_at timestamp with time zone default timezone('utc'::text, now())
);
```

### Langkah Integrasi Supabase

1. **Setup Supabase Project**
   ```bash
   npm install @supabase/supabase-js
   ```

2. **Create Supabase Client**
   ```typescript
   // src/lib/supabase.ts
   import { createClient } from '@supabase/supabase-js'
   
   const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
   const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
   
   export const supabase = createClient(supabaseUrl, supabaseAnonKey)
   ```

3. **Migrate Mock Data ke Real API**
   - Replace data imports dengan Supabase queries
   - Implement real-time updates jika diperlukan
   - Add authentication untuk admin panel

## 📱 Responsive Design

- **Mobile First**: Optimized untuk mobile experience
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## ✅ Checklist Pre-Launch

- [x] Implementasi semua halaman utama
- [x] Responsive design untuk semua devices
- [x] Brand colors & typography applied
- [x] Mock data untuk destinasi & blog
- [x] Form validation
- [x] Toast notifications
- [ ] Integrate dengan Supabase
- [ ] Setup Google Analytics
- [ ] Generate sitemap.xml
- [ ] Optimize images (WebP format)
- [ ] Lighthouse score > 90
- [ ] SSL/HTTPS verification
- [ ] Cross-browser testing

## 🎯 KPI & Metrics

### Target 6 Bulan
- Conversion rate dari form kontak: 3-5%
- Bounce rate: < 50%
- Average session duration: > 2 menit
- Page load time: < 3 detik

### Analytics yang Perlu Ditrack
1. Destinasi paling populer (views)
2. Conversion rate per kategori
3. Sumber traffic (organic, social, direct)
4. Booking completion rate
5. Newsletter subscription rate

## 🔧 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📝 SEO Optimization

### Meta Tags (To be added)
- Title: "TravelKuy - Eksplorasi Autentik dengan Harga Transparan"
- Description: "Jelajahi destinasi tersembunyi Indonesia dengan paket wisata terkurasi. Harga transparan, pengalaman autentik, dan pelayanan terbaik."
- Keywords: "paket wisata bali, open trip indonesia, destinasi tersembunyi, travel murah"

### Structured Data
- Organization schema
- Article schema untuk blog
- Product schema untuk paket wisata
- Review/Rating schema

## 🤝 Support & Contact

Untuk pertanyaan atau dukungan:
- Email: info@travelkuy.com
- Phone: +62 812-3456-7890
- Alamat: Jl. Raya Ubud No. 123, Bali, Indonesia

---

**Version**: 1.0.0  
**Last Updated**: March 5, 2026  
**Built with**: React + Tailwind CSS + Vite
