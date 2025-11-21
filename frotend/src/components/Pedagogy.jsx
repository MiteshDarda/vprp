import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Pedagogy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      number: '01',
      title: 'Offline Classes',
      description:
        'Classes are held as per a pre-defined academic planner ensuring complete syllabus coverage. Conducted by experienced faculty, every session offers face-to-face learning, instant doubt resolution, and recorded lectures for easy revision - covering concepts from basic to competitive level.',
      icon: '📖',
    },
    {
      number: '02',
      title: 'Revision Classes',
      description:
        'Weekly offline revision sessions strengthen core concepts through focused JEE/NEET-level practice. For NEET, 2 sessions (Physics & Chemistry) of 90 mins each; for JEE, 3 sessions (PCM) of 1 hr each. Every session aligns with the upcoming test syllabus and ends with complete doubt resolution.',
      icon: '🔄',
    },
    {
      number: '03',
      title: 'Rapid Recap Tests (RRTs)',
      subtitle: 'Every 3 days',
      description:
        'Held up to twice a week, these 30-minute focused tests cover recently taught topics, helping students revise and identify gaps instantly. Same-day results ensure quick feedback and timely doubt resolution with faculty.',
      icon: '⚡',
    },
    {
      number: '04',
      title: 'Weekly Smart Progress Tests (SPTs)',
      description:
        'Comprehensive weekly tests of 90 minutes covering all subjects-36 questions for JEE and 90 for NEET. Designed around the week\'s syllabus, results are shared the same day with in-class paper discussion and analysis for continuous improvement.',
      icon: '📊',
    },
    {
      number: '05',
      title: 'Monthly Milestone Tests',
      subtitle: 'Every 21 days',
      description:
        'Full-length 3-hour tests exact JEE/NEET pattern - 75 questions for JEE and 180 for NEET. They help students experience real exam conditions, assess overall progress, and refine strategies through detailed analysis and feedback.',
      icon: '🎯',
    },
    {
      number: '06',
      title: 'Doubt Support',
      subtitle: 'Within Campus',
      description:
        'Subject-wise doubt faculties are available within campus except on OFF days. Students can visit anytime for instant solutions and concept clarity during office hours even on days when they don\'t have lectures.',
      icon: '💬',
    },
    {
      number: '07',
      title: 'Supervised Study Hours',
      subtitle: 'After Class',
      description:
        'Daily monitored study sessions promote discipline, focused revision, and consistent self-learning habits.',
      icon: '📚',
    },
    {
      number: '08',
      title: 'Parent-Teacher Meetings (PTMs)',
      subtitle: 'Quarterly',
      description:
        'Quarterly PTMs (online/offline) ensure transparent communication and collaborative academic progress tracking.',
      icon: '🤝',
    },
    {
      number: '09',
      title: 'Study Material',
      description:
        'Comprehensive modules, 13 years of PYQs, mind maps, and daily practice sheets offer complete preparation from foundation to final exam.',
      icon: '📋',
    },
  ];

  return (
    <section
      id="pedagogy"
      ref={ref}
      className="py-20 bg-gradient-to-b from-white via-pw-cream to-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pw-blue mb-4">
            VPRP PEDAGOGY
          </h2>
          <div className="w-24 h-1 bg-pw-gold mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The VPRP pedagogy blends classroom precision with personalized attention. Through
            structured planning, continuous evaluation, and mentor-guided consistency, every
            student builds the academic strength, confidence, and discipline needed for JEE/NEET success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-pw-blue hover:shadow-2xl transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-pw-gold opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
              
              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="flex-1">
                  <div className="text-4xl mb-2">{step.icon}</div>
                  <div className="text-sm text-pw-blue font-bold mb-1">
                    STEP {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {step.title}
                  </h3>
                  {step.subtitle && (
                    <p className="text-sm text-pw-maroon font-semibold mb-2">
                      {step.subtitle}
                    </p>
                  )}
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed text-sm relative z-10">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pedagogy;

