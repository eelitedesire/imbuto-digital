import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function About() {
  const team = [
    { name: 'Dr. Amina Uwimana', role: 'CEO & Co-Founder', avatar: '👩🏿💼', bio: 'PhD in Agricultural AI from MIT' },
    { name: 'Jean Paul Habimana', role: 'CTO & Co-Founder', avatar: '👨🏿💻', bio: 'Former Google AI Engineer' },
    { name: 'Grace Mukamana', role: 'Head of Product', avatar: '👩🏿🔬', bio: 'Ex-Microsoft, Agronomy Expert' },
    { name: 'Patrick Nkusi', role: 'Head of Partnerships', avatar: '👨🏿🤝', bio: '15 years in African AgriTech' },
  ];

  const values = [
    { icon: '🌱', title: 'Farmer-First', desc: 'Every decision starts with farmer needs' },
    { icon: '🤖', title: 'AI for Good', desc: 'Technology that empowers, not replaces' },
    { icon: '🌍', title: 'Pan-African', desc: 'Built in Rwanda, for all of Africa' },
    { icon: '💚', title: 'Sustainable', desc: 'Profit with purpose and planet' },
  ];

  return (
    <>
      <Head>
        <title>About Us - Imbuto Digital AgriTech</title>
        <meta name="description" content="Our mission to transform African agriculture" />
        <meta property="og:title" content="About Imbuto Digital AgriTech" />
        <meta property="og:description" content="From a seed, everything grows. Learn about our mission to empower African farmers." />
        <meta property="og:image" content="/images/logo.png" />
      </Head>

      <Navbar />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              From a Seed, Everything Grows
            </h1>
            <p className="text-xl text-soft/80 max-w-4xl mx-auto leading-relaxed">
              Founded in 2021 in Kigali, Rwanda, Imbuto Digital was born from a simple observation: 
              African farmers are incredibly skilled, but lack access to the same technology as farmers 
              in developed countries. We&apos;re changing that with AI-powered tools designed specifically 
              for African conditions, crops, and challenges.
            </p>
          </motion.div>

          {/* Mission, Vision, Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { title: 'Mission', text: 'Empower 10 million African farmers with AI by 2030', icon: '🎯' },
              { title: 'Vision', text: 'A future where every farmer has AI in their pocket', icon: '🔮' },
              { title: 'Impact', text: '50K+ farmers, 12 countries, $20M+ in increased income', icon: '📈' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-8 text-center"
              >
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-soft/70">{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Team */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-7xl mb-4">{member.avatar}</div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-electric text-sm mb-2">{member.role}</p>
                  <p className="text-soft/60 text-sm">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="text-5xl mb-3">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-soft/70 text-sm">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">Growing Across Africa</h2>
            <div className="text-8xl mb-6">🌍</div>
            <p className="text-xl text-soft/80 mb-4">
              Active in 12 countries: Rwanda, Kenya, Uganda, Tanzania, Ethiopia, Ghana, Nigeria, 
              Senegal, Côte d&apos;Ivoire, Zambia, Malawi, and Mozambique
            </p>
            <p className="text-soft/60">Headquarters: Kigali, Rwanda 🇷🇼</p>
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
