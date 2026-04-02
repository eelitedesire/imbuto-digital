import { motion } from 'framer-motion';
import { useTranslation } from 'next-i18next';
import { FiCheckCircle, FiCloud, FiShoppingCart, FiDollarSign, FiArrowRight, FiZap } from 'react-icons/fi';

export default function FeaturesShowcase() {
  const { t } = useTranslation('common');

  const features = [
    {
      icon: <FiCheckCircle className="text-3xl" />,
      title: t('features.disease.title'),
      desc: t('features.disease.desc'),
      gradient: 'from-green-500 to-emerald-600',
      stats: { value: '98%', label: 'Accuracy' },
      benefits: ['Instant diagnosis', 'Treatment plans', 'Save your harvest'],
    },
    {
      icon: <FiCloud className="text-3xl" />,
      title: t('features.weather.title'),
      desc: t('features.weather.desc'),
      gradient: 'from-blue-500 to-cyan-600',
      stats: { value: '14-day', label: 'Forecast' },
      benefits: ['Hyper-local data', 'Planting calendar', 'Rainfall alerts'],
    },
    {
      icon: <FiShoppingCart className="text-3xl" />,
      title: t('features.market.title'),
      desc: t('features.market.desc'),
      gradient: 'from-purple-500 to-pink-600',
      stats: { value: '3x', label: 'Better Prices' },
      benefits: ['Direct buyers', 'Fair pricing', 'Fast payments'],
    },
    {
      icon: <FiDollarSign className="text-3xl" />,
      title: t('features.credit.title'),
      desc: t('features.credit.desc'),
      gradient: 'from-gold to-yellow-600',
      stats: { value: '24hrs', label: 'Approval' },
      benefits: ['No collateral', 'Data-driven', 'Low interest'],
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest/5 to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-electric/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 mb-6">
            <FiZap className="text-electric" />
            <span className="text-sm font-semibold">AI-Powered Solutions</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            {t('features.title')}
          </h2>
          <p className="text-xl text-soft/70 max-w-3xl mx-auto">
            From disease detection to market access, we provide comprehensive AI tools to help you succeed
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card */}
              <div className="glass rounded-3xl p-8 h-full hover:border-electric transition-all duration-300 relative overflow-hidden">
                {/* Gradient Glow on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.1 }}
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon & Stats */}
                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
                    >
                      {feature.icon}
                    </motion.div>
                    <div className="text-right">
                      <div className="text-3xl font-bold gradient-text">{feature.stats.value}</div>
                      <div className="text-soft/60 text-sm">{feature.stats.label}</div>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-electric transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-soft/70 mb-6 leading-relaxed">
                    {feature.desc}
                  </p>

                  {/* Benefits List */}
                  <div className="space-y-3 mb-6">
                    {feature.benefits.map((benefit, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0`}>
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-soft/80 text-sm">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 text-electric font-semibold group-hover:gap-4 transition-all"
                  >
                    Learn More
                    <FiArrowRight className="text-lg" />
                  </motion.button>
                </div>

                {/* Animated Border */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-soft/60 mb-6">Ready to transform your farm with AI?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-electric rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-electric/50 transition-all"
            >
              Start Free Trial
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-lg font-bold text-lg hover:border-electric transition-all"
            >
              Schedule Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
