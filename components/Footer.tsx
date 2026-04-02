import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { FaTwitter, FaLinkedin, FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import Image from 'next/image';

export default function Footer() {
  const { t } = useTranslation('common');

  return (
    <footer className="bg-forest/50 border-t border-soft/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image 
                  src="/images/logo.png" 
                  alt="Imbuto Digital Logo" 
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold gradient-text">Imbuto Digital</span>
            </div>
            <p className="text-soft/60 text-sm mb-4">{t('footer.tagline')}</p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-electric/20 transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-electric/20 transition-colors">
                <FaLinkedin />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-electric/20 transition-colors">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-electric/20 transition-colors">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">{t('nav.product')}</h4>
            <ul className="space-y-2 text-soft/60 text-sm">
              <li><Link href="/product" className="hover:text-electric transition-colors">AI Disease Detection</Link></li>
              <li><Link href="/product" className="hover:text-electric transition-colors">Weather Advisory</Link></li>
              <li><Link href="/product" className="hover:text-electric transition-colors">Market Platform</Link></li>
              <li><Link href="/product" className="hover:text-electric transition-colors">Credit Scoring</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-soft/60 text-sm">
              <li><Link href="/about" className="hover:text-electric transition-colors">{t('nav.about')}</Link></li>
              <li><Link href="/impact" className="hover:text-electric transition-colors">{t('nav.impact')}</Link></li>
              <li><Link href="/blog" className="hover:text-electric transition-colors">{t('nav.blog')}</Link></li>
              <li><Link href="/contact" className="hover:text-electric transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">{t('footer.newsletter')}</h4>
            <form className="space-y-3">
              <input
                type="email"
                placeholder={t('footer.email')}
                className="w-full px-4 py-2 rounded-lg bg-soft/5 border border-soft/10 focus:border-electric outline-none transition-colors"
              />
              <button className="w-full px-4 py-2 bg-electric rounded-lg font-semibold hover:bg-electric/80 transition-all">
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-soft/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-soft/60 text-sm">
          <p>© 2024 Imbuto Digital AgriTech. {t('footer.rights')}.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-electric transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-electric transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-electric transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>

      <a
        href="https://wa.me/250788000000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl shadow-lg hover:scale-110 transition-transform z-50 animate-float"
      >
        <FaWhatsapp />
      </a>
    </footer>
  );
}
