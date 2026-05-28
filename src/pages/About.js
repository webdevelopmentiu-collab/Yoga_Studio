import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiTarget, FiHeart } from 'react-icons/fi';
import './About.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const instructors = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & Lead Instructor',
      specialty: 'Vinyasa Flow',
      emoji: '🧘‍♀️',
    },
    {
      name: 'Michael Chen',
      role: 'Yoga Therapist',
      specialty: 'Restorative Yoga',
      emoji: '🧘',
    },
    {
      name: 'Emma Williams',
      role: 'Meditation Guide',
      specialty: 'Mindfulness',
      emoji: '🕉️',
    },
  ];

  const timeline = [
    { year: '2014', event: 'Studio Founded' },
    { year: '2016', event: 'Certified 50+ Instructors' },
    { year: '2018', event: 'Opened 3 New Locations' },
    { year: '2020', event: 'Online Classes Launched' },
    { year: '2023', event: '10,000+ Students Served' },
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
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <motion.div
          className="about-hero-content"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>About Serenity Yoga</h1>
          <p>Our Mission: To empower individuals through yoga and wellness</p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="section-container">
          <motion.div
            className="story-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Story</h2>
            <p>
              Founded in 2014, Serenity Yoga began with a simple vision: to create a sanctuary where individuals can discover peace, strength, and wellness through yoga.
            </p>
            <p>
              What started as a small studio has grown into a thriving community of over 10,000 members across multiple locations. We remain committed to our core values of authenticity, inclusivity, and holistic wellness.
            </p>
          </motion.div>
          <motion.div
            className="story-image"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="image-placeholder">🌿</div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="mission-section">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Mission & Values
        </motion.h2>
        
        <motion.div
          className="mission-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="mission-card" variants={itemVariants}>
            <FiTarget size={40} className="mission-icon" />
            <h3>Mission</h3>
            <p>To inspire transformation through authentic yoga practice and wellness education</p>
          </motion.div>
          <motion.div className="mission-card" variants={itemVariants}>
            <FiHeart size={40} className="mission-icon" />
            <h3>Values</h3>
            <p>Compassion, integrity, inclusivity, and commitment to personal growth</p>
          </motion.div>
          <motion.div className="mission-card" variants={itemVariants}>
            <FiUsers size={40} className="mission-icon" />
            <h3>Community</h3>
            <p>Building a supportive network where everyone feels welcomed and valued</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Journey
        </motion.h2>
        
        <motion.div
          className="timeline"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="timeline-dot" />
              <div className="timeline-content">
                <h3>{item.year}</h3>
                <p>{item.event}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Instructors */}
      <section className="instructors-section">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Meet Our Instructors
        </motion.h2>
        
        <motion.div
          className="instructors-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              className="instructor-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="instructor-avatar">{instructor.emoji}</div>
              <h3>{instructor.name}</h3>
              <p className="instructor-role">{instructor.role}</p>
              <p className="instructor-specialty">Specialty: {instructor.specialty}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default About;
