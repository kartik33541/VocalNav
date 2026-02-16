import React from 'react';
import { EyeOff, BookOpen, Brain, Mic, MousePointer, Layers } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, primary }) => (
  <div
    className={`feature-card ${primary ? "primary-card" : ""}`}
    style={{
      ...styles.card,
      border: primary ? '2px solid #1e3a8a' : '1px solid #e2e8f0'
    }}
  >
    <div className="icon-box" style={styles.iconBox}>
      <Icon
        size={26}
        className="feature-icon"
        color={primary ? '#1e3a8a' : '#64748b'}
      />
    </div>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardDesc}>{desc}</p>
  </div>
);

const Features = () => {
  return (
    <section style={styles.section}>
      <div className="container">
        <h2 style={styles.sectionHeading}>Designed for Every Mind</h2>

        {/* Primary Modes */}
        <div style={styles.gridPrimary}>
          <FeatureCard
            icon={EyeOff}
            title="Blind Mode"
            desc="Heuristic website structure mapping with spatial audio guidance."
            primary
          />
          <FeatureCard
            icon={BookOpen}
            title="Illiterate Mode"
            desc="Pure visual & voice interaction. No reading required to navigate."
            primary
          />
          <FeatureCard
            icon={Layers}
            title="Overwhelmed Mode"
            desc="Cognitive thinning. Hides clutter and focuses on essential actions."
            primary
          />
        </div>

        {/* Secondary Capabilities */}
        <div style={styles.gridSecondary}>
          <FeatureCard
            icon={Mic}
            title="Voice Interaction"
            desc="Full-duplex conversation with the website's DOM."
          />
          <FeatureCard
            icon={MousePointer}
            title="Action Performer"
            desc="Safe scrolling, clicking, and form filling via voice commands."
          />
          <FeatureCard
            icon={Brain}
            title="Bloom's NLP"
            desc="Explanation depth adjusts automatically to your understanding level."
          />
        </div>
      </div>

      {/* SAFE HOVER EFFECTS */}
      <style>
        {`
          .feature-card {
            transition: all 0.35s ease;
            cursor: pointer;
          }

          .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 25px 45px rgba(0,0,0,0.08);
          }

          .primary-card:hover {
            box-shadow: 0 25px 45px rgba(30,58,138,0.15);
            border-color: #3b82f6 !important;
          }

          .icon-box {
            transition: all 0.35s ease;
          }

          .feature-card:hover .icon-box {
            transform: scale(1.1);
          }

          .feature-icon {
            transition: all 0.3s ease;
          }

          .feature-card:hover .feature-icon {
            color: #3b82f6 !important;
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 0 100px 0',   // slightly reduced top padding
    marginTop: '-15px',         // removes upper blank space
    background: '#f9fafb'
  },

  sectionHeading: {
    fontSize: '38px',
    textAlign: 'center',
    marginBottom: '60px',
    fontWeight: '800',
    color: '#0a192f'
  },

  gridPrimary: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px',
    marginBottom: '40px'
  },

  gridSecondary: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '25px'
  },

  card: {
    padding: '40px',
    borderRadius: '18px',
    backgroundColor: 'white'
  },

  iconBox: {
    marginBottom: '20px'
  },

  cardTitle: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '12px',
    color: '#0a192f'
  },

  cardDesc: {
    color: '#64748b',
    lineHeight: '1.6',
    fontSize: '15px'
  }
};

export default Features;
