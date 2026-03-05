import { useState } from 'react';
import { Search, MapPin, Calendar, Sparkles, Shield, Award, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const features = [
    { icon: Sparkles, label: 'Best Price', desc: 'Harga Terbaik' },
    { icon: Shield, label: 'Secure Booking', desc: 'Pembayaran Aman' },
    { icon: Clock, label: '24/7 Service', desc: 'Dukungan 24/7' }
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1760548759053-eae675d30efe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2UlMjBjcnlzdGFsJTIwY2xlYXIlMjB3YXRlciUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNzcyNjg0OTU1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hero Background"
          className="w-full h-full object-cover scale-105 animate-[zoom_20s_ease-in-out_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/70 to-primary/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-transparent via-transparent to-black/30" />
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-32 left-10 w-20 h-20 bg-neon-lime/20 rounded-full blur-2xl"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-32 right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 shadow-lg">
              <span className="text-white/90 text-sm font-medium">
                ✨ Eksplorasi Autentik dengan Harga Transparan
              </span>
            </div>
          </motion.div>

          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            Jelajahi Dunia,
            <br />
            <span className="bg-gradient-to-r from-white via-neon-lime to-white bg-clip-text text-transparent">
              Temukan Dirimu
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-body text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Paket perjalanan terkurasi ke destinasi tersembunyi dengan harga yang masuk akal
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="relative group max-w-3xl mx-auto mb-8"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-white via-neon-lime to-white rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60" size={20} />
                  <Input
                    type="text"
                    placeholder="Where to?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 border-none bg-muted/50 rounded-xl text-lg placeholder:text-muted-foreground/60"
                  />
                </div>
                <div className="flex-1 relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60" size={20} />
                  <Input
                    type="text"
                    placeholder="Dates"
                    className="pl-12 h-14 border-none bg-muted/50 rounded-xl text-lg placeholder:text-muted-foreground/60"
                  />
                </div>
                <Button
                  onClick={() => onNavigate('destinations')}
                  className="h-14 px-8 bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/30 text-white rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Search size={20} className="mr-2" />
                  <span className="font-semibold">Search</span>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all">
                  <feature.icon className="w-8 h-8 text-neon-lime mx-auto mb-3" />
                  <div className="text-white font-semibold text-lg mb-1">{feature.label}</div>
                  <div className="text-white/70 text-sm">{feature.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: '500+', label: 'Destinasi' },
              { value: '10K+', label: 'Traveler' },
              { value: '4.9', label: 'Rating' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="text-white"
              >
                <div className="font-heading font-bold text-4xl md:text-5xl bg-gradient-to-r from-white to-neon-lime bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="font-body text-sm md:text-base mt-2 text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 1.5 },
          y: { repeat: Infinity, duration: 2 }
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1.5 h-2 bg-white/80 rounded-full mt-2" />
        </div>
      </motion.div>
    </div>
  );
}
