import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus, FiHelpCircle } from 'react-icons/fi';

const faqs = [
  {
    category: 'General',
    icon: '🌱',
    questions: [
      {
        q: 'What is Imbuto Digital AgriTech?',
        a: 'Imbuto Digital is an AI-powered agricultural technology platform that empowers African farmers with cutting-edge tools for disease detection, weather forecasting, market access, and credit scoring. We combine computer vision, machine learning, and satellite data to help farmers increase yields and income.',
      },
      {
        q: 'Which countries do you operate in?',
        a: 'We currently operate in 12 African countries: Rwanda, Kenya, Uganda, Tanzania, Ethiopia, Ghana, Nigeria, Senegal, Côte d\'Ivoire, Zambia, Malawi, and Mozambique. We\'re expanding to more countries in 2024.',
      },
      {
        q: 'How much does it cost?',
        a: 'We offer a free tier for individual farmers with basic features. Our Cooperative plan starts at $19/month (or $199/year), and we have custom Enterprise solutions. All plans include a 14-day free trial.',
      },
    ],
  },
  {
    category: 'Technology',
    icon: '🤖',
    questions: [
      {
        q: 'How accurate is the AI disease detection?',
        a: 'Our AI disease detection system has 98% accuracy across 50+ diseases and 20+ crop types. It uses advanced computer vision trained on millions of images from African farms, making it highly accurate for local conditions.',
      },
      {
        q: 'Does it work offline?',
        a: 'Yes! Our mobile app has offline mode for disease detection and basic features. Data syncs automatically when you reconnect to the internet. This is crucial for farmers in areas with limited connectivity.',
      },
      {
        q: 'What languages is the platform available in?',
        a: 'Currently available in English, Kinyarwanda, French, and Swahili. We\'re adding more African languages including Amharic, Hausa, Yoruba, and Zulu in 2024.',
      },
    ],
  },
  {
    category: 'For Farmers',
    icon: '👨🏿‍🌾',
    questions: [
      {
        q: 'Do I need a smartphone?',
        a: 'Yes, you need a smartphone with a camera for disease detection. However, we also offer USSD access for basic features on feature phones. We partner with organizations to provide affordable smartphones to farmers.',
      },
      {
        q: 'How do I get started?',
        a: 'Download our mobile app from Google Play or App Store, create a free account, and start using disease detection immediately. You can upgrade to paid plans anytime for advanced features.',
      },
      {
        q: 'Can I get financing through your platform?',
        a: 'Yes! Our AI credit scoring system analyzes your farm data to provide credit scores. Partner financial institutions use these scores to offer loans without traditional collateral. Approval typically takes 24 hours.',
      },
    ],
  },
  {
    category: 'For Organizations',
    icon: '🏢',
    questions: [
      {
        q: 'Do you offer white-label solutions?',
        a: 'Yes, our Enterprise plan includes white-label options. You can customize the platform with your branding, integrate with your systems, and get dedicated support. Contact our sales team for details.',
      },
      {
        q: 'Can we integrate with our existing systems?',
        a: 'Absolutely! We provide REST APIs and webhooks for seamless integration with your ERP, CRM, or custom systems. Our technical team assists with integration and provides comprehensive documentation.',
      },
      {
        q: 'What kind of support do you provide?',
        a: 'Free tier gets community support. Cooperative plan includes email support (24hr response). Enterprise gets dedicated account manager, priority phone support, and on-site training. We also offer farmer training programs.',
      },
    ],
  },
];

import Link from 'next/link';

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest/5 via-transparent to-forest/5" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 mb-6">
            <FiHelpCircle className="text-electric" />
            <span className="text-sm font-semibold">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-soft/70 max-w-3xl mx-auto">
            Everything you need to know about Imbuto Digital. Can&apos;t find what you&apos;re looking for? 
            <Link href="/contact" className="text-electric hover:underline ml-1">Contact us</Link>
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {faqs.map((category, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCategory(index);
                setOpenQuestion(null);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === index
                  ? 'bg-electric text-white scale-105'
                  : 'glass hover:bg-electric/20'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.category}
            </button>
          ))}
        </motion.div>

        {/* Questions */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto space-y-4"
        >
          {faqs[activeCategory].questions.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden hover:border-electric/50 transition-all"
            >
              <button
                onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-semibold pr-8 group-hover:text-electric transition-colors">
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: openQuestion === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-electric/10 flex items-center justify-center group-hover:bg-electric/20 transition-colors"
                >
                  {openQuestion === index ? (
                    <FiMinus className="text-electric" />
                  ) : (
                    <FiPlus className="text-electric" />
                  )}
                </motion.div>
              </button>
              <AnimatePresence>
                {openQuestion === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-soft/70 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-soft/60 mb-4">Still have questions?</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-electric rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
