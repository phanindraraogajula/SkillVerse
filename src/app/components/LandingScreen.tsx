import { Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import logoImage from '../../imports/Screenshot_2026-05-31_at_1.32.18_AM.png';

interface LandingScreenProps {
  onCreateAccount: () => void;
  onLogin: () => void;
}

const workerSkills = [
  {
    name: 'Software Engineer',
    image: 'https://images.unsplash.com/photo-1654262609484-76d1a8f3b016?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BlciUyMHdvcmtpbmd8ZW58MXx8fHwxNzY0NzQ0NTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Fast Food Worker',
    image: 'https://images.unsplash.com/photo-1730527858668-516fc4d84d21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXN0JTIwZm9vZCUyMHdvcmtlcnxlbnwxfHx8fDE3NjQ3NDQ1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Delivery Driver',
    image: 'https://images.unsplash.com/photo-1551825687-f9de1603ed8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMGRyaXZlcnxlbnwxfHx8fDE3NjQ3NDQ1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Medical Store',
    image: 'https://images.unsplash.com/photo-1753219883057-0ed255af32c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjeSUyMHdvcmtlcnxlbnwxfHx8fDE3NjQ3NDQ1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Barista',
    image: 'https://images.unsplash.com/photo-1670404161009-29548c027d06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJpc3RhJTIwY29mZmVlfGVufDF8fHx8MTc2NDc0NDU1MHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Retail Worker',
    image: 'https://images.unsplash.com/photo-1489089905289-5c91ae6e2544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjB3b3JrZXJ8ZW58MXx8fHwxNzY0NzQ0NTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Office Assistant',
    image: 'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3b3JrZXJ8ZW58MXx8fHwxNzY0NzQ0NTUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Warehouse Worker',
    image: 'https://images.unsplash.com/photo-1664382953403-fc1ac77073a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjB3b3JrZXJ8ZW58MXx8fHwxNzY0NzI0NDYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Electrician',
    image: 'https://images.unsplash.com/photo-1660330589693-99889d60181e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHdvcmtpbmd8ZW58MXx8fHwxNzY0NjM1MzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Plumber',
    image: 'https://images.unsplash.com/photo-1599463698367-11cb72775b67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwZml4aW5nfGVufDF8fHx8MTc2NDcyNzgwOHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Cleaner',
    image: 'https://images.unsplash.com/photo-1581578949510-fa7315c4c350?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGNsZWFuaW5nJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NDc0MzU4Mnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Chef',
    image: 'https://images.unsplash.com/photo-1681270543584-8e541a1bb056?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZ3xlbnwxfHx8fDE3NjQ2NjU1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function LandingScreen({ onCreateAccount, onLogin }: LandingScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft gradient orbs - very subtle */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            top: '-20%',
            left: '-10%',
            backgroundColor: 'rgba(191, 219, 254, 0.2)',
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            bottom: '-15%',
            right: '-5%',
            backgroundColor: 'rgba(233, 213, 255, 0.2)',
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Minimal geometric pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#6366f1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Soft light rays from top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-white/30 via-transparent to-transparent blur-2xl" />
      </div>

      {/* Main Content */}
      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Logo */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center justify-center mb-4 relative"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6, type: "spring", bounce: 0.5 }}
          >
            {/* Subtle glowing background effect */}
            <motion.div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background: 'linear-gradient(to right, #93c5fd, #c4b5fd, #93c5fd)',
              }}
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.2, 0.35, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Logo container with floating animation */}
            <motion.div
              className="relative w-32 h-32 bg-white rounded-3xl p-4 shadow-2xl"
              animate={{
                y: [0, -10, 0],
                boxShadow: [
                  '0 20px 60px rgba(0, 0, 0, 0.3)',
                  '0 30px 80px rgba(0, 0, 0, 0.4)',
                  '0 20px 60px rgba(0, 0, 0, 0.3)',
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ImageWithFallback
                src={logoImage}
                alt="Skillverse Logo"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Minimal sparkle effects around logo */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{
                  top: `${30 + Math.sin(i * 90 * Math.PI / 180) * 50}%`,
                  left: `${50 + Math.cos(i * 90 * Math.PI / 180) * 50}%`,
                  backgroundColor: '#60a5fa',
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.6, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          <motion.h1
            className="text-5xl mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Skillverse
          </motion.h1>
        </motion.div>

        {/* Title and Subtitle */}
        <motion.div
          className="text-center space-y-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Find Skilled Workers Instantly
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Any skill. Any job. Trusted professionals.
          </motion.p>
        </motion.div>

        {/* Buttons */}
        <motion.div
          className="space-y-3 pt-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <motion.button
            onClick={onCreateAccount}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl transition-all shadow-lg"
            whileHover={{
              scale: 1.02,
              boxShadow: '0 20px 40px rgba(99, 102, 241, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Create Account
          </motion.button>
          <motion.button
            onClick={onLogin}
            className="w-full bg-white py-4 px-6 rounded-xl border-2 transition-all shadow-md"
            style={{
              color: '#374151',
              borderColor: '#e5e7eb',
            }}
            whileHover={{
              scale: 1.02,
              borderColor: '#6366f1',
              color: '#6366f1',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Login
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-4 pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <div className="text-center">
            <motion.div
              className="text-2xl text-gray-800"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              50K+
            </motion.div>
            <div className="text-sm text-gray-600">Skilled Workers</div>
          </div>
          <div className="text-center border-x border-gray-200">
            <motion.div
              className="text-2xl text-gray-800"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3, duration: 0.5 }}
            >
              100+
            </motion.div>
            <div className="text-sm text-gray-600">Job Categories</div>
          </div>
          <div className="text-center">
            <motion.div
              className="text-2xl text-gray-800"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.5 }}
            >
              4.9★
            </motion.div>
            <div className="text-sm text-gray-600">Rating</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
