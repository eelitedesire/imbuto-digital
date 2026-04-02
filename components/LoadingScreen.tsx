import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate random positions only on client side
  const getRandomPosition = (max: number) => {
    return mounted ? Math.random() * max : 0;
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-gradient-to-br from-black via-forest to-black flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Particles */}
      {mounted && (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: getRandomPosition(typeof window !== 'undefined' ? window.innerWidth : 1000), 
                y: getRandomPosition(typeof window !== 'undefined' ? window.innerHeight : 800),
                scale: 0 
              }}
              animate={{ 
                x: getRandomPosition(typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: getRandomPosition(typeof window !== 'undefined' ? window.innerHeight : 800),
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              className="absolute w-2 h-2 bg-electric/30 rounded-full blur-sm"
            />
          ))}
        </div>
      )}

      {/* Glowing Rings */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: 360,
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute w-96 h-96 border-2 border-electric/20 rounded-full"
      />
      <motion.div
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: -360,
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute w-80 h-80 border-2 border-gold/20 rounded-full"
      />

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Logo Container with Advanced Effects */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 1,
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          className="relative mb-8"
        >
          {/* Glow Effect Behind Logo */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute inset-0 bg-gradient-to-r from-electric via-gold to-electric blur-3xl opacity-50"
          />
          
          {/* Logo with Rotating Border */}
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 bg-gradient-to-r from-electric via-gold to-electric rounded-full blur-md opacity-50"
              style={{ padding: '4px' }}
            />
            
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(0, 102, 255, 0.5)',
                  '0 0 60px rgba(244, 196, 48, 0.8)',
                  '0 0 20px rgba(0, 102, 255, 0.5)',
                ]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
              }}
              className="relative w-32 h-32 rounded-full bg-gradient-to-br from-forest via-electric to-gold p-1 flex items-center justify-center"
            >
              <div className="w-full h-full rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                <Image 
                  src="/images/logo.png" 
                  alt="Imbuto Digital Logo" 
                  width={96}
                  height={96}
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Brand Name with Gradient Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-6"
        >
          <motion.h1
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
            }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-electric via-gold to-electric bg-clip-text text-transparent bg-[length:200%_auto]"
            style={{ 
              backgroundImage: 'linear-gradient(90deg, #0066FF, #F4C430, #0066FF)',
            }}
          >
            Imbuto Digital
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
            }}
            className="text-soft/60 text-sm mt-2 tracking-wider"
          >
            AI-POWERED AGRITECH
          </motion.p>
        </motion.div>

        {/* Loading Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="w-64 mx-auto"
        >
          <div className="h-1 bg-soft/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="h-full w-1/2 bg-gradient-to-r from-transparent via-electric to-transparent"
            />
          </div>
        </motion.div>

        {/* Loading Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6"
        >
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ 
              duration: 1.5,
              repeat: Infinity,
            }}
            className="text-soft/60 text-sm"
          >
            Loading your experience
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                times: [0, 0.5, 1]
              }}
            >
              ...
            </motion.span>
          </motion.p>
        </motion.div>

        {/* Floating Icons */}
        {mounted && (
          <div className="absolute inset-0 pointer-events-none">
            {['🌱', '🤖', '🌾', '💡'].map((icon, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 200 - 100,
                  y: Math.random() * 200 - 100,
                  opacity: 0,
                }}
                animate={{ 
                  x: Math.random() * 400 - 200,
                  y: Math.random() * 400 - 200,
                  opacity: [0, 0.6, 0],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
                className="absolute text-4xl"
                style={{
                  left: '50%',
                  top: '50%',
                }}
              >
                {icon}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </motion.div>
  );
}
