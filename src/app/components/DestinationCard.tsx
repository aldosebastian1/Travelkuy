import { MapPin, Clock, Star, Heart, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import type { Destination } from '../data/destinations';

interface DestinationCardProps {
  destination: Destination;
  onSelect: (id: string) => void;
}

export function DestinationCard({ destination, onSelect }: DestinationCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(destination.price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden group cursor-pointer border-none shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white via-white to-muted/30">
        <div className="relative h-64 overflow-hidden">
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
            src={destination.imageUrl}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Badge and Favorite */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg"
            >
              <Star size={14} className="fill-neon-lime text-neon-lime" />
              <span className="font-body font-bold text-sm text-foreground">{destination.rating}</span>
            </motion.div>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setIsFavorite(!isFavorite);
              }}
              className="bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <Heart
                size={18}
                className={`transition-all ${
                  isFavorite
                    ? 'fill-accent text-accent'
                    : 'text-muted-foreground'
                }`}
              />
            </motion.button>
          </div>

          {/* Category Badge */}
          <div className="absolute bottom-4 left-4">
            <span className="bg-gradient-to-r from-primary/90 to-accent/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide shadow-lg">
              {destination.category}
            </span>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <h3 className="font-heading font-bold text-xl mb-2 text-foreground group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent group-hover:bg-clip-text group-hover:text-transparent transition-all">
              {destination.name}
            </h3>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin size={16} className="text-primary" />
              <span className="font-body text-sm">{destination.location}</span>
            </div>
          </div>

          <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
            {destination.description}
          </p>

          <div className="flex items-center gap-2 mb-5 text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground bg-muted px-3 py-1.5 rounded-lg">
              <Clock size={16} />
              <span className="font-body font-medium">{destination.duration}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-border">
            <div>
              <div className="font-body text-xs text-muted-foreground mb-1">Mulai dari</div>
              <div className="font-heading font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {formattedPrice}
              </div>
            </div>
            <Button
              onClick={() => onSelect(destination.id)}
              className="bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/25 text-white group/btn transition-all duration-300"
            >
              <span>Lihat Detail</span>
              <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
