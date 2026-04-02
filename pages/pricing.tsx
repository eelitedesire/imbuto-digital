import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiCheck, FiX } from 'react-icons/fi';

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  const plans = [
    {
      name: 'Farmer',
      price: 0,
      desc: 'Perfect for individual farmers getting started',
      features: [
        { text: 'Disease detection (10/month)', included: true },
        { text: 'Basic weather forecasts', included: true },
        { text: 'Market price alerts', included: true },
        { text: 'Community forum access', included: true },
        { text: 'Advanced analytics', included: false },
        { text: 'Priority support', included: false },
        { text: 'Credit scoring', included: false },
      ],
      cta: 'Start Free',
      popular: false,
    },
    {
      name: 'Cooperative',
      price: annual ? 199 : 19,
      desc: 'For cooperatives and small farming groups',
      features: [
        { text: 'Unlimited disease detection', included: true },
        { text: 'Advanced weather & soil data', included: true },
        { text: 'Direct buyer connections', included: true },
        { text: 'Team collaboration tools', included: true },
        { text: 'Advanced analytics dashboard', included: true },
        { text: 'Priority support', included: true },
        { text: 'Credit scoring (up to $5K)', included: true },
      ],
      cta: 'Start Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'For large farms and agribusiness',
      features: [
        { text: 'Everything in Cooperative', included: true },
        { text: 'Custom AI model training', included: true },
        { text: 'API access', included: true },
        { text: 'Dedicated account manager', included: true },
        { text: 'White-label options', included: true },
        { text: '24/7 phone support', included: true },
        { text: 'Unlimited credit scoring', included: true },
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <>
      <Head>
        <title>Pricing - Imbuto Digital AgriTech</title>
        <meta name="description" content="Flexible pricing for farms of all sizes" />
        <meta property="og:title" content="Pricing Plans - Imbuto Digital" />
        <meta property="og:description" content="Simple, transparent pricing. Choose the plan that fits your farm." />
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
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-soft/80 mb-8">
              Choose the plan that fits your farm
            </p>

            <div className="inline-flex items-center gap-4 glass rounded-full p-2">
              <button
                onClick={() => setAnnual(false)}
                className={`px-6 py-2 rounded-full transition-all ${!annual ? 'bg-electric' : ''}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-6 py-2 rounded-full transition-all ${annual ? 'bg-electric' : ''}`}
              >
                Annual <span className="text-gold ml-1">(Save 20%)</span>
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`glass rounded-3xl p-8 relative ${
                  plan.popular ? 'border-2 border-electric scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-electric rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-soft/60 text-sm mb-6">{plan.desc}</p>
                <div className="mb-6">
                  {typeof plan.price === 'number' ? (
                    <>
                      <span className="text-5xl font-bold gradient-text">${plan.price}</span>
                      <span className="text-soft/60">/{annual ? 'year' : 'month'}</span>
                    </>
                  ) : (
                    <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                  )}
                </div>
                <button className={`w-full py-3 rounded-lg font-semibold mb-8 transition-all hover:scale-105 ${
                  plan.popular ? 'bg-electric' : 'glass'
                }`}>
                  {plan.cta}
                </button>
                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      {feature.included ? (
                        <FiCheck className="text-electric text-xl mt-0.5 flex-shrink-0" />
                      ) : (
                        <FiX className="text-soft/30 text-xl mt-0.5 flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-soft/80' : 'text-soft/40'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Need a custom solution?</h2>
            <p className="text-soft/70 mb-6">
              We work with governments, NGOs, and large agribusinesses to create tailored solutions.
            </p>
            <button className="px-8 py-3 bg-electric rounded-lg font-semibold hover:scale-105 transition-transform">
              Contact Sales Team
            </button>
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
