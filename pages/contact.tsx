import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { motion } from 'framer-motion';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { FaWhatsapp, FaTwitter, FaLinkedin } from 'react-icons/fa';

export default function Contact() {
  const contactInfo = [
    {
      icon: <FiMail className="text-3xl" />,
      title: 'Email',
      value: 'hello@imbutodigital.rw',
      link: 'mailto:hello@imbutodigital.rw',
    },
    {
      icon: <FiPhone className="text-3xl" />,
      title: 'Phone',
      value: '+250 788 000 000',
      link: 'tel:+250788000000',
    },
    {
      icon: <FiMapPin className="text-3xl" />,
      title: 'Office',
      value: 'KG 7 Ave, Kigali, Rwanda',
      link: 'https://maps.google.com',
    },
  ];

  return (
    <>
      <Head>
        <title>Contact Us - Imbuto Digital AgriTech</title>
        <meta name="description" content="Get in touch with our team" />
        <meta property="og:title" content="Contact Us - Imbuto Digital" />
        <meta property="og:description" content="Let's grow together. Have questions? Want to partner? We'd love to hear from you." />
        <meta property="og:image" content="/images/logo.png" />
      </Head>

      <Navbar />

      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Let&apos;s Grow Together
            </h1>
            <p className="text-xl text-soft/80 max-w-3xl mx-auto">
              Have questions? Want to partner? We&apos;d love to hear from you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass rounded-3xl p-8"
            >
              <h2 className="text-3xl font-bold mb-6">Send us a message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors"
                    placeholder="+250 788 000 000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Subject</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors">
                    <option>General Inquiry</option>
                    <option>Product Demo</option>
                    <option>Partnership</option>
                    <option>Support</option>
                    <option>Press</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-electric rounded-lg font-bold text-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
                >
                  <FiSend />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              {contactInfo.map((info, i) => (
                <motion.a
                  key={i}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="glass rounded-2xl p-6 flex items-start gap-4 hover:border-electric transition-all"
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-forest to-electric flex items-center justify-center flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{info.title}</h3>
                    <p className="text-soft/70">{info.value}</p>
                  </div>
                </motion.a>
              ))}

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="font-bold mb-4">Visit Our Office</h3>
                <div className="h-64 bg-gradient-to-br from-forest to-electric rounded-xl flex items-center justify-center text-6xl">
                  🗺️
                </div>
                <p className="text-soft/70 text-sm mt-4">
                  Norrsken House Kigali, KG 7 Ave, Kigali, Rwanda
                </p>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="font-bold mb-4">Connect With Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://wa.me/250788000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center text-xl hover:scale-110 transition-transform"
                  >
                    <FaWhatsapp />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg glass flex items-center justify-center text-xl hover:scale-110 transition-transform hover:bg-electric/20"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-lg glass flex items-center justify-center text-xl hover:scale-110 transition-transform hover:bg-electric/20"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </motion.div>
            </motion.div>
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
