import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const MentorSupport = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: '👥',
      title: 'Live-in Mentors',
      description: 'Dedicated live-in mentors stay with students, guiding them daily throughout their preparation journey.',
    },
    {
      icon: '📅',
      title: 'Attendance Tracking',
      description: 'Mentors ensure attendance and share progress with parents for complete transparency.',
    },
    {
      icon: '🎯',
      title: 'Academic Coordination',
      description: 'Regular coordination with faculties for academic and personal growth of each student.',
    },
    {
      icon: '💪',
      title: 'Emotional Support',
      description: 'Guidance ensuring focus, discipline, and emotional balance throughout the preparation.',
    },
  ];

  return (
    <section
      id="mentorship"
      ref={ref}
      className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-pw-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-pw-maroon rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pw-blue mb-4">
            MENTOR SUPPORT
          </h2>
          <div className="w-24 h-1 bg-pw-gold mx-auto mb-6"></div>
          <h3 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4">
            MENTORS. The Guiding Force Behind Every Student.
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            At VPRP, mentorship goes beyond academics. Every hostel has a dedicated live-in mentor
            who stays with students, guiding them daily - ensuring focus, discipline, and emotional
            balance throughout their preparation journey. Mentors ensure attendance, share progress
            with parents, and coordinate with faculties for academic and personal growth - making
            mentorship the strongest pillar of our residential program.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
              }
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center border-2 border-transparent hover:border-pw-blue transition-all"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="bg-gradient-to-r from-pw-maroon to-pw-blue rounded-2xl p-8 md:p-12 text-white text-center max-w-4xl mx-auto shadow-2xl"
        >
          <p className="text-xl md:text-2xl font-semibold leading-relaxed">
            At VPRP, Mentors Are More Than Guides - They're Companions In Every Student's Journey To Success.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default MentorSupport;

