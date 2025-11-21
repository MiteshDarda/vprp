import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const FeesTables = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [activeTab, setActiveTab] = useState('center');

  const centerFees = [
    { center: 'Bengaluru - JP Nagar Vidyapeeth', twoYear: 286797, oneYear: 161407 },
    { center: 'Bhubaneswar Vidyapeeth', twoYear: 240610, oneYear: 133017 },
    { center: 'Kota Vidyapeeth', twoYear: 222814, oneYear: 124542 },
    { center: 'Noida Vidyapeeth', twoYear: 260102, oneYear: 138102 },
    { center: 'Patna Vidyapeeth', twoYear: 229593, oneYear: 123695 },
    { center: 'Indore Vidyapeeth', twoYear: 257983, oneYear: 140220 },
    { center: 'Nagpur Vidyapeeth', twoYear: 237220, oneYear: 130051 },
  ];

  const hostelFees = [
    {
      center: 'Kota Vidyapeeth',
      single: 0,
      double: 156000,
      triple: 0,
      quad: 156000,
    },
    {
      center: 'Patna Vidyapeeth',
      single: 0,
      double: 0,
      triple: 126000,
      quad: 114000,
    },
    {
      center: 'Nagpur Vidyapeeth',
      single: 0,
      double: 120000,
      triple: 0,
      quad: 108000,
    },
    {
      center: 'Noida Vidyapeeth',
      single: 0,
      double: 162000,
      triple: 144000,
      quad: 0,
    },
    {
      center: 'Indore Vidyapeeth',
      single: 0,
      double: 132000,
      triple: 120000,
      quad: 108000,
    },
    {
      center: 'Bhubaneswar Vidyapeeth',
      single: 142800,
      double: 139200,
      triple: 132000,
      quad: 126000,
    },
    {
      center: 'Bengaluru - JP Nagar Vidyapeeth',
      single: 0,
      double: 156000,
      triple: 144000,
      quad: 0,
    },
  ];

  const formatCurrency = (amount) => {
    if (amount === 0) return 'N/A';
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <section
      id="fees"
      ref={ref}
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pw-blue mb-4">
            Fee Structure
          </h2>
          <div className="w-24 h-1 bg-pw-gold mx-auto mb-6"></div>
          <p className="text-sm text-gray-500 mb-4">
            *Tentative Fees (Excluding GST)
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8 space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('center')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'center'
                ? 'bg-pw-blue text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Center Wise Fees
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('hostel')}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === 'hostel'
                ? 'bg-pw-blue text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Hostel Fees
          </motion.button>
        </div>

        {/* Center Fees Table */}
        {activeTab === 'center' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-x-auto max-w-6xl mx-auto"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead className="bg-gradient-to-r from-pw-maroon to-pw-maroon-dark text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">
                        Center (Exc Hostel & GST)
                      </th>
                      <th className="px-6 py-4 text-center font-bold">2 Year</th>
                      <th className="px-6 py-4 text-center font-bold">1 Year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {centerFees.map((fee, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.05, duration: 0.4 }}
                        className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-800">
                          {fee.center}
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-pw-blue">
                          {formatCurrency(fee.twoYear)}
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-pw-maroon">
                          {formatCurrency(fee.oneYear)}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Hostel Fees Table */}
        {activeTab === 'hostel' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-x-auto max-w-7xl mx-auto"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead className="bg-gradient-to-r from-pw-maroon to-pw-maroon-dark text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-bold">
                        VPRP Center (1 Year)
                      </th>
                      <th className="px-4 py-4 text-center font-semibold">
                        Single Sharing
                      </th>
                      <th className="px-4 py-4 text-center font-semibold">
                        Double Sharing
                      </th>
                      <th className="px-4 py-4 text-center font-semibold">
                        Triple Sharing
                      </th>
                      <th className="px-4 py-4 text-center font-semibold">
                        Quad Sharing
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {hostelFees.map((fee, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.05, duration: 0.4 }}
                        className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-800">
                          {fee.center}
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span
                            className={`font-semibold ${
                              fee.single > 0 ? 'text-pw-blue' : 'text-gray-400'
                            }`}
                          >
                            {formatCurrency(fee.single)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span
                            className={`font-semibold ${
                              fee.double > 0 ? 'text-pw-blue' : 'text-gray-400'
                            }`}
                          >
                            {formatCurrency(fee.double)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span
                            className={`font-semibold ${
                              fee.triple > 0 ? 'text-pw-blue' : 'text-gray-400'
                            }`}
                          >
                            {formatCurrency(fee.triple)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span
                            className={`font-semibold ${
                              fee.quad > 0 ? 'text-pw-blue' : 'text-gray-400'
                            }`}
                          >
                            {formatCurrency(fee.quad)}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeesTables;

