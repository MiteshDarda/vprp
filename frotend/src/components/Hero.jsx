import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { number: '7+', label: 'Centers', subtext: 'Across India' },
    { number: '500+', label: 'Mentors', subtext: 'Dedicated Support' },
    { number: '13', label: 'Years PYQs', subtext: 'Complete Coverage' },
    { number: '24/7', label: 'Support', subtext: 'Always Available' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
    >
      {/* Decorative Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large Circle */}
        <motion.div
          animate={{
            scale: [1, 1.1],
            rotate: [0, 90],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: 'easeInOut',
          }}
          className="absolute -top-40 -right-40 w-96 h-96 border-4 border-pw-blue/20 rounded-full"
        />
        
        {/* Small Circle */}
        <motion.div
          animate={{
            scale: [1, 1.2],
            rotate: [0, -90],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 -left-20 w-64 h-64 border-4 border-pw-maroon/20 rounded-full"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            linear-gradient(to right, #0A4DA2 1px, transparent 1px),
            linear-gradient(to bottom, #0A4DA2 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />

        {/* Animated Gradient Blobs */}
        <motion.div
          animate={{
            x: mousePosition.x * 2,
            y: mousePosition.y * 2,
          }}
          transition={{ type: 'spring', stiffness: 50 }}
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-pw-blue/30 to-pw-maroon/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: -mousePosition.x * 2,
            y: -mousePosition.y * 2,
          }}
          transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
          className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-gradient-to-br from-pw-gold/20 to-orange-400/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-pw-blue/20 shadow-sm"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium text-pw-blue">Session 2025-26 Now Open</span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4">
                <span className="bg-gradient-to-r from-pw-blue via-pw-maroon to-pw-blue bg-clip-text text-transparent">
                  Residential
                </span>
                <br />
                <span className="text-gray-900">Taiyaari,</span>
                <br />
                <span className="bg-gradient-to-r from-pw-maroon to-pw-gold bg-clip-text text-transparent">
                  Real Outcomes
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 font-medium mt-4">
                Live. Learn. Prepare. Grow.
              </p>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="space-y-4"
            >
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                A fully integrated learning and living ecosystem for NEET & JEE aspirants.
                Where classroom teaching meets mentorship, all under one roof.
              </p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50 shadow-sm"
                  >
                    <div className="text-2xl md:text-3xl font-bold text-pw-blue mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm font-semibold text-gray-800">{stat.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.subtext}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-gradient-to-r from-pw-blue to-pw-blue-dark text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                Explore Program
                <motion.svg
                  animate={{ x: [0, 5] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                  className="w-5 h-5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.getElementById('fees')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-white text-pw-blue font-bold rounded-xl text-lg shadow-md hover:shadow-lg border-2 border-pw-blue/20 transition-all"
              >
                View Fees
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column - Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] lg:h-[700px]"
          >
            {/* Main Image Card */}
            <motion.div
              animate={{
                y: [0, -10],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: "reverse",
                ease: 'easeInOut',
              }}
              className="absolute top-0 right-0 w-full md:w-[85%] h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <div className="w-full h-full bg-gradient-to-br from-pw-blue to-pw-maroon relative">
                {/* Placeholder Image - Using gradient with overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-pw-blue/90 to-pw-maroon/80"></div>
                {/* Pattern overlay for texture */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                  backgroundSize: '40px 40px',
                }}></div>
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">🏛️</div>
                    <h3 className="text-2xl font-bold mb-2">Modern Campus</h3>
                    <p className="text-white/80">State-of-the-art facilities</p>
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-4 right-4 w-20 h-20 border-t-4 border-r-4 border-pw-gold"></div>
                <div className="absolute bottom-4 left-4 w-20 h-20 border-b-4 border-l-4 border-pw-gold"></div>
              </div>
            </motion.div>

            {/* Secondary Image Card - Top Left */}
            <motion.div
              animate={{
                y: [0, 10],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
                ease: 'easeInOut',
                delay: 1,
              }}
              className="absolute top-8 left-0 w-[60%] h-[250px] rounded-xl overflow-hidden shadow-xl border-4 border-white bg-gradient-to-br from-pw-gold to-orange-400"
            >
              <div className="w-full h-full bg-gradient-to-br from-pw-gold/90 to-orange-500/80 relative">
                {/* Pattern overlay for texture */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.1) 75%)`,
                  backgroundSize: '20px 20px',
                }}></div>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">📚</div>
                    <h4 className="text-lg font-bold">Smart Classes</h4>
                    <p className="text-sm text-white/80">Interactive Learning</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tertiary Image Card - Bottom Right */}
            <motion.div
              animate={{
                y: [0, -8],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: 'easeInOut',
                delay: 0.5,
              }}
              className="absolute bottom-8 right-8 w-[55%] h-[220px] rounded-xl overflow-hidden shadow-xl border-4 border-white bg-gradient-to-br from-green-500 to-emerald-600"
            >
              <div className="w-full h-full bg-gradient-to-br from-green-600/90 to-emerald-700/80 relative">
                {/* Pattern overlay for texture */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `radial-gradient(circle at 4px 4px, white 2px, transparent 0)`,
                  backgroundSize: '30px 30px',
                }}></div>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-2">👥</div>
                    <h4 className="text-lg font-bold">Community</h4>
                    <p className="text-sm text-white/80">Peer Learning</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              animate={{
                rotate: [0, 5],
                scale: [1, 1.05],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                ease: 'easeInOut',
              }}
              className="absolute -bottom-4 left-1/4 bg-white rounded-full p-4 shadow-2xl border-4 border-pw-gold"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-pw-blue">100%</div>
                <div className="text-xs text-gray-600">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="flex flex-col items-center gap-2 text-gray-400 hover:text-pw-blue transition-colors cursor-pointer">
            <span className="text-sm font-medium">Scroll to explore</span>
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
