import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function Impact() {
  const stats = [
    { label: 'Farmers Empowered', value: 50000, suffix: '+', icon: '👨🏿🌾' },
    { label: 'Hectares Monitored', value: 125000, suffix: '+', icon: '🌾' },
    { label: 'Diseases Detected', value: 2000000, suffix: 'M+', icon: '🔬' },
    { label: 'Income Increased', value: 20, suffix: 'M USD', icon: '💰' },
    { label: 'CO2 Reduced', value: 15000, suffix: 't', icon: '🌍' },
    { label: 'Water Saved', value: 50, suffix: 'M L', icon: '💧' },
  ];

  const sdgs = [
    { number: 1, title: 'No Poverty', color: 'bg-red-600' },
    { number: 2, title: 'Zero Hunger', color: 'bg-yellow-600' },
    { number: 8, title: 'Decent Work', color: 'bg-red-800' },
    { number: 13, title: 'Climate Action', color: 'bg-green-700' },
  ];

  const countries = [
    { name: 'Rwanda', farmers: 12000, flag: '🇷🇼' },
    { name: 'Kenya', farmers: 15000, flag: '🇰🇪' },
    { name: 'Uganda', farmers: 8000, flag: '🇺🇬' },
    { name: 'Tanzania', farmers: 6000, flag: '🇹🇿' },
    { name: 'Ethiopia', farmers: 4000, flag: '🇪🇹' },
    { name: 'Ghana', farmers: 3000, flag: '🇬🇭' },
  ];

  return (
    <>
      <Head>
        <title>Impact - Imbuto Digital AgriTech</title>
        <meta name="description" content="Measuring our impact across Africa" />
        <meta property="og:title" content="Our Impact - Imbuto Digital" />
        <meta property="og:description" content="50K+ farmers empowered, 12 countries, $20M+ income increased. Real impact, real numbers." />
        <meta property="og:image" content="/images/logo.png" />
      </Head>

      <Navbar />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Real Impact, Real Numbers
            </h1>
            <p className="text-xl text-soft/80 max-w-3xl mx-auto">
              We measure success by the lives we transform and the communities we empower.
            </p>
          </motion.div>

          {/* Stats Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-8 hover:border-electric transition-all"
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-soft/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Country Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
              Farmers by Country
            </h2>
            <div className="glass rounded-3xl p-8">
              {countries.map((country, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center justify-between py-4 border-b border-soft/10 last:border-0"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{country.flag}</span>
                    <span className="text-xl font-semibold">{country.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-64 h-3 bg-soft/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(country.farmers / 15000) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="h-full bg-gradient-to-r from-forest to-electric"
                      />
                    </div>
                    <span className="text-2xl font-bold gradient-text w-24 text-right">
                      {country.farmers.toLocaleString()}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* SDG Alignment */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
              UN Sustainable Development Goals
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {sdgs.map((sdg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`${sdg.color} rounded-2xl p-8 text-center`}
                >
                  <div className="text-5xl font-bold mb-2">{sdg.number}</div>
                  <div className="text-sm font-semibold">{sdg.title}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Success Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gradient-bg rounded-3xl p-12 text-center"
          >
            <div className="text-7xl mb-6">🌟</div>
            <h2 className="text-3xl font-bold mb-4">
              &quot;My income tripled in one season&quot;
            </h2>
            <p className="text-xl text-soft/90 mb-4">
              Marie Uwase, Coffee Cooperative Leader, Musanze District
            </p>
            <p className="text-soft/80 max-w-2xl mx-auto">
              Using Imbuto Digital&apos;s disease detection and market platform, our cooperative 
              eliminated 90% of crop losses and connected directly with international buyers. 
              We&apos;re now exporting specialty coffee to Europe.
            </p>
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
