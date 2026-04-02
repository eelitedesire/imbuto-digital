import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiCamera, FiCloud, FiShoppingBag, FiCreditCard, FiCheck } from 'react-icons/fi';

export default function Product() {
  const products = [
    {
      icon: <FiCamera className="text-5xl" />,
      title: 'AI Crop Disease Detection',
      desc: 'Snap a photo of your crop and get instant diagnosis with 98% accuracy. Our AI identifies over 50 diseases across 20+ crop types.',
      features: [
        'Real-time disease identification',
        'Treatment recommendations',
        'Severity assessment',
        'Historical tracking',
        'Offline mode available',
      ],
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      icon: <FiCloud className="text-5xl" />,
      title: 'Weather & Planting Advisory',
      desc: 'Hyper-local weather forecasts powered by satellite data and ML models. Get optimal planting dates and irrigation schedules.',
      features: [
        '14-day accurate forecasts',
        'Soil moisture monitoring',
        'Planting calendar',
        'Frost & drought alerts',
        'Rainfall predictions',
      ],
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      icon: <FiShoppingBag className="text-5xl" />,
      title: 'Farm-to-Market Platform',
      desc: 'Connect directly with buyers, cooperatives, and exporters. Eliminate middlemen and get fair prices for your harvest.',
      features: [
        'Direct buyer connections',
        'Real-time market prices',
        'Quality certification',
        'Logistics support',
        'Payment protection',
      ],
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      icon: <FiCreditCard className="text-5xl" />,
      title: 'AI Credit Scoring',
      desc: 'Access financing based on your farm performance data, not just credit history. Get loans for seeds, equipment, and expansion.',
      features: [
        'Data-driven credit scoring',
        'Flexible repayment terms',
        'No collateral required',
        'Quick approval (24hrs)',
        'Competitive interest rates',
      ],
      gradient: 'from-gold to-yellow-600',
    },
  ];

  return (
    <>
      <Head>
        <title>Products - Imbuto Digital AgriTech</title>
        <meta name="description" content="AI-powered solutions for modern farming" />
        <meta property="og:title" content="AI-Powered Solutions - Imbuto Digital" />
        <meta property="og:description" content="Disease detection, weather advisory, market platform, and credit scoring for farmers." />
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
              AI-Powered Solutions for Every Farm
            </h1>
            <p className="text-xl text-soft/80 max-w-3xl mx-auto">
              From disease detection to market access, we provide comprehensive tools to help you succeed.
            </p>
          </motion.div>

          <div className="space-y-32">
            {products.map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-6`}>
                    {product.icon}
                  </div>
                  <h2 className="text-4xl font-bold mb-4">{product.title}</h2>
                  <p className="text-soft/80 text-lg mb-6">{product.desc}</p>
                  <ul className="space-y-3">
                    {product.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <FiCheck className="text-electric text-xl" />
                        <span className="text-soft/70">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-8 px-8 py-3 bg-electric rounded-lg font-semibold hover:scale-105 transition-transform">
                    Learn More
                  </button>
                </div>
                <div className="flex-1">
                  <div className={`glass rounded-3xl p-8 h-96 flex items-center justify-center bg-gradient-to-br ${product.gradient} bg-opacity-10`}>
                    <div className="text-8xl">{product.icon}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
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
