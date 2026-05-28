import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowDown, FiCheckCircle } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const [showScroll, setShowScroll] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(false);
      } else {
        setShowScroll(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: '🧘', title: 'Expert Classes', description: 'Taught by certified yoga instructors' },
    { icon: '🌿', title: 'Wellness Focus', description: 'Holistic approach to health' },
    { icon: '🕉️', title: 'Meditation', description: 'Find your inner peace' },
    { icon: '✨', title: 'Retreats', description: 'Immersive yoga experiences' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="hero-text"
          >
            <h1 className="hero-title">Find Your Inner Peace</h1>
            <p className="hero-subtitle">
              Embrace serenity through yoga, meditation, and wellness practices
            </p>
          </motion.div>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              as={Link}
              to="/events"
            >
              Join Classes
            </motion.button>
            <motion.button
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              as={Link}
              to="/contact"
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="hero-placeholder">
            🧘‍♀️
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        {showScroll && (
          <motion.div
            className="scroll-indicator"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FiArrowDown size={24} />
            <span>Scroll to explore</span>
          </motion.div>
        )}
      </section>

      {/* Features Section */}
      <section className="features-section">
        <motion.div
          className="section-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Why Choose Serenity Yoga?</h2>
          <p>Discover what makes our studio unique</p>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Start Your Journey?</h2>
          <p>Join our community of wellness seekers and transform your life</p>
          <motion.button
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            as={Link}
            to="/events"
          >
            Explore Our Classes
          </motion.button>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <motion.div
          className="stats-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="stat-card" variants={itemVariants}>
            <h3 className="stat-number">500+</h3>
            <p>Happy Members</p>
          </motion.div>
          <motion.div className="stat-card" variants={itemVariants}>
            <h3 className="stat-number">15+</h3>
            <p>Certified Instructors</p>
          </motion.div>
          <motion.div className="stat-card" variants={itemVariants}>
            <h3 className="stat-number">1000+</h3>
            <p>Classes Held</p>
          </motion.div>
          <motion.div className="stat-card" variants={itemVariants}>
            <h3 className="stat-number">10+</h3>
            <p>Years Experience</p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
