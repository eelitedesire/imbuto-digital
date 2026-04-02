import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FiCamera, FiCloud, FiShoppingBag, FiDollarSign } from 'react-icons/fi';

interface Message {
  id: number;
  sender: string;
  avatar: string;
  text: string;
  isUser: boolean;
  delay: number;
}

interface ChatScenario {
  title: string;
  subtitle: string;
  icon: JSX.Element;
  gradient: string;
  messages: Message[];
}

const scenarios: ChatScenario[] = [
  {
    title: 'Farmer & AI Assistant',
    subtitle: 'Disease Detection in Real-Time',
    icon: <FiCamera className="text-2xl" />,
    gradient: 'from-green-500 to-emerald-600',
    messages: [
      {
        id: 1,
        sender: 'John',
        avatar: '👨🏿🌾',
        text: 'I just uploaded a photo of my maize leaves. They look sick.',
        isUser: true,
        delay: 0,
      },
      {
        id: 2,
        sender: 'Imbuto AI',
        avatar: '🤖',
        text: 'Analyzing your image... Detected: Maize Leaf Blight with 98% confidence.',
        isUser: false,
        delay: 2000,
      },
      {
        id: 3,
        sender: 'John',
        avatar: '👨🏿🌾',
        text: 'What should I do?',
        isUser: true,
        delay: 4000,
      },
      {
        id: 4,
        sender: 'Imbuto AI',
        avatar: '🤖',
        text: 'Apply fungicide within 48 hours. I\'ve sent treatment recommendations to your phone.',
        isUser: false,
        delay: 5500,
      },
      {
        id: 5,
        sender: 'John',
        avatar: '👨🏿🌾',
        text: '🙏 Thank you! This will save my harvest!',
        isUser: true,
        delay: 7500,
      },
    ],
  },
  {
    title: 'Farmer & Weather Service',
    subtitle: 'Smart Planting Recommendations',
    icon: <FiCloud className="text-2xl" />,
    gradient: 'from-blue-500 to-cyan-600',
    messages: [
      {
        id: 1,
        sender: 'Marie',
        avatar: '👩🏿🌾',
        text: 'When should I plant my beans this season?',
        isUser: true,
        delay: 0,
      },
      {
        id: 2,
        sender: 'Weather AI',
        avatar: '🌦️',
        text: 'Based on satellite data, optimal planting window: March 15-25. Heavy rains expected March 20.',
        isUser: false,
        delay: 2000,
      },
      {
        id: 3,
        sender: 'Marie',
        avatar: '👩🏿🌾',
        text: 'Perfect! Will the soil be ready?',
        isUser: true,
        delay: 4000,
      },
      {
        id: 4,
        sender: 'Weather AI',
        avatar: '🌦️',
        text: 'Yes! Soil moisture at 65% - ideal for planting. I\'ll send you daily updates.',
        isUser: false,
        delay: 5500,
      },
    ],
  },
  {
    title: 'Farmer & Buyer',
    subtitle: 'Direct Market Connection',
    icon: <FiShoppingBag className="text-2xl" />,
    gradient: 'from-purple-500 to-pink-600',
    messages: [
      {
        id: 1,
        sender: 'Samuel',
        avatar: '👨🏿🌾',
        text: 'I have 500kg of premium coffee ready for sale.',
        isUser: true,
        delay: 0,
      },
      {
        id: 2,
        sender: 'Export Buyer',
        avatar: '🏢',
        text: 'Interested! What\'s your quality grade?',
        isUser: false,
        delay: 2000,
      },
      {
        id: 3,
        sender: 'Samuel',
        avatar: '👨🏿🌾',
        text: 'Grade A, certified organic. Photos attached.',
        isUser: true,
        delay: 3500,
      },
      {
        id: 4,
        sender: 'Export Buyer',
        avatar: '🏢',
        text: 'Excellent! Offering $4.50/kg. Payment via mobile money today.',
        isUser: false,
        delay: 5000,
      },
      {
        id: 5,
        sender: 'Samuel',
        avatar: '👨🏿🌾',
        text: '✅ Deal! That\'s 3x what middlemen offered!',
        isUser: true,
        delay: 6500,
      },
    ],
  },
  {
    title: 'Farmer & Loan Officer',
    subtitle: 'AI Credit Scoring',
    icon: <FiDollarSign className="text-2xl" />,
    gradient: 'from-gold to-yellow-600',
    messages: [
      {
        id: 1,
        sender: 'Grace',
        avatar: '👩🏿🌾',
        text: 'I need a loan to buy seeds and fertilizer.',
        isUser: true,
        delay: 0,
      },
      {
        id: 2,
        sender: 'Credit AI',
        avatar: '💳',
        text: 'Analyzing your farm data... You qualify for $2,000 at 8% interest.',
        isUser: false,
        delay: 2000,
      },
      {
        id: 3,
        sender: 'Grace',
        avatar: '👩🏿🌾',
        text: 'Really? I don\'t have collateral.',
        isUser: true,
        delay: 4000,
      },
      {
        id: 4,
        sender: 'Credit AI',
        avatar: '💳',
        text: 'No collateral needed! Your farm performance data shows 95% repayment probability.',
        isUser: false,
        delay: 5500,
      },
      {
        id: 5,
        sender: 'Grace',
        avatar: '👩🏿🌾',
        text: '🎉 This changes everything! Applying now.',
        isUser: true,
        delay: 7000,
      },
    ],
  },
];

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center gap-2 px-4 py-3 glass rounded-2xl max-w-[100px]"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
        className="w-2 h-2 rounded-full bg-soft/60"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
        className="w-2 h-2 rounded-full bg-soft/60"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
        className="w-2 h-2 rounded-full bg-soft/60"
      />
    </motion.div>
  );
}

function ChatMessage({ message, isTyping }: { message: Message; isTyping: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, type: 'spring' }}
      className={`flex items-start gap-3 ${message.isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-forest to-electric flex items-center justify-center text-xl">
        {message.avatar}
      </div>
      <div className={`flex flex-col ${message.isUser ? 'items-end' : 'items-start'}`}>
        <span className="text-xs text-soft/60 mb-1 px-2">{message.sender}</span>
        <div
          className={`px-4 py-3 rounded-2xl max-w-[280px] ${
            message.isUser
              ? 'bg-electric text-white rounded-tr-sm'
              : 'glass text-soft/90 rounded-tl-sm'
          }`}
        >
          <p className="text-sm leading-relaxed">{message.text}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ChatScenarioCard({ scenario, index }: { scenario: ChatScenario; index: number }) {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Start animation after component mounts with staggered delay
    const startDelay = setTimeout(() => {
      setHasStarted(true);
    }, index * 1000);

    return () => clearTimeout(startDelay);
  }, [index]);

  useEffect(() => {
    if (!hasStarted || currentMessageIndex >= scenario.messages.length) return;

    const currentMessage = scenario.messages[currentMessageIndex];
    
    // Show typing indicator
    const typingTimeout = setTimeout(() => {
      setIsTyping(true);
    }, currentMessage.delay);

    // Show message after typing
    const messageTimeout = setTimeout(() => {
      setIsTyping(false);
      setVisibleMessages((prev) => [...prev, currentMessage.id]);
      setCurrentMessageIndex((prev) => prev + 1);
    }, currentMessage.delay + 1500);

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(messageTimeout);
    };
  }, [currentMessageIndex, hasStarted, scenario.messages]);

  // Reset animation when all messages are shown
  useEffect(() => {
    if (currentMessageIndex >= scenario.messages.length) {
      const resetTimeout = setTimeout(() => {
        setVisibleMessages([]);
        setCurrentMessageIndex(0);
        setIsTyping(false);
      }, 5000);

      return () => clearTimeout(resetTimeout);
    }
  }, [currentMessageIndex, scenario.messages.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass rounded-3xl overflow-hidden"
    >
      {/* Header */}
      <div className={`p-6 bg-gradient-to-br ${scenario.gradient} bg-opacity-10`}>
        <div className="flex items-center gap-4 mb-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${scenario.gradient} flex items-center justify-center`}>
            {scenario.icon}
          </div>
          <div>
            <h3 className="text-xl font-bold">{scenario.title}</h3>
            <p className="text-soft/60 text-sm">{scenario.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="p-6 space-y-4 min-h-[400px] max-h-[400px] overflow-y-auto">
        <AnimatePresence>
          {scenario.messages
            .filter((msg) => visibleMessages.includes(msg.id))
            .map((message) => (
              <ChatMessage key={message.id} message={message} isTyping={false} />
            ))}
          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-forest to-electric flex items-center justify-center text-xl">
                {scenario.messages[currentMessageIndex]?.avatar}
              </div>
              <TypingIndicator />
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function SeeInAction() {
  const stats = [
    { value: '2M+', label: 'Messages Sent', icon: '💬' },
    { value: '98%', label: 'Response Rate', icon: '⚡' },
    { value: '< 2s', label: 'Avg Response Time', icon: '⏱️' },
    { value: '24/7', label: 'AI Support', icon: '🤖' },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric/5 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-electric/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-electric"></span>
            </span>
            <span className="text-sm font-semibold">Live Demo</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
            See Imbuto Digital in Action
          </h2>
          <p className="text-xl text-soft/70 max-w-3xl mx-auto">
            Watch real conversations between farmers and our AI-powered platform. 
            See how we&apos;re transforming agriculture one message at a time.
          </p>
        </motion.div>

        {/* Chat Scenarios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {scenarios.map((scenario, index) => (
            <ChatScenarioCard key={index} scenario={scenario} index={index} />
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-soft/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Farm?</h3>
          <p className="text-soft/70 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers already using Imbuto Digital to increase yields and income
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-electric rounded-lg font-bold text-lg hover:scale-105 transition-transform glow-effect">
              Start Free Trial
            </button>
            <button className="px-8 py-4 glass rounded-lg font-bold text-lg hover:scale-105 transition-transform">
              Schedule Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
