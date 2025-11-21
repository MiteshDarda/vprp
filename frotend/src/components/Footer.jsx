import { motion } from 'framer-motion';
import pwLogo from '../assets/pw-logo-long.png';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={pwLogo}
                alt="PW Vidyapeeth"
                className="h-10 object-contain"
              />
              <div>
                <h3 className="font-bold text-lg text-pw-gold">VIDYAPEETH</h3>
                <p className="text-xs text-gray-400">Residential Program</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              The Vidyapeeth Residential Program is a fully integrated learning
              and living ecosystem for NEET & JEE aspirants. Live. Learn. Prepare. Grow.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-4"
          >
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#about" className="hover:text-pw-gold transition-colors">
                  About VPRP
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-pw-gold transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#pedagogy" className="hover:text-pw-gold transition-colors">
                  Pedagogy
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-pw-gold transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#fees" className="hover:text-pw-gold transition-colors">
                  Fees
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-4"
          >
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="https://www.pw.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-pw-gold transition-colors"
                >
                  Visit PW.live
                </a>
              </li>
              <li className="text-gray-400">
                Session 2025-26
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="font-semibold mb-2 text-pw-gold">Residential Taiyaari, Real Outcomes</h5>
              <p className="text-xs text-gray-400">
                PW Vidyapeeth | Residential Program
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400 text-sm"
        >
          <p>
            Copyright © 2025 Physicswallah Limited. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

