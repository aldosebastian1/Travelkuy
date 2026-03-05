import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { destinations, categories } from '../data/destinations';
import { DestinationCard } from './DestinationCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, SlidersHorizontal, MapPin, TrendingUp, X } from 'lucide-react';

interface DestinationsPageProps {
  onNavigate: (page: string, destinationId?: string) => void;
}

export function DestinationsPage({ onNavigate }: DestinationsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<'all' | 'budget' | 'medium' | 'premium'>('all');

  const filteredDestinations = destinations.filter((destination) => {
    const matchesCategory = selectedCategory === 'semua' || destination.category === selectedCategory;
    const matchesSearch = destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesPrice = true;
    if (priceRange === 'budget') {
      matchesPrice = destination.price < 3000000;
    } else if (priceRange === 'medium') {
      matchesPrice = destination.price >= 3000000 && destination.price < 6000000;
    } else if (priceRange === 'premium') {
      matchesPrice = destination.price >= 6000000;
    }

    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="pt-20">
      {/* Compact Header */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542909359-544eb870c007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjB0cmF2ZWwlMjBtYXAlMjBjb21wYXNzJTIwdmludGFnZSUyMGV4cGxvcmVyfGVufDF8fHx8MTc3MjY4NTExNHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Destinations"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/80 to-primary/90" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-white/30"
          >
            <span className="text-white font-semibold">🗺️ Eksplorasi Indonesia</span>
          </motion.span>
          <h1 className="font-heading font-bold text-5xl md:text-6xl text-white mb-6">
            Jelajahi Destinasi
          </h1>
          <p className="font-body text-xl text-white/90 max-w-2xl mx-auto">
            Temukan destinasi impianmu dari berbagai pilihan paket wisata terbaik
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          {/* Search Bar */}
          <div className="relative group max-w-2xl mx-auto mb-8">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="relative flex gap-3 bg-white rounded-2xl p-3 shadow-xl">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="text"
                  placeholder="Cari destinasi atau lokasi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 border-none bg-muted/50 rounded-xl"
                />
              </div>
              {searchQuery && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  onClick={() => setSearchQuery('')}
                  className="w-12 h-12 flex items-center justify-center bg-muted hover:bg-muted-foreground/10 rounded-xl transition-colors"
                >
                  <X size={20} className="text-muted-foreground" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-primary" size={20} />
              <span className="font-heading font-semibold text-lg">Kategori</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <motion.button
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative px-6 py-3 rounded-full font-medium transition-all ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/30'
                      : 'bg-muted text-muted-foreground hover:bg-muted-foreground/10'
                  }`}
                >
                  {selectedCategory === category.id && (
                    <motion.div
                      layoutId="categoryBg"
                      className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full"
                      style={{ zIndex: -1 }}
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="text-primary" size={20} />
              <span className="font-heading font-semibold text-lg">Harga</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'all', label: 'Semua Harga', icon: '💰' },
                { id: 'budget', label: '< 3 Juta', icon: '💵' },
                { id: 'medium', label: '3 - 6 Juta', icon: '💴' },
                { id: 'premium', label: '> 6 Juta', icon: '💎' }
              ].map((price, index) => (
                <motion.button
                  key={price.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPriceRange(price.id as any)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    priceRange === price.id
                      ? 'bg-gradient-to-r from-accent to-neon-lime text-foreground shadow-lg shadow-accent/30'
                      : 'bg-muted text-muted-foreground hover:bg-muted-foreground/10'
                  }`}
                >
                  <span className="mr-2">{price.icon}</span>
                  {price.label}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full" />
            <p className="font-body text-muted-foreground">
              Menampilkan{' '}
              <span className="font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-xl">
                {filteredDestinations.length}
              </span>{' '}
              destinasi
            </p>
          </div>
        </motion.div>

        {/* Destination Grid */}
        <AnimatePresence mode="wait">
          {filteredDestinations.length > 0 ? (
            <motion.div
              key="destinations-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredDestinations.map((destination, index) => (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <DestinationCard
                    destination={destination}
                    onSelect={(id) => onNavigate('destination-detail', id)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center py-24"
            >
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-3 text-foreground">
                  Tidak Ada Hasil
                </h3>
                <p className="font-body text-muted-foreground mb-6">
                  Tidak ada destinasi yang sesuai dengan kriteria pencarian. Coba ubah filter atau kata kunci pencarian.
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory('semua');
                    setSearchQuery('');
                    setPriceRange('all');
                  }}
                  className="bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/30"
                >
                  Reset Filter
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
