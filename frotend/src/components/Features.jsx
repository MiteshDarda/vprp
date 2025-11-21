import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const features = [
    {
      icon: '🛡️',
      title: 'Safe & Supervised Living',
      description: '24×7 CCTV monitoring, biometric access & in-house wardens ensure a secure and disciplined environment.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      accent: 'border-blue-200',
      gradient: 'from-blue-500 to-indigo-600',
      details: ['24×7 CCTV', 'Biometric Access', 'In-house Wardens'],
    },
    {
      icon: '🍽️',
      title: 'Nutritious & Hygienic Dining',
      description: 'Balanced, multi-cuisine menu curated by nutritionists, hygienic kitchen with regular quality checks and feedback system.',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      accent: 'border-green-200',
      gradient: 'from-green-500 to-emerald-600',
      details: ['Multi-cuisine Menu', 'Nutritionist Curated', 'Regular Quality Checks'],
    },
    {
      icon: '👨‍🏫',
      title: 'Mentorship & Guidance',
      description: 'Dedicated hostel mentors provide one-on-one support, emotional guidance, and regular updates to parents.',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      accent: 'border-purple-200',
      gradient: 'from-purple-500 to-indigo-600',
      details: ['One-on-One Support', 'Emotional Guidance', 'Parent Updates'],
    },
    {
      icon: '🏠',
      title: 'Comfort & Convenience',
      description: 'Spacious rooms, daily cleaning, laundry, and 24×7 power and water backup create a comfortable, study-focused environment.',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      accent: 'border-orange-200',
      gradient: 'from-orange-500 to-amber-600',
      details: ['Spacious Rooms', 'Daily Cleaning', '24×7 Backup'],
    },
    {
      icon: '🎉',
      title: 'Vibrant Hostel Life',
      description: 'Cultural events, festival celebrations, indoor games, and community-building activities ensure balanced growth and joyful living.',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-50',
      accent: 'border-pink-200',
      gradient: 'from-pink-500 to-rose-600',
      details: ['Cultural Events', 'Festival Celebrations', 'Indoor Games'],
    },
  ];

  return (
    <section
      id="features"
      ref={ref}
      className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2],
            rotate: [0, 180],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: 'easeInOut',
          }}
          className="absolute -top-32 -right-32 w-96 h-96 border-2 border-pw-blue/10 rounded-full"
        />
        <motion.div
          animate={{
            scale: [1.2, 1],
            rotate: [180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: 'easeInOut',
          }}
          className="absolute -bottom-32 -left-32 w-96 h-96 border-2 border-pw-maroon/10 rounded-full"
        />
        {/* Dotted Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #0A4DA2 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 bg-pw-blue/10 text-pw-blue font-semibold rounded-full text-sm uppercase tracking-wider">
              Non-Academic Experience
            </span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
            What Makes{' '}
            <span className="bg-gradient-to-r from-pw-blue to-pw-maroon bg-clip-text text-transparent">
              VPRP
            </span>{' '}
            Unique?
          </h2>
          
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-16 h-1 bg-pw-gold"></div>
            <div className="w-2 h-2 bg-pw-gold rounded-full"></div>
            <div className="w-16 h-1 bg-pw-gold"></div>
          </div>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Experience a holistic living and learning environment designed for your success
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
              }
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              {/* Card */}
              <div className={`
                relative h-full bg-white rounded-2xl p-8 
                border-2 transition-all duration-300
                ${hoveredIndex === index ? 'shadow-2xl border-pw-blue' : 'shadow-lg border-gray-100'}
                overflow-hidden
              `}>
                {/* Animated Background Gradient */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 0.05 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient}`}
                />

                {/* Decorative Corner */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${feature.gradient} opacity-5 rounded-bl-full`} />

                {/* Icon Container */}
                <motion.div
                  animate={{ 
                    scale: hoveredIndex === index ? 1.1 : 1,
                    rotate: hoveredIndex === index ? 5 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className={`relative mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
                >
                  <span className="text-3xl">{feature.icon}</span>
                  
                  {/* Glow Effect */}
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} blur-xl`}
                    />
                  )}
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-4 relative z-10">
                  {feature.description}
                </p>

                {/* Details List */}
                <div className="space-y-2 mt-6 relative z-10">
                  {feature.details.map((detail, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ 
                        opacity: hoveredIndex === index ? 1 : 0.7,
                        x: hoveredIndex === index ? 0 : -10 
                      }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <motion.div
                        animate={{ scale: hoveredIndex === index ? 1 : 0.8 }}
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.gradient}`}
                      />
                      <span>{detail}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Hover Indicator Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Decorative Elements */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="w-12 h-12 border-4 border-pw-gold rounded-full bg-white"></div>
          </div>
          
          <div className="relative bg-gradient-to-r from-pw-blue via-pw-maroon to-pw-blue rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)`,
                  backgroundSize: '60px 60px',
                }}
              />
            </div>

            {/* Floating Orbs */}
            <motion.div
              animate={{ x: [0, 20], y: [0, -20] }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              className="absolute top-4 right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ x: [0, -15], y: [0, 15] }}
              transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              className="absolute bottom-4 left-8 w-40 h-40 bg-pw-gold/20 rounded-full blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="w-2 h-2 bg-pw-gold rounded-full"></div>
                <div className="w-16 h-0.5 bg-pw-gold"></div>
                <div className="w-2 h-2 bg-pw-gold rounded-full"></div>
              </div>
              
              <p className="text-lg md:text-xl leading-relaxed text-center max-w-3xl mx-auto mb-6">
                To sum it up, at <span className="font-bold">VPRP</span>, every hostel is an ecosystem of{' '}
                <span className="text-pw-gold font-semibold">care</span>,{' '}
                <span className="text-pw-gold font-semibold">comfort</span>, and{' '}
                <span className="text-pw-gold font-semibold">character-building</span>.
              </p>
              
              <p className="text-base md:text-lg text-white/90 text-center max-w-2xl mx-auto">
                We believe that true preparation happens when students live in an environment that nurtures both discipline and happiness, helping them stay inspired, balanced, and ready to perform.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
