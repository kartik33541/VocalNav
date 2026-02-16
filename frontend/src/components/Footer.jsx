import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.grid}>
        <div style={styles.brandSide}>
          <h2 style={styles.logo}>VocalNav</h2>
          <p style={styles.tagline}>
            Redefining digital equity through AI-driven cognitive layers.
          </p>

          <div style={styles.socials}>
            <Twitter className="social-icon twitter" size={20} />
            <Github className="social-icon github" size={20} />
            <Linkedin className="social-icon linkedin" size={20} />
          </div>
        </div>

        <div style={styles.linksGrid}>
          <div style={styles.column}>
            <h4 style={styles.colTitle}>Product</h4>
            <span className="footer-link">Extension</span>
            <span className="footer-link">Dashboard</span>
            <span className="footer-link">API Access</span>
          </div>

          <div style={styles.column}>
            <h4 style={styles.colTitle}>Modes</h4>
            <span className="footer-link">Blind Mode</span>
            <span className="footer-link">Illiterate Mode</span>
            <span className="footer-link">Overwhelmed Mode</span>
          </div>

          <div style={styles.column}>
            <h4 style={styles.colTitle}>Company</h4>
            <span className="footer-link">About Us</span>
            <span className="footer-link">Privacy</span>
            <span className="footer-link">Contact</span>
          </div>
        </div>
      </div>

      <div style={styles.bottomBar}>
        <div className="container">
          <p>© 2026 VocalNav Technologies. All rights reserved.</p>
        </div>
      </div>

      {/* HOVER STYLES */}
      <style>
        {`
          .footer-link {
            color: #94a3b8;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s ease;
          }

          .footer-link:hover {
            color: #facc15; /* soft yellow */
            transform: translateX(4px);
          }

          .social-icon {
            cursor: pointer;
            color: #64748b;
            transition: all 0.3s ease;
          }

          .social-icon.twitter:hover {
            color: #1DA1F2;
            transform: translateY(-4px);
          }

          .social-icon.github:hover {
            color: #ffffff;
            transform: translateY(-4px);
          }

          .social-icon.linkedin:hover {
            color: #0A66C2;
            transform: translateY(-4px);
          }
        `}
      </style>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#081425',  // slightly darker than CTA above
    color: 'white',
    paddingTop: '90px',
    marginTop: '2px'  // remove big gap
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '60px',
    paddingBottom: '70px'
  },

  logo: {
    fontSize: '30px',
    fontWeight: '800',
    marginBottom: '15px'
  },

  tagline: {
    color: '#94a3b8',
    maxWidth: '300px',
    lineHeight: '1.6'
  },

  socials: {
    display: 'flex',
    gap: '20px',
    marginTop: '25px'
  },

  linksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '30px'
  },

  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },

  colTitle: {
    fontSize: '16px',
    fontWeight: '700',
    marginBottom: '10px',
    color: '#f8fafc'
  },

  bottomBar: {
    borderTop: '1px solid rgba(255,255,255,0.08)',
    padding: '30px 0',
    fontSize: '13px',
    color: '#64748b'
  }
};

export default Footer;
