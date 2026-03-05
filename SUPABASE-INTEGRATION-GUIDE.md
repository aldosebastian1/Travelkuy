# Panduan Integrasi Supabase untuk TravelKuy

## 📌 Overview

Dokumen ini menjelaskan langkah-langkah untuk mengintegrasikan Supabase sebagai backend untuk platform TravelKuy. Supabase menyediakan database PostgreSQL, authentication, storage, dan real-time subscriptions secara gratis (dengan batasan).

## 🎯 Kebutuhan Backend

1. **Database**: Menyimpan destinasi, bookings, blog posts, inquiries
2. **Authentication**: (Opsional) Untuk admin panel
3. **Storage**: (Opsional) Untuk upload gambar destinasi
4. **Real-time**: (Opsional) Untuk notifikasi booking baru

## 🚀 Setup Supabase

### Step 1: Create Supabase Project

1. Buka [supabase.com](https://supabase.com)
2. Sign up / Login
3. Create New Project
   - Project Name: `travelkuy`
   - Database Password: (simpan dengan aman)
   - Region: Southeast Asia (Singapore) untuk latensi minimal
4. Tunggu project selesai di-setup (~2 menit)

### Step 2: Get API Keys

1. Di dashboard Supabase, buka **Settings** > **API**
2. Copy nilai berikut:
   - `Project URL` (contoh: https://xxxxx.supabase.co)
   - `anon public key` (untuk client-side)
   - `service_role key` (untuk server-side, JANGAN expose ke client!)

### Step 3: Install Supabase Client

```bash
npm install @supabase/supabase-js
```

### Step 4: Setup Environment Variables

Buat file `.env` di root project:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**PENTING**: Tambahkan `.env` ke `.gitignore` agar tidak ter-commit!

## 🗄️ Database Schema

### Create Tables via Supabase SQL Editor

Buka **SQL Editor** di dashboard Supabase dan jalankan script berikut:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Tabel Destinations
create table public.destinations (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  location text not null,
  price numeric not null,
  description text,
  image_url text,
  rating decimal(2,1) default 5.0,
  duration text,
  category text check (category in ('pantai', 'gunung', 'budaya', 'petualangan')),
  highlights jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Tabel Bookings
create table public.bookings (
  id uuid default uuid_generate_v4() primary key,
  destination_id uuid references public.destinations(id) on delete cascade,
  user_name text not null,
  user_email text not null,
  user_phone text,
  travel_date date not null,
  participants integer default 1 check (participants > 0),
  message text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Tabel Blog Posts
create table public.posts (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  excerpt text,
  content text,
  author text not null,
  published_at timestamp with time zone default timezone('utc'::text, now()),
  category text,
  image_url text,
  slug text unique,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Tabel Inquiries (Contact Form)
create table public.inquiries (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text default 'new' check (status in ('new', 'replied', 'closed')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes untuk performa
create index idx_destinations_category on public.destinations(category);
create index idx_bookings_status on public.bookings(status);
create index idx_bookings_destination on public.bookings(destination_id);
create index idx_posts_published on public.posts(published_at desc);
create index idx_inquiries_status on public.inquiries(status);

-- Function untuk auto update timestamp
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers untuk auto update
create trigger update_destinations_updated_at before update on public.destinations
  for each row execute procedure public.update_updated_at_column();

create trigger update_bookings_updated_at before update on public.bookings
  for each row execute procedure public.update_updated_at_column();

create trigger update_posts_updated_at before update on public.posts
  for each row execute procedure public.update_updated_at_column();

create trigger update_inquiries_updated_at before update on public.inquiries
  for each row execute procedure public.update_updated_at_column();
```

### Insert Sample Data

```sql
-- Insert sample destinations
insert into public.destinations (name, location, price, description, image_url, rating, duration, category, highlights) values
('Surga Tersembunyi Bali', 'Bali', 2500000, 'Jelajahi pantai-pantai tersembunyi dan budaya otentik Bali yang jarang dikunjungi turis.', 'https://images.unsplash.com/photo-1724568834522-81eb8e5c048c', 4.8, '3 Hari 2 Malam', 'pantai', '["Pantai Tersembunyi", "Sunset View", "Kuliner Lokal", "Guide Berpengalaman"]'),
('Petualangan Raja Ampat', 'Papua Barat', 8500000, 'Selami keindahan bawah laut terbaik di dunia.', 'https://images.unsplash.com/photo-1701602423122-a72d7489d31d', 5.0, '5 Hari 4 Malam', 'petualangan', '["Snorkeling Premium", "Island Hopping", "Underwater Photography", "Resort Eksklusif"]'),
('Sunrise Bromo Adventure', 'Jawa Timur', 1800000, 'Saksikan keajaiban sunrise dari kawah Bromo yang legendaris.', 'https://images.unsplash.com/photo-1626515400076-832a6143b894', 4.9, '2 Hari 1 Malam', 'gunung', '["Sunrise Viewing", "Jeep Adventure", "Photography Spot", "Camping Option"]');
```

## 💻 Code Implementation

### 1. Create Supabase Client

Buat file `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type definitions
export interface Destination {
  id: string;
  name: string;
  location: string;
  price: number;
  description: string;
  image_url: string;
  rating: number;
  duration: string;
  category: 'pantai' | 'gunung' | 'budaya' | 'petualangan';
  highlights: string[];
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id?: string;
  destination_id: string;
  user_name: string;
  user_email: string;
  user_phone?: string;
  travel_date: string;
  participants: number;
  message?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
}

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status?: 'new' | 'replied' | 'closed';
}
```

### 2. Create API Functions

Buat file `src/lib/api.ts`:

```typescript
import { supabase, Destination, Booking, Inquiry } from './supabase';

// ========== DESTINATIONS ==========

export async function getDestinations() {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Destination[];
}

export async function getDestinationById(id: string) {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Destination;
}

export async function getDestinationsByCategory(category: string) {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .eq('category', category)
    .order('rating', { ascending: false });

  if (error) throw error;
  return data as Destination[];
}

export async function searchDestinations(query: string) {
  const { data, error } = await supabase
    .from('destinations')
    .select('*')
    .or(`name.ilike.%${query}%,location.ilike.%${query}%`);

  if (error) throw error;
  return data as Destination[];
}

// ========== BOOKINGS ==========

export async function createBooking(booking: Booking) {
  const { data, error } = await supabase
    .from('bookings')
    .insert([booking])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select(`
      *,
      destinations (
        name,
        location,
        image_url
      )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

// ========== INQUIRIES ==========

export async function createInquiry(inquiry: Inquiry) {
  const { data, error } = await supabase
    .from('inquiries')
    .insert([inquiry])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// ========== BLOG POSTS ==========

export async function getBlogPosts() {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('published_at', { ascending: false });

  if (error) throw error;
  return data;
}
```

### 3. Update Components

#### Update DestinationsPage.tsx

```typescript
import { useState, useEffect } from 'react';
import { getDestinations, searchDestinations } from '../lib/api';
import type { Destination } from '../lib/supabase';

export function DestinationsPage({ onNavigate }: DestinationsPageProps) {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDestinations() {
      try {
        setLoading(true);
        const data = await getDestinations();
        setDestinations(data);
      } catch (err) {
        setError('Gagal memuat destinasi');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadDestinations();
  }, []);

  // ... rest of component
}
```

#### Update DestinationDetailPage.tsx

```typescript
import { createBooking } from '../lib/api';
import type { Booking } from '../lib/supabase';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const booking: Booking = {
      destination_id: destination.id,
      user_name: formData.name,
      user_email: formData.email,
      user_phone: formData.phone,
      travel_date: formData.travelDate,
      participants: parseInt(formData.participants),
      message: formData.message
    };

    await createBooking(booking);
    toast.success('Booking berhasil! Tim kami akan menghubungi Anda.');
    
    // Reset form
    setFormData({ ... });
  } catch (error) {
    toast.error('Gagal melakukan booking. Silakan coba lagi.');
    console.error(error);
  }
};
```

#### Update ContactPage.tsx

```typescript
import { createInquiry } from '../lib/api';
import type { Inquiry } from '../lib/supabase';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const inquiry: Inquiry = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message
    };

    await createInquiry(inquiry);
    toast.success('Pesan terkirim! Kami akan membalas segera.');
    
    // Reset form
    setFormData({ ... });
  } catch (error) {
    toast.error('Gagal mengirim pesan. Silakan coba lagi.');
    console.error(error);
  }
};
```

## 🔒 Row Level Security (RLS)

Aktifkan RLS untuk keamanan data:

```sql
-- Enable RLS
alter table public.destinations enable row level security;
alter table public.bookings enable row level security;
alter table public.posts enable row level security;
alter table public.inquiries enable row level security;

-- Public read access untuk destinations & posts
create policy "Destinations are viewable by everyone"
  on public.destinations for select
  using (true);

create policy "Posts are viewable by everyone"
  on public.posts for select
  using (true);

-- Public insert access untuk bookings & inquiries
create policy "Anyone can create bookings"
  on public.bookings for insert
  with check (true);

create policy "Anyone can create inquiries"
  on public.inquiries for insert
  with check (true);

-- Admin only untuk view bookings & inquiries (akan dikonfigurasi dengan auth)
```

## 📊 Admin Panel (Future Enhancement)

Untuk admin panel, bisa menggunakan:
1. **Supabase Auth** untuk authentication
2. **Protected routes** dengan role-based access
3. **Dashboard** untuk melihat bookings & inquiries

## 🎯 Testing

```typescript
// Test connection
import { supabase } from './lib/supabase';

async function testConnection() {
  const { data, error } = await supabase
    .from('destinations')
    .select('count');
  
  if (error) {
    console.error('Connection failed:', error);
  } else {
    console.log('Connection successful!', data);
  }
}
```

## 📈 Monitoring

Gunakan Supabase Dashboard untuk:
- **Database**: Monitor query performance
- **API**: Track request count & errors
- **Logs**: Debug issues real-time
- **Usage**: Monitor free tier limits

## 🔄 Migration Path

1. **Phase 1**: Keep mock data, prepare Supabase
2. **Phase 2**: Migrate destinations data
3. **Phase 3**: Implement booking form with Supabase
4. **Phase 4**: Migrate blog posts
5. **Phase 5**: Full production with monitoring

## 💡 Tips

- Free tier Supabase: 500MB database, 1GB file storage, 2GB bandwidth/month
- Use indexes untuk query yang sering digunakan
- Implement caching di client untuk reduce API calls
- Monitor usage di dashboard untuk avoid overage

---

**Ready to integrate?** Follow langkah-langkah di atas secara bertahap!
