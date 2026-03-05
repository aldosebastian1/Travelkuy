export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  category: string;
  imageUrl: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '5 Tempat Tersembunyi di Ubud yang Wajib Dikunjungi',
    excerpt: 'Ubud bukan hanya tentang Monkey Forest. Temukan 5 destinasi tersembunyi yang akan membuat perjalanan Anda lebih berkesan.',
    content: 'Konten blog lengkap akan ditampilkan di sini...',
    author: 'Andi Wijaya',
    publishedAt: '2026-02-15',
    category: 'Panduan Wisata',
    imageUrl: 'https://images.unsplash.com/photo-1656247203824-3d6f99461ba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVYnVkJTIwcmljZSUyMHRlcnJhY2VzJTIwQmFsaXxlbnwxfHx8fDE3NzI2ODQxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '2',
    title: 'Tips Hemat Traveling ke Raja Ampat',
    excerpt: 'Raja Ampat tidak harus mahal! Simak tips dan trik untuk menjelajahi surga diving dengan budget terbatas.',
    content: 'Konten blog lengkap akan ditampilkan di sini...',
    author: 'Sarah Pratiwi',
    publishedAt: '2026-02-10',
    category: 'Tips Travel',
    imageUrl: 'https://images.unsplash.com/photo-1701602423122-a72d7489d31d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSYWphJTIwQW1wYXQlMjBkaXZpbmclMjB1bmRlcndhdGVyfGVufDF8fHx8MTc3MjY4NDExMXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '3',
    title: 'Pengalaman Mendaki Bromo: Panduan Lengkap',
    excerpt: 'Persiapkan diri Anda untuk petualangan sunrise di Bromo dengan panduan lengkap ini.',
    content: 'Konten blog lengkap akan ditampilkan di sini...',
    author: 'Budi Santoso',
    publishedAt: '2026-02-05',
    category: 'Petualangan',
    imageUrl: 'https://images.unsplash.com/photo-1626515400076-832a6143b894?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCcm9tbyUyMHZvbGNhbm8lMjBzdW5yaXNlJTIwSW5kb25lc2lhfGVufDF8fHx8MTc3MjY4NDExMXww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];
