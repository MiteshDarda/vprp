import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react';

const Comparison = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      category: 'Daily Learning',
      items: [
        { feature: 'Offline Concept Classes at Center', traditional: true, vprp: true },
        { feature: 'Structured Academic Planner', traditional: false, vprp: true },
        { feature: 'Recorded Lectures for Revision', traditional: false, vprp: true },
      ],
    },
    {
      category: 'Complete Study Material',
      items: [
        { feature: 'Updated modules, PYQs, mind maps & DPPs', traditional: 'Limited', vprp: true },
      ],
    },
    {
      category: 'Regular & Multi-Tier Testing System',
      items: [
        { feature: 'Rapid Recap Tests (Every 3 days)', traditional: false, vprp: true },
        { feature: 'Weekly Smart Progress Tests (SPTs)', traditional: false, vprp: true },
        { feature: '21-Day Milestone Tests (Full Syllabus Simulations)', traditional: true, vprp: true },
        { feature: 'All India Test Series (AITS)', traditional: true, vprp: true },
      ],
    },
    {
      category: 'Doubt Support',
      items: [
        { feature: 'On-Campus Doubt Counters', traditional: false, vprp: true },
      ],
    },
    {
      category: 'Mentor Support',
      items: [
        { feature: 'Daily Attendance & Discipline Tracking', traditional: false, vprp: true },
        { feature: 'Paramarsh Sessions (Post-test academic reviews)', traditional: false, vprp: true },
      ],
    },
    {
      category: 'Parent-Mentor Engagement',
      items: [
        { feature: 'Abhibhavak Samvaad (Progress Sharing)', traditional: false, vprp: true },
      ],
    },
    {
      category: 'All-Inclusive Amenities',
      items: [
        { feature: '24×7 Supervision & Support', traditional: 'Basic', vprp: true },
        { feature: 'On Campus Doubt Faculty Support', traditional: false, vprp: true },
        { feature: 'Monitored Study Sessions (After Class)', traditional: false, vprp: true },
        { feature: 'Recreational Activities & Cultural Programs', traditional: false, vprp: true },
      ],
    },
  ];

  const renderCheck = (value) => {
    if (value === true) {
      return (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block text-2xl text-green-600 font-bold"
        >
          ✓
        </motion.span>
      );
    } else if (value === false) {
      return (
        <span className="inline-block text-2xl text-red-400 font-bold">✗</span>
      );
    } else {
      return <span className="text-gray-600 font-medium">{value}</span>;
    }
  };

  return (
    <section
      id="comparison"
      ref={ref}
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pw-blue mb-4">
            WHY CHOOSE VIDYAPEETH RESIDENTIAL PROGRAM?
          </h2>
          <div className="w-24 h-1 bg-pw-gold mx-auto mb-6"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="overflow-x-auto max-w-6xl mx-auto"
        >
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-gradient-to-r from-pw-blue to-pw-blue-dark text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">Features</th>
                    <th className="px-6 py-4 text-center font-bold">Traditional Learning</th>
                    <th className="px-6 py-4 text-center font-bold">VPRP</th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((category, catIndex) => (
                    <React.Fragment key={catIndex}>
                      <tr className="bg-gray-100">
                        <td
                          colSpan="3"
                          className="px-6 py-3 font-bold text-pw-blue text-lg"
                        >
                          &gt; {category.category}
                        </td>
                      </tr>
                      {category.items.map((item, itemIndex) => (
                        <motion.tr
                          key={itemIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{
                            delay: (catIndex * 0.1) + (itemIndex * 0.05),
                            duration: 0.4,
                          }}
                          className="border-b border-gray-200 hover:bg-blue-50 transition-colors"
                        >
                          <td className="px-6 py-4 text-gray-800 font-medium">
                            {item.feature}
                          </td>
                          <td className="px-6 py-4 text-center">
                            {renderCheck(item.traditional)}
                          </td>
                          <td className="px-6 py-4 text-center bg-green-50">
                            {renderCheck(item.vprp)}
                          </td>
                        </motion.tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 max-w-5xl mx-auto bg-gradient-to-r from-pw-blue to-pw-maroon rounded-2xl p-8 md:p-12 text-white text-center shadow-2xl"
        >
          <p className="text-lg md:text-xl leading-relaxed">
            Residential Program (VPRP) redefines preparation by combining structured
            academics, continuous testing, and dedicated mentorship within a safe, fully
            supervised residential setting. With planned learning, rapid assessments, doubt
            support, and personalized mentor guidance, students experience a holistic ecosystem
            that nurtures both performance and personal growth, making VPRP a complete
            preparation journey, not just a classroom program.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;

