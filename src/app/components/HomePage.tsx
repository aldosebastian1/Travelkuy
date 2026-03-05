import { Hero } from './Hero';
import { DestinationCard } from './DestinationCard';
import { destinations } from '../data/destinations';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Clock, Award, Users, Sparkles, Target, HeartHandshake } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string, destinationId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredDestinations = destinations.slice(0, 3);
  const specialOffers = destinations.slice(3, 5);

  const whyUs = [
    {
      icon: Shield,
      title: 'Harga Transparan',
      desc: 'Tidak ada biaya tersembunyi, semua sudah termasuk',
      gradient: 'from-primary to-accent'
    },
    {
      icon: Award,
      title: 'Pengalaman Autentik',
      desc: 'Destinasi lokal yang jarang dikunjungi turis',
      gradient: 'from-accent to-neon-lime'
    },
    {
      icon: Clock,
      title: 'Fast Response',
      desc: 'Layanan pelanggan siap membantu 24/7',
      gradient: 'from-neon-lime to-primary'
    },
    {
      icon: Users,
      title: 'Guide Berpengalaman',
      desc: 'Dipandu oleh local guide yang ramah',
      gradient: 'from-primary to-accent'
    }
  ];

  const testimonials = [
    {
      name: 'Andi Saputra',
      role: 'Budget Backpacker',
      image: 'https://images.unsplash.com/photo-1582826310241-0cd9cc92dbb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGFzaWFuJTIwdHJhdmVsZXJzJTIwZ3JvdXAlMjBmcmllbmRzJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjY4NTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Trip ke Raja Ampat bareng TravelKuy luar biasa! Harganya reasonable dan guide-nya sangat membantu. Recommended banget!',
      rating: 5
    },
    {
      name: 'Sari Puspita',
      role: 'Urban Professional',
      image: 'https://images.unsplash.com/photo-1622725974115-9f6d78ad8484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwdHJhdmVsJTIwc3Vuc2V0JTIwd2FuZGVybHVzdHxlbnwxfHx8fDE3NzI2ODUwMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Pelayanan cepat dan profesional. Sempat ada kendala di perjalanan tapi langsung ditangani dengan baik. Thank you TravelKuy!',
      rating: 5
    },
    {
      name: 'Budi & Maya',
      role: 'Family Traveler',
      image: 'https://images.unsplash.com/photo-1771813731063-4b95d9b60c42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMGNvdXBsZSUyMHRyYXZlbGluZyUyMGhhcHB5JTIwc2VsZmllfGVufDF8fHx8MTc3MjY4NTAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
      text: 'Destinasinya unik-unik dan jauh dari keramaian. Akhirnya bisa liburan yang beneran nyantai dan menikmati alam!',
      rating: 5
    }
  ];

  return (
    <div className="overflow-hidden">
      <Hero onNavigate={onNavigate} />

      {/* Why Choose Us */}
      <section className="relative py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-2 rounded-full mb-6"
            >
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold">
                ✨ Kenapa Memilih Kami
              </span>
            </motion.span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Perjalanan Impian Dimulai Dari Sini
              </span>
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Kami berkomitmen memberikan pengalaman perjalanan terbaik dengan harga yang transparan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-card border border-border/50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all">
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                    <item.icon className="text-white" size={32} />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3 text-foreground">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-2 rounded-full mb-6"
              >
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold">
                  🏖️ Popular Soli Ho
                </span>
              </motion.span>
              <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                Destinasi Populer
              </h2>
              <p className="font-body text-lg text-muted-foreground">
                Jelajahi destinasi favorit para traveler
              </p>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mt-6 md:mt-0"
            >
              <Button
                onClick={() => onNavigate('destinations')}
                variant="outline"
                className="group border-2 border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-all"
              >
                Lihat Semua
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onSelect={(id) => onNavigate('destination-detail', id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-24 bg-gradient-to-br from-primary via-accent to-primary relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-lime rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6"
            >
              <span className="text-white font-semibold">
                🔥 Penawaran Spesial
              </span>
            </motion.span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-4">
              Promo Menarik Bulan Ini
            </h2>
            <p className="font-body text-lg text-white/90 max-w-2xl mx-auto">
              Dapatkan diskon hingga 30% untuk destinasi pilihan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specialOffers.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="relative group cursor-pointer"
                onClick={() => onNavigate('destination-detail', destination.id)}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-white via-neon-lime to-white rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
                  <div className="relative h-72">
                    <img
                      src={destination.imageUrl}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 right-4 bg-neon-lime text-foreground px-4 py-2 rounded-full font-bold shadow-lg">
                      Rp {(destination.price / 1000).toFixed(0)}K
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-heading font-bold text-2xl text-white mb-2">
                        {destination.name}
                      </h3>
                      <p className="text-white/90 text-sm line-clamp-2">
                        {destination.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-2 rounded-full mb-6"
            >
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold">
                💬 Kata Mereka
              </span>
            </motion.span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Pengalaman Nyata Para Traveler
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Lihat apa kata mereka tentang petualangan bersama TravelKuy
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-card border border-border/50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-neon-lime text-xl">★</span>
                    ))}
                  </div>
                  <p className="font-body text-muted-foreground mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-foreground">{testimonial.name}</div>
                      <div className="font-body text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-lime rounded-full blur-3xl animate-pulse" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <Sparkles className="w-16 h-16 text-neon-lime mx-auto mb-6" />
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">
            Siap Memulai Petualangan?
          </h2>
          <p className="font-body text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Jangan tunggu lagi, wujudkan impian liburanmu sekarang! Ribuan destinasi menanti untuk dijelajahi.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => onNavigate('destinations')}
              size="lg"
              className="bg-white text-primary hover:bg-neon-lime hover:text-foreground px-12 py-7 text-lg font-bold shadow-2xl shadow-black/20 transition-all"
            >
              Jelajahi Destinasi
              <ArrowRight size={24} className="ml-3" />
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
