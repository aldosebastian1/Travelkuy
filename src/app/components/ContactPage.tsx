import { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { MapPin, Phone, Mail, Clock, Send, HelpCircle, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Pesan Anda berhasil terkirim! Kami akan menghubungi Anda segera.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat Kantor',
      content: 'Jl. Raya Ubud No. 123\nUbud, Gianyar\nBali 80571, Indonesia',
      gradient: 'from-primary to-accent'
    },
    {
      icon: Phone,
      title: 'Telepon',
      content: '+62 812-3456-7890\n+62 361-123456',
      gradient: 'from-accent to-neon-lime'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@travelkuy.com\nbooking@travelkuy.com',
      gradient: 'from-neon-lime to-primary'
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      content: 'Senin - Jumat: 09:00 - 18:00\nSabtu: 09:00 - 15:00\nMinggu: Tutup',
      gradient: 'from-primary to-accent'
    }
  ];

  const faqs = [
    {
      question: 'Bagaimana cara melakukan booking?',
      answer: 'Anda dapat melakukan booking melalui website dengan memilih destinasi, mengisi form booking, atau menghubungi customer service kami langsung via WhatsApp atau telepon.'
    },
    {
      question: 'Apakah harga sudah termasuk semua biaya?',
      answer: 'Ya, harga yang tertera sudah termasuk transportasi, akomodasi, makan, tour guide, dan tiket wisata. Transparansi harga adalah komitmen kami.'
    },
    {
      question: 'Bagaimana kebijakan pembatalan?',
      answer: 'Pembatalan dapat dilakukan minimal 7 hari sebelum keberangkatan dengan pengembalian 50%. Hubungi kami untuk detail lebih lanjut.'
    },
    {
      question: 'Apakah bisa custom itinerary?',
      answer: 'Tentu! Kami menyediakan layanan custom trip sesuai preferensi Anda. Hubungi tim kami untuk konsultasi gratis.'
    }
  ];

  return (
    <div className="pt-20 bg-background">
      {/* Header */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1692133226337-55e513450a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwdXMlMjBvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MjY4NTI4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Contact"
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
            <span className="text-white font-semibold">💬 Get In Touch</span>
          </motion.span>
          <h1 className="font-heading font-bold text-5xl md:text-6xl text-white mb-6">
            Hubungi Kami
          </h1>
          <p className="font-body text-xl text-white/90 max-w-2xl mx-auto">
            Punya pertanyaan? Tim kami siap membantu Anda merencanakan perjalanan impian
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <Card className="p-6 border-none shadow-lg hover:shadow-2xl transition-all">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${info.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <info.icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-lg mb-2">
                        {info.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
                        {info.content}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-8 lg:p-12 border-none shadow-2xl bg-gradient-to-br from-card via-card to-muted/30">
                <div className="flex items-center gap-3 mb-8">
                  <MessageSquare className="text-primary" size={28} />
                  <h2 className="font-heading font-bold text-3xl">
                    Kirim Pesan
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Label htmlFor="name" className="text-foreground font-semibold">Nama Lengkap *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="mt-2 h-12 bg-muted/50 border-border"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Label htmlFor="email" className="text-foreground font-semibold">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="mt-2 h-12 bg-muted/50 border-border"
                      />
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <Label htmlFor="phone" className="text-foreground font-semibold">No. Telepon *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="08123456789"
                        className="mt-2 h-12 bg-muted/50 border-border"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Label htmlFor="subject" className="text-foreground font-semibold">Subjek *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="Perihal pesan Anda"
                        className="mt-2 h-12 bg-muted/50 border-border"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Label htmlFor="message" className="text-foreground font-semibold">Pesan *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tuliskan pesan Anda di sini..."
                      rows={6}
                      className="mt-2 bg-muted/50 border-border resize-none"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      type="submit"
                      className="w-full md:w-auto bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:shadow-primary/30 text-white px-12 py-6 text-lg font-bold transition-all"
                    >
                      <Send size={20} className="mr-2" />
                      Kirim Pesan
                    </Button>
                  </motion.div>
                </form>
              </Card>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card className="mt-8 p-0 overflow-hidden border-none shadow-lg">
                <div className="h-96 bg-gradient-to-br from-muted via-muted/50 to-muted rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-4 text-primary" size={64} />
                    <p className="font-body text-muted-foreground text-lg">
                      Interactive map akan ditampilkan di sini
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-gradient-to-r from-primary/10 to-accent/10 px-6 py-2 rounded-full mb-6"
            >
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-semibold">
                ❓ FAQ
              </span>
            </motion.span>
            <h2 className="font-heading font-bold text-4xl mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Pertanyaan Umum
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan yang sering diajukan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 border-none shadow-lg hover:shadow-2xl transition-all h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="text-white" size={20} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-bold text-lg mb-3">
                        {faq.question}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
