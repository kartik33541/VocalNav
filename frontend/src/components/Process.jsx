import React from 'react';
import { Search, UserPlus, Calendar, Rocket } from 'lucide-react';

const Step = ({ num, icon: Icon, title, desc }) => (
  <div className="step-card" style={styles.stepCard}>
    <div className="icon-container" style={styles.iconContainer}>
      <Icon size={26} className="step-icon" />
      <span style={styles.number}>{num}</span>
    </div>
    <h3 style={styles.stepTitle}>{title}</h3>
    <p style={styles.stepDesc}>{desc}</p>
  </div>
);

const Process = () => {
  return (
    <section style={styles.section}>
      <div className="container">
        <h2 style={styles.heading}>
          How <span style={{ color: '#3b82f6' }}>VocalNav</span> Works
        </h2>
        <p style={styles.sub}>
          Getting started with cognitive assistance has never been easier.
        </p>

        <div style={styles.grid}>
          <Step num="01" icon={Search} title="Heuristic Analysis" desc="We map the website's layout to identify buttons, menus, and content blocks." />
          <Step num="02" icon={UserPlus} title="Mode Selection" desc="Choose between Blind, Illiterate, or Overwhelmed modes for your comfort." />
          <Step num="03" icon={Calendar} title="Voice Calibration" desc="Speak naturally. Our AI learns your voice cues for safe action execution." />
          <Step num="04" icon={Rocket} title="Safe Navigation" desc="Execute clicks, scrolls, and forms purely through voice interaction." />
        </div>
      </div>

      {/* SAFE HOVER CSS */}
      <style>
        {`
          .step-card {
            transition: all 0.35s ease;
            border-radius: 16px;
          }

          .step-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.08);
            background: #ffffff;
          }

          .icon-container {
            transition: all 0.35s ease;
          }

          .step-card:hover .icon-container {
            background: #e0f2fe;
            transform: scale(1.05);
          }

          .step-icon {
            color: #3b82f6;
            transition: all 0.3s ease;
          }

          .step-card:hover .step-icon {
            color: #0a192f;
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  section: {
    padding: '90px 0 100px 0',  // reduced top padding to remove blank space
    marginTop: '-20px',        // pulls section slightly upward safely
    background: 'white'
  },

  heading: {
    textAlign: 'center',
    fontSize: '42px',
    fontWeight: '800',
    marginBottom: '10px',
    color: '#0a192f'
  },

  sub: {
    textAlign: 'center',
    color: '#64748b',
    marginBottom: '60px',
    fontSize: '16px'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '30px'
  },

  stepCard: {
    textAlign: 'center',
    padding: '30px 20px',
    background: '#f8fafc'
  },

  iconContainer: {
    position: 'relative',
    width: '90px',
    height: '90px',
    background: '#f1f5f9',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 auto 25px auto'
  },

  number: {
    position: 'absolute',
    top: 0,
    right: 0,
    background: '#3b82f6',
    color: 'white',
    fontSize: '12px',
    width: '26px',
    height: '26px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold'
  },

  stepTitle: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '15px',
    color: '#0a192f'
  },

  stepDesc: {
    color: '#64748b',
    fontSize: '15px',
    lineHeight: '1.6'
  }
};

export default Process;
