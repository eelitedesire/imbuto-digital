import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const companies = [
  { name: 'BRD', logo: '/images/logos/brd.svg', alt: 'BRD Bank' },
  { name: 'USAID', logo: '/images/logos/usaid.svg', alt: 'USAID' },
  { name: 'MINAGRI', logo: '/images/logos/minagri.svg', alt: 'Ministry of Agriculture Rwanda' },
  { name: 'Mastercard Foundation', logo: '/images/logos/mastercard.svg', alt: 'Mastercard Foundation' },
  { name: 'AGRA', logo: '/images/logos/agra.svg', alt: 'Alliance for a Green Revolution in Africa' },
  { name: 'World Bank', logo: '/images/logos/worldbank.svg', alt: 'World Bank' },
  { name: 'FAO', logo: '/images/logos/fao.svg', alt: 'Food and Agriculture Organization' },
  { name: 'IFAD', logo: '/images/logos/ifad.svg', alt: 'International Fund for Agricultural Development' },
];

export default function TrustedByMarquee() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Triple the companies for seamless loop
  const duplicatedCompanies = [...companies, ...companies, ...companies];

  return (
    <div className="relative overflow-hidden py-20 bg-gradient-to-b from-transparent via-forest/5 to-transparent">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-soft/40 text-sm uppercase tracking-[0.3em] mb-2 font-semibold">
            Trusted By
          </p>
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">
            Leading Organizations Across Africa
          </h2>
        </motion.div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />

      {/* Animated Marquee */}
      {mounted && (
        <div className="relative">
          <motion.div
            animate={{
              x: [0, -2400],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
            className="flex gap-16 items-center"
          >
            {duplicatedCompanies.map((company, index) => (
              <motion.div
                key={`${company.name}-${index}`}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex-shrink-0 w-48 h-24 glass rounded-2xl p-6 flex items-center justify-center group cursor-pointer"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Placeholder for logo - replace with actual logo images */}
                  <div className="text-center">
                    <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                      {company.name === 'BRD' && '🏦'}
                      {company.name === 'USAID' && '🇺🇸'}
                      {company.name === 'MINAGRI' && '🇷🇼'}
                      {company.name === 'Mastercard Foundation' && '💳'}
                      {company.name === 'AGRA' && '🌾'}
                      {company.name === 'World Bank' && '🌍'}
                      {company.name === 'FAO' && '🌱'}
                      {company.name === 'IFAD' && '🤝'}
                    </div>
                    <p className="text-xs font-bold text-soft/60 group-hover:text-electric transition-colors">
                      {company.name}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      )}

      {/* Stats Below */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="max-w-5xl mx-auto px-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        {[
          { value: '8+', label: 'Partner Organizations' },
          { value: '$50M+', label: 'Funding Secured' },
          { value: '12', label: 'Countries' },
          { value: '50K+', label: 'Farmers Reached' },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
              {stat.value}
            </div>
            <div className="text-soft/60 text-sm">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
