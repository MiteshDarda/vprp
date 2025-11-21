import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-pw-blue mb-4">
            ABOUT VPRP
          </h2>
          <div className="w-24 h-1 bg-pw-gold mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            The Vidyapeeth Residential Program is a fully integrated learning and living
            ecosystem for NEET & JEE aspirants. It combines classroom teaching, testing,
            mentorship, and residential support, all under one roof. With structured academics,
            personal mentorship, and a disciplined environment, VPRP ensures every student
            learns, lives, and grows with purpose.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

