import { motion } from 'motion/react';
import { blogPosts } from '../data/blog';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Calendar, User, ArrowRight, BookOpen, TrendingUp } from 'lucide-react';

interface BlogPageProps {
  onNavigate: (page: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  return (
    <div className="pt-20 bg-background">
      {/* Header */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1672094272561-3d4e3685a3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBibG9nJTIwd3JpdGluZyUyMGxhcHRvcCUyMGNvZmZlZSUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3NzI2ODUyMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Blog"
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
            <span className="text-white font-semibold">📝 Blog & Travel Tips</span>
          </motion.span>
          <h1 className="font-heading font-bold text-5xl md:text-6xl text-white mb-6">
            Blog & Tips Travel
          </h1>
          <p className="font-body text-xl text-white/90 max-w-2xl mx-auto">
            Temukan inspirasi, tips, dan panduan perjalanan untuk petualangan Anda berikutnya
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <TrendingUp className="text-primary" size={24} />
            <h2 className="font-heading font-bold text-3xl">Article Indonesia</h2>
          </div>
          <Card className="overflow-hidden border-none shadow-2xl bg-gradient-to-br from-card via-card to-muted/30">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="h-96 lg:h-auto overflow-hidden"
              >
                <img
                  src={blogPosts[0].imageUrl}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
              </motion.div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-block px-4 py-2 bg-gradient-to-r from-accent/20 to-neon-lime/20 backdrop-blur-sm rounded-full mb-6 w-fit"
                >
                  <span className="bg-gradient-to-r from-accent to-neon-lime bg-clip-text text-transparent font-semibold">
                    {blogPosts[0].category}
                  </span>
                </motion.div>
                <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                  {blogPosts[0].title}
                </h2>
                <p className="font-body text-muted-foreground mb-6 leading-relaxed text-lg">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <User size={14} className="text-white" />
                    </div>
                    <span className="font-body font-medium">{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary" />
                    <span className="font-body">
                      {new Date(blogPosts[0].publishedAt).toLocaleDateString('id-ID', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
                <Button className="bg-gradient-to-r from-primary to-accent hover:shadow-xl hover:shadow-primary/30 text-white w-fit px-8 group">
                  Baca Selengkapnya
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Blog Grid */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="text-primary" size={24} />
            <h2 className="font-heading font-bold text-3xl">Latest Articles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                  <div className="h-56 overflow-hidden relative group">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-primary/90 to-accent/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-xl mb-3 hover:bg-gradient-to-r hover:from-primary hover:to-accent hover:bg-clip-text hover:text-transparent transition-all cursor-pointer">
                      {post.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-3 leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                      <div className="flex items-center gap-2">
                        <User size={14} />
                        <span className="font-body">{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={14} />
                        <span className="font-body">
                          {new Date(post.publishedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full border-2 border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-all group">
                      <span>Baca Artikel</span>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-12 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-lime rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6"
            >
              <BookOpen className="w-10 h-10 text-white" />
            </motion.div>
            <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Dapatkan Tips Travel Terbaru
            </h3>
            <p className="font-body text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Subscribe newsletter kami dan dapatkan tips, promo, dan inspirasi perjalanan langsung ke inbox Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-xl font-body focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/95 backdrop-blur-sm"
              />
              <Button className="bg-white text-primary hover:bg-neon-lime hover:text-foreground px-8 py-4 font-bold transition-all hover:scale-105">
                Subscribe
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
