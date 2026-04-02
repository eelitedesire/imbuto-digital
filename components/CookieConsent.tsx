import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setTimeout(() => setShow(true), 2000);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setShow(false);
  };

  const declineCookies = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-50"
        >
          <div className="glass rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg">🍪 We use cookies</h3>
              <button
                onClick={declineCookies}
                className="text-soft/60 hover:text-soft transition-colors"
              >
                <FiX className="text-xl" />
              </button>
            </div>
            <p className="text-soft/70 text-sm mb-4">
              We use cookies to enhance your experience, analyze site traffic, and personalize content. 
              By clicking &quot;Accept&quot;, you consent to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button
                onClick={acceptCookies}
                className="flex-1 px-4 py-2 bg-electric rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Accept
              </button>
              <button
                onClick={declineCookies}
                className="flex-1 px-4 py-2 glass rounded-lg font-semibold hover:bg-soft/10 transition-colors"
              >
                Decline
              </button>
            </div>
            <a
              href="#"
              className="block text-center text-electric text-xs mt-3 hover:underline"
            >
              Learn more about our privacy policy
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
