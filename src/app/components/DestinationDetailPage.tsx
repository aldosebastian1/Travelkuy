import { useState } from 'react';
import { motion } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { destinations } from '../data/destinations';
import { DestinationCard } from './DestinationCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from './ui/breadcrumb';
import { MapPin, Clock, Star, Check, Calendar, Users, ArrowLeft, Heart, Share2, ChevronRight, User, MessageSquare, MapPinned } from 'lucide-react';
import { toast } from 'sonner';

interface DestinationDetailPageProps {
  destinationId: string;
  onNavigate: (page: string, destinationId?: string) => void;
}

export function DestinationDetailPage({ destinationId, onNavigate }: DestinationDetailPageProps) {
  const destination = destinations.find((d) => d.id === destinationId);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDate: '',
    participants: '1',
    message: ''
  });
  const [isFavorite, setIsFavorite] = useState(false);

  if (!destination) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading font-bold text-3xl mb-4">
            Destinasi tidak ditemukan
          </h2>
          <Button onClick={() => onNavigate('destinations')} className="bg-gradient-to-r from-primary to-accent">
            Kembali ke Destinasi
          </Button>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(destination.price);

  // Mock gallery images
  const galleryImages = [
    destination.imageUrl,
    'https://images.unsplash.com/photo-1613278103929-b945a707411a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwcmljZSUyMHRlcnJhY2UlMjBncmVlbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzI2ODUxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1698405515602-735084800295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwdGVtcGxlJTIwdHJhZGl0aW9uYWwlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcyNjg1MTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1542007768372-d093cb0ba989?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxpJTIwYmVhY2glMjBzdW5zZXQlMjBvY2VhbnxlbnwxfHx8fDE3NzI2Njc3MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1635013289238-3d3da984b521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwdHJhZGl0aW9uYWwlMjBkYW5jZXIlMjBjdWx0dXJlfGVufDF8fHx8MTc3MjY4NTE1OHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1552301726-af49f3010981?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGp1bmdsZSUyMHdhdGVyZmFsbCUyMG5hdHVyZXxlbnwxfHx8fDE3NzI2ODUxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  ];

  const relatedDestinations = destinations.filter(d => 
    d.id !== destinationId && d.category === destination.category
  ).slice(0, 3);

  const mockReviews = [
    { name: 'Sarah M.', rating: 5, date: '2 minggu lalu', comment: 'Pengalaman yang luar biasa! Guide sangat ramah dan profesional.' },
    { name: 'John D.', rating: 5, date: '1 bulan lalu', comment: 'Destinasinya indah banget, worth it!' },
    { name: 'Lisa K.', rating: 4, date: '2 bulan lalu', comment: 'Sangat recommended untuk yang cari liburan santai!' }
  ];

  const itinerary = [
    { day: 'Day 1', title: 'Arrival & Check-in', activities: ['Welcome drink', 'Check-in hotel', 'City tour', 'Dinner at local restaurant'] },
    { day: 'Day 2', title: 'Main Highlights', activities: ['Breakfast', 'Visit main attractions', 'Lunch', 'Free time', 'Sunset viewing'] },
    { day: 'Day 3', title: 'Departure', activities: ['Breakfast', 'Check-out', 'Shopping time', 'Transfer to airport'] }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Booking berhasil dikirim! Tim kami akan menghubungi Anda segera.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      travelDate: '',
      participants: '1',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-20 bg-background">
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink onClick={() => onNavigate('home')} className="cursor-pointer hover:text-primary">
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink onClick={() => onNavigate('destinations')} className="cursor-pointer hover:text-primary">
                  Destination
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-semibold">{destination.location}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Masonry Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="font-heading font-bold text-3xl mb-6">Masonry Gallery</h2>
          <Masonry columnsCount={3} gutter="1rem">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </Masonry>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {destination.name}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin size={20} className="text-primary" />
                      <span className="font-body">{destination.location}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-neon-lime/20 px-3 py-1.5 rounded-full">
                      <Star size={18} className="fill-neon-lime text-neon-lime" />
                      <span className="font-body font-semibold">{destination.rating}</span>
                    </div>
                  </div>
                  <p className="font-body text-lg text-muted-foreground leading-relaxed">
                    {destination.description}
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="w-12 h-12 bg-muted hover:bg-accent/10 rounded-full flex items-center justify-center transition-colors"
                  >
                    <Heart size={20} className={isFavorite ? 'fill-accent text-accent' : 'text-muted-foreground'} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 bg-muted hover:bg-primary/10 rounded-full flex items-center justify-center transition-colors"
                  >
                    <Share2 size={20} className="text-muted-foreground" />
                  </motion.button>
                </div>
              </div>

              {/* Info Pills */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 rounded-full">
                  <Clock className="text-primary" size={18} />
                  <span className="font-body font-medium">{destination.duration}</span>
                </div>
                <div className="flex items-center gap-2 bg-gradient-to-r from-accent/10 to-neon-lime/10 px-4 py-2 rounded-full">
                  <Users className="text-accent" size={18} />
                  <span className="font-body font-medium capitalize">{destination.category}</span>
                </div>
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-none shadow-lg">
                <div className="flex items-center gap-2 mb-6">
                  {destination.highlights.map((_, i) => i < 4 && (
                    <MapPin key={i} className="text-primary" size={16} />
                  ))}
                  <h3 className="font-heading font-bold text-2xl">Item Highlights</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {destination.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                        <Check className="text-white" size={16} />
                      </div>
                      <span className="font-body text-foreground">{highlight}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Itinerary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-none shadow-lg">
                <h3 className="font-heading font-bold text-2xl mb-6">Itinerary</h3>
                <div className="space-y-6">
                  {itinerary.map((day, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-8 border-l-2 border-primary/30"
                    >
                      <div className="absolute -left-3 top-0 w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </div>
                      <div className="font-heading font-bold text-primary mb-1">{day.day}</div>
                      <div className="font-heading font-semibold text-lg mb-2">{day.title}</div>
                      <ul className="space-y-1">
                        {day.activities.map((activity, i) => (
                          <li key={i} className="flex items-center gap-2 text-muted-foreground text-sm">
                            <ChevronRight size={14} className="text-accent" />
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-none shadow-lg">
                <h3 className="font-heading font-bold text-2xl mb-4">Map Placeholder</h3>
                <div className="w-full h-96 bg-gradient-to-br from-muted via-muted/50 to-muted rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPinned className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Interactive map akan ditampilkan di sini</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 border-none shadow-lg">
                <h3 className="font-heading font-bold text-2xl mb-6">Reviews</h3>
                <div className="space-y-6">
                  {mockReviews.map((review, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4 pb-6 border-b border-border last:border-0"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="text-white" size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="font-heading font-semibold">{review.name}</div>
                          <div className="text-sm text-muted-foreground">{review.date}</div>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-neon-lime text-neon-lime" />
                          ))}
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Related Destinations */}
            {relatedDestinations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="font-heading font-bold text-2xl mb-6">Related Destinations</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedDestinations.map((dest) => (
                    <DestinationCard
                      key={dest.id}
                      destination={dest}
                      onSelect={(id) => onNavigate('destination-detail', id)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column - Sticky Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24"
            >
              <Card className="p-6 border-none shadow-2xl bg-gradient-to-br from-card via-card to-muted/30">
                <div className="text-center mb-6">
                  <div className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 rounded-full mb-3">
                    <span className="text-sm font-semibold text-primary">Sticky Booking Card</span>
                  </div>
                  <div className="font-body text-sm text-muted-foreground mb-2">Only</div>
                  <div className="font-heading font-bold text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-1">
                    Rp {(destination.price / 1000).toFixed(0)}K
                  </div>
                  <div className="font-body text-sm text-muted-foreground">/guest</div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-foreground">Who / Guest</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Full name"
                      className="bg-muted/50 border-border"
                    />
                  </div>

                  <div>
                    <Label htmlFor="travelDate" className="text-foreground">Date / Guest</Label>
                    <Input
                      id="travelDate"
                      name="travelDate"
                      type="date"
                      value={formData.travelDate}
                      onChange={handleChange}
                      required
                      className="bg-muted/50 border-border"
                    />
                  </div>

                  <div>
                    <Label htmlFor="participants" className="text-foreground">Guests</Label>
                    <Input
                      id="participants"
                      name="participants"
                      type="number"
                      min="1"
                      value={formData.participants}
                      onChange={handleChange}
                      required
                      className="bg-muted/50 border-border"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/30 text-white py-6 text-lg font-bold transition-all duration-300 hover:scale-105"
                  >
                    BOOK NOW
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-2 border-border hover:bg-muted transition-all"
                  >
                    <Heart size={18} className="mr-2" />
                    Wishlist
                  </Button>

                  <p className="text-xs text-muted-foreground text-center leading-relaxed">
                    Dengan melakukan booking, Anda menyetujui syarat dan ketentuan kami
                  </p>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
