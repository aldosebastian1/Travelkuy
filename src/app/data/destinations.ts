export interface Destination {
  id: string;
  name: string;
  location: string;
  price: number;
  description: string;
  imageUrl: string;
  rating: number;
  duration: string;
  category: string;
  highlights: string[];
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Surga Tersembunyi Bali',
    location: 'Bali',
    price: 2500000,
    description: 'Jelajahi pantai-pantai tersembunyi dan budaya otentik Bali yang jarang dikunjungi turis. Nikmati sunset di tepi pantai sambil menikmati kuliner lokal.',
    imageUrl: 'https://images.unsplash.com/photo-1724568834522-81eb8e5c048c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwYmVhY2glMjBzdW5zZXQlMjB0cm9waWNhbHxlbnwxfHx8fDE3NzI2ODQxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    duration: '3 Hari 2 Malam',
    category: 'pantai',
    highlights: ['Pantai Tersembunyi', 'Sunset View', 'Kuliner Lokal', 'Guide Berpengalaman']
  },
  {
    id: '2',
    name: 'Petualangan Raja Ampat',
    location: 'Papua Barat',
    price: 8500000,
    description: 'Selami keindahan bawah laut terbaik di dunia. Raja Ampat menawarkan biodiversitas laut yang luar biasa dengan pemandangan pulau karst yang menakjubkan.',
    imageUrl: 'https://images.unsplash.com/photo-1701602423122-a72d7489d31d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSYWphJTIwQW1wYXQlMjBkaXZpbmclMjB1bmRlcndhdGVyfGVufDF8fHx8MTc3MjY4NDExMXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    duration: '5 Hari 4 Malam',
    category: 'petualangan',
    highlights: ['Snorkeling Premium', 'Island Hopping', 'Underwater Photography', 'Resort Eksklusif']
  },
  {
    id: '3',
    name: 'Sunrise Bromo Adventure',
    location: 'Jawa Timur',
    price: 1800000,
    description: 'Saksikan keajaiban sunrise dari kawah Bromo yang legendaris. Pengalaman mendaki yang tak terlupakan dengan pemandangan lautan pasir.',
    imageUrl: 'https://images.unsplash.com/photo-1626515400076-832a6143b894?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCcm9tbyUyMHZvbGNhbm8lMjBzdW5yaXNlJTIwSW5kb25lc2lhfGVufDF8fHx8MTc3MjY4NDExMXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    duration: '2 Hari 1 Malam',
    category: 'gunung',
    highlights: ['Sunrise Viewing', 'Jeep Adventure', 'Photography Spot', 'Camping Option']
  },
  {
    id: '4',
    name: 'Ekspedisi Komodo',
    location: 'Nusa Tenggara Timur',
    price: 6500000,
    description: 'Bertemu langsung dengan komodo di habitat aslinya. Jelajahi pulau-pulau eksotis dengan pantai pink yang memukau.',
    imageUrl: 'https://images.unsplash.com/photo-1567086150024-b6db5e6ec867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLb21vZG8lMjBkcmFnb24lMjBpc2xhbmR8ZW58MXx8fHwxNzcyNjg0MTEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    duration: '4 Hari 3 Malam',
    category: 'petualangan',
    highlights: ['Komodo Trekking', 'Pink Beach', 'Snorkeling', 'Boat Trip']
  },
  {
    id: '5',
    name: 'Ubud Cultural Journey',
    location: 'Ubud, Bali',
    price: 2200000,
    description: 'Rasakan kehidupan spiritual Bali di Ubud. Kunjungi sawah terasering, pura-pura kuno, dan saksikan pertunjukan tari tradisional.',
    imageUrl: 'https://images.unsplash.com/photo-1656247203824-3d6f99461ba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVYnVkJTIwcmljZSUyMHRlcnJhY2VzJTIwQmFsaXxlbnwxfHx8fDE3NzI2ODQxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.6,
    duration: '3 Hari 2 Malam',
    category: 'budaya',
    highlights: ['Rice Terraces', 'Temple Tour', 'Traditional Dance', 'Art Workshop']
  },
  {
    id: '6',
    name: 'Borobudur Heritage Tour',
    location: 'Yogyakarta',
    price: 1500000,
    description: 'Kunjungi warisan dunia UNESCO. Saksikan sunrise dari candi Buddha terbesar di dunia dan eksplorasi kekayaan budaya Jawa.',
    imageUrl: 'https://images.unsplash.com/photo-1702437595734-61abad4b3e11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCb3JvYnVkdXIlMjB0ZW1wbGUlMjBKYXZhfGVufDF8fHx8MTc3MjY4NDExM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    duration: '2 Hari 1 Malam',
    category: 'budaya',
    highlights: ['Sunrise Tour', 'UNESCO Site', 'Batik Workshop', 'Local Cuisine']
  },
  {
    id: '7',
    name: 'Lombok Beach Escape',
    location: 'Lombok',
    price: 3200000,
    description: 'Nikmati ketenangan pantai Lombok yang masih alami. Sempurna untuk yang mencari relaksasi dan keindahan alam tropis.',
    imageUrl: 'https://images.unsplash.com/photo-1735094365748-07b16a185749?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMb21ib2slMjBiZWFjaCUyMHRyb3BpY2FsJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzcyNjg0MTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    duration: '4 Hari 3 Malam',
    category: 'pantai',
    highlights: ['Beach Hopping', 'Water Sports', 'Sunset Cruise', 'Beach Resort']
  },
  {
    id: '8',
    name: 'Yogyakarta Heritage',
    location: 'Yogyakarta',
    price: 1900000,
    description: 'Jelajahi kota budaya Yogyakarta. Dari kraton kerajaan hingga kuliner khas, rasakan kehangatan budaya Jawa yang otentik.',
    imageUrl: 'https://images.unsplash.com/photo-1599819548353-2c32ed28cd6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxZb2d5YWthcnRhJTIwY3VsdHVyZSUyMEphdmElMjBJbmRvbmVzaWF8ZW58MXx8fHwxNzcyNjg0MTEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.5,
    duration: '3 Hari 2 Malam',
    category: 'budaya',
    highlights: ['Kraton Tour', 'Prambanan Temple', 'Street Food', 'Batik Shopping']
  }
];

export const categories = [
  { id: 'semua', label: 'Semua Destinasi' },
  { id: 'pantai', label: 'Pantai' },
  { id: 'gunung', label: 'Gunung' },
  { id: 'budaya', label: 'Budaya' },
  { id: 'petualangan', label: 'Petualangan' }
];
