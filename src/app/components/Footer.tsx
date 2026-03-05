import { Plane, Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <footer className="relative bg-gradient-to-br from-deep-blue via-primary to-deep-blue text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-neon-lime rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-12 border border-white/20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-heading font-bold text-2xl md:text-3xl mb-3">
                Newsletter Sign-up
              </h3>
              <p className="text-white/80 font-body">
                Dapatkan update destinasi baru, promo spesial, dan tips perjalanan langsung ke inbox kamu!
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/20 backdrop-blur-sm border-white/30 text-white placeholder:text-white/60 h-12 rounded-xl"
                required
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-accent to-neon-lime hover:shadow-xl hover:shadow-accent/30 text-foreground font-bold px-6 rounded-xl"
              >
                <Send size={18} />
              </Button>
            </form>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-neon-lime rounded-2xl blur-md"></div>
                <div className="relative w-12 h-12 bg-gradient-to-br from-accent via-neon-lime to-accent rounded-2xl flex items-center justify-center">
                  <Plane className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="font-heading font-bold text-2xl">TravelKuy</span>
            </div>
            <p className="text-sm text-white/80 font-body mb-6 leading-relaxed">
              Eksplorasi Autentik dengan Harga Transparan. Wujudkan impian liburanmu bersama kami!
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, label: 'Facebook' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-accent hover:to-neon-lime transition-all border border-white/20"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-1"
          >
            <h3 className="font-heading font-bold text-lg mb-6">About</h3>
            <ul className="space-y-3 font-body text-sm">
              {['About', 'News', 'Pricing', 'Reward', 'Social'].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-white/80 hover:text-neon-lime transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-white/60 rounded-full group-hover:bg-neon-lime transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-1"
          >
            <h3 className="font-heading font-bold text-lg mb-6">Links</h3>
            <ul className="space-y-3 font-body text-sm">
              {['Paket Wisata', 'Custom Trip', 'Open Trip', 'Private Tour', 'Blog'].map((item, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-white/80 hover:text-neon-lime transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-white/60 rounded-full group-hover:bg-neon-lime transition-colors"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-1"
          >
            <h3 className="font-heading font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4 font-body text-sm">
              <li className="flex items-start gap-3 text-white/80">
                <div className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                  <MapPin size={14} />
                </div>
                <span className="leading-relaxed">Jl. Raya Ubud No. 123, Bali, Indonesia</span>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <div className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Phone size={14} />
                </div>
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <div className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Mail size={14} />
                </div>
                <span>info@travelkuy.com</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/70 font-body text-center md:text-left">
              &copy; 2026 TravelKuy. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm font-body">
              <a href="#" className="text-white/70 hover:text-neon-lime transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/70 hover:text-neon-lime transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
