'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Crown } from 'lucide-react';

export default function WelcomePage() {
  const router = useRouter();

  // Text messages that will rotate
  const messages = [
    'Manage Students with Ease',
    'Track Progress Effortlessly',
    'Empower Learning through Technology',
    'Simplify Administration Smartly',
  ];

  const [index, setIndex] = useState(0);

  // Change text every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600 flex flex-col items-center justify-center text-white overflow-hidden">
      {/* Animated Changing Text */}
      <motion.div
        key={index}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-12 text-center"
      >
        {messages[index]}
      </motion.div>

      {/* Master Start Option */}
      <motion.div
        whileHover={{ scale: 1.05, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push('/auth/master')}
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center w-72 cursor-pointer hover:shadow-xl transition"
      >
        <Crown size={64} className="text-yellow-400 mb-4" />
        <h2 className="text-2xl font-semibold mb-3">Let's Start</h2>
        <p className="text-sm text-white/80 text-center">
          Manage everything from one dashboard.
        </p>
      </motion.div>
    </div>
  );
}
