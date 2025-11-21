import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const CourseOfferings = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [selectedCenter, setSelectedCenter] = useState(null);

  const centers = [
    {
      name: 'Bhubaneswar Vidyapeeth',
      programs: {
        '11th JEE': true,
        '11th NEET': true,
        '12th JEE': true,
        '12th NEET': true,
        'Dropper JEE': false,
        'Dropper NEET': true,
      },
    },
    {
      name: 'Kota Vidyapeeth',
      programs: {
        '11th JEE': true,
        '11th NEET': true,
        '12th JEE': true,
        '12th NEET': true,
        'Dropper JEE': true,
        'Dropper NEET': true,
      },
    },
    {
      name: 'Patna Vidyapeeth',
      programs: {
        '11th JEE': true,
        '11th NEET': true,
        '12th JEE': true,
        '12th NEET': true,
        'Dropper JEE': false,
        'Dropper NEET': true,
      },
    },
    {
      name: 'Noida Vidyapeeth',
      programs: {
        '11th JEE': true,
        '11th NEET': true,
        '12th JEE': true,
        '12th NEET': true,
        'Dropper JEE': false,
        'Dropper NEET': true,
      },
    },
    {
      name: 'Nagpur Vidyapeeth',
      programs: {
        '11th JEE': true,
        '11th NEET': true,
        '12th JEE': true,
        '12th NEET': true,
        'Dropper JEE': false,
        'Dropper NEET': true,
      },
    },
    {
      name: 'Indore Vidyapeeth',
      programs: {
        '11th JEE': true,
        '11th NEET': false,
        '12th JEE': false,
        '12th NEET': false,
        'Dropper JEE': false,
        'Dropper NEET': true,
      },
    },
    {
      name: 'Bengaluru - JP Nagar Vidyapeeth',
      programs: {
        '11th JEE': false,
        '11th NEET': false,
        '12th JEE': false,
        '12th NEET': false,
        'Dropper JEE': false,
        'Dropper NEET': true,
      },
    },
  ];

  const programTypes = ['11th JEE', '11th NEET', '12th JEE', '12th NEET', 'Dropper JEE', 'Dropper NEET'];

  return (
    <section
      id="courses"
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
            Course Offerings across VPRP
          </h2>
          <div className="w-24 h-1 bg-pw-gold mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Available Streams and Programs (JEE | NEET)
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="overflow-x-auto max-w-7xl mx-auto"
        >
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gradient-to-r from-pw-blue to-pw-blue-dark text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-bold">Center</th>
                    {programTypes.map((program) => (
                      <th
                        key={program}
                        className="px-4 py-4 text-center font-semibold text-sm"
                      >
                        {program}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {centers.map((center, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={
                        isInView
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -20 }
                      }
                      transition={{ delay: 0.1 * index, duration: 0.5 }}
                      className={`border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer ${
                        selectedCenter === index ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => setSelectedCenter(selectedCenter === index ? null : index)}
                    >
                      <td className="px-6 py-4 font-semibold text-gray-800">
                        {center.name}
                      </td>
                      {programTypes.map((program) => (
                        <td key={program} className="px-4 py-4 text-center">
                          {center.programs[program] ? (
                            <motion.span
                              whileHover={{ scale: 1.2 }}
                              className="inline-block text-2xl text-green-600"
                            >
                              ✓
                            </motion.span>
                          ) : (
                            <span className="text-2xl text-red-400">✗</span>
                          )}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {selectedCenter !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 max-w-4xl mx-auto bg-gradient-to-r from-pw-blue to-pw-maroon rounded-xl p-6 text-white text-center"
          >
            <p className="text-lg font-semibold">
              Selected: {centers[selectedCenter].name}
            </p>
            <p className="mt-2 text-sm opacity-90">
              Click on any row to see center details
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CourseOfferings;

