import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Blog() {
  const articles = [
    {
      category: 'Technology',
      title: 'How AI is Revolutionizing Crop Disease Detection in Africa',
      excerpt: 'Discover how computer vision and machine learning are helping farmers identify diseases before they spread.',
      date: 'May 15, 2024',
      readTime: '5 min read',
      image: '🔬',
    },
    {
      category: 'Success Story',
      title: 'From 2 Hectares to 20: A Rwandan Farmer\'s Journey',
      excerpt: 'Meet Jean Baptiste, who used our platform to scale his coffee farm and increase income by 300%.',
      date: 'May 10, 2024',
      readTime: '8 min read',
      image: '☕',
    },
    {
      category: 'Agriculture',
      title: 'Best Practices for Maize Farming in East Africa',
      excerpt: 'Expert tips on soil preparation, planting schedules, and pest management for optimal maize yields.',
      date: 'May 5, 2024',
      readTime: '6 min read',
      image: '🌽',
    },
    {
      category: 'Climate',
      title: 'Adapting to Climate Change: Smart Irrigation Techniques',
      excerpt: 'Learn how to conserve water and maintain productivity during unpredictable weather patterns.',
      date: 'April 28, 2024',
      readTime: '7 min read',
      image: '💧',
    },
    {
      category: 'Market',
      title: 'Understanding Fair Trade Certification for Small Farmers',
      excerpt: 'A comprehensive guide to accessing premium markets through certification programs.',
      date: 'April 20, 2024',
      readTime: '10 min read',
      image: '🏆',
    },
    {
      category: 'Technology',
      title: 'The Future of Agriculture: IoT Sensors and Precision Farming',
      excerpt: 'Explore how Internet of Things devices are transforming farm management in Africa.',
      date: 'April 15, 2024',
      readTime: '6 min read',
      image: '📡',
    },
  ];

  const categories = ['All', 'Technology', 'Success Story', 'Agriculture', 'Climate', 'Market'];

  return (
    <>
      <Head>
        <title>Blog - Imbuto Digital AgriTech</title>
        <meta name="description" content="Latest insights on agriculture and technology" />
        <meta property="og:title" content="Blog & Resources - Imbuto Digital" />
        <meta property="og:description" content="Agricultural tips, technology updates, and success stories from farmers across Africa." />
        <meta property="og:image" content="/images/logo.png" />
      </Head>

      <Navbar />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Insights & Stories
            </h1>
            <p className="text-xl text-soft/80 max-w-3xl mx-auto">
              Agricultural tips, technology updates, and success stories from farmers across Africa.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((cat, i) => (
              <button
                key={i}
                className="px-6 py-2 glass rounded-full hover:bg-electric/20 transition-all"
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="glass rounded-2xl overflow-hidden cursor-pointer"
              >
                <div className="h-48 bg-gradient-to-br from-forest to-electric flex items-center justify-center text-8xl">
                  {article.image}
                </div>
                <div className="p-6">
                  <div className="text-electric text-sm font-semibold mb-2">{article.category}</div>
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">{article.title}</h3>
                  <p className="text-soft/70 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-soft/60 text-xs">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Newsletter CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Never Miss an Update</h2>
            <p className="text-soft/70 mb-6">
              Get weekly insights on agriculture, technology, and success stories delivered to your inbox.
            </p>
            <form className="max-w-md mx-auto flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none"
              />
              <button className="px-6 py-3 bg-electric rounded-lg font-semibold hover:scale-105 transition-transform">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}
