import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { motion } from 'framer-motion';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnimatedCounter from '@/components/AnimatedCounter';
import TrustedByMarquee from '@/components/TrustedByMarquee';
import FeaturesShowcase from '@/components/FeaturesShowcase';
import SeeInAction from '@/components/SeeInAction';
import FAQ from '@/components/FAQ';

const HeroBackground = dynamic(() => import('@/components/HeroBackground'), { ssr: false });

export default function Home() {
  const { t } = useTranslation('common');

  const testimonials = [
    {
      name: 'Jean Baptiste',
      role: 'Coffee Farmer, Huye',
      text: 'Imbuto Digital helped me detect coffee leaf rust early. I saved 80% of my harvest!',
      avatar: '👨🏿‍🌾',
    },
    {
      name: 'Marie Uwase',
      role: 'Cooperative Leader, Musanze',
      text: 'The market platform connected us directly with exporters. Our income doubled.',
      avatar: '👩🏿‍🌾',
    },
    {
      name: 'Samuel Mugisha',
      role: 'Maize Farmer, Kayonza',
      text: 'Weather predictions are incredibly accurate. I know exactly when to plant.',
      avatar: '👨🏿‍🌾',
    },
  ];

  const partners = ['🏦 BRD', '🌍 USAID', '🇷🇼 MINAGRI', '💼 Mastercard Foundation', '🌱 AGRA'];

  return (
    <>
      <Head>
        <title>Imbuto Digital AgriTech - AI That Grows With Your Farm</title>
        <meta name="description" content="Empowering African farmers with AI technology" />
        <meta property="og:title" content="Imbuto Digital AgriTech - AI That Grows With Your Farm" />
        <meta property="og:description" content="Empowering African farmers with cutting-edge AI technology for smarter farming, better yields, and sustainable growth." />
        <meta property="og:image" content="/images/logo.png" />
        <meta name="twitter:title" content="Imbuto Digital AgriTech" />
        <meta name="twitter:description" content="AI-powered agriculture for Africa" />
      </Head>

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <HeroBackground />
        <div className="max-w-7xl mx-auto px-6 text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 gradient-text"
          >
            {t('hero.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-soft/80 mb-8 max-w-3xl mx-auto"
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <button className="px-8 py-4 bg-electric rounded-lg font-bold text-lg hover:scale-105 transition-transform glow-effect">
              {t('common.getStarted')}
            </button>
            <button className="px-8 py-4 glass rounded-lg font-bold text-lg hover:scale-105 transition-transform">
              {t('common.watchDemo')}
            </button>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="glass rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { label: t('hero.farmersServed'), value: 50000, suffix: '+' },
              { label: t('hero.cropsAnalyzed'), value: 2, suffix: 'M+' },
              { label: t('hero.countries'), value: 12, suffix: '' },
              { label: t('hero.accuracy'), value: 98, suffix: '%' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-soft/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section - Ultra Premium */}
      <FeaturesShowcase />

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text"
        >
          {t('testimonials.title')}
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <div className="text-6xl mb-4">{testimonial.avatar}</div>
              <p className="text-soft/80 mb-4 italic">&quot;{testimonial.text}&quot;</p>
              <div className="font-bold">{testimonial.name}</div>
              <div className="text-soft/60 text-sm">{testimonial.role}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trusted By - Animated Marquee */}
      <TrustedByMarquee />

      {/* See In Action */}
      <SeeInAction />

      {/* FAQ Section */}
      <FAQ />

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="gradient-bg rounded-3xl p-12 md:p-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('cta.title')}</h2>
          <p className="text-xl text-soft/90 mb-8">{t('cta.subtitle')}</p>
          <button className="px-10 py-4 bg-white text-forest rounded-lg font-bold text-lg hover:scale-105 transition-transform">
            {t('common.getStarted')}
          </button>
        </motion.div>
      </section>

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
