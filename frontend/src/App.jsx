import React from "react";
import { Routes, Route } from "react-router-dom";
import { Globe, Users, ShieldCheck, Zap } from "lucide-react"; // Import icons for the filler

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Features from "./components/Features";
import Footer from "./components/Footer";

/* Pages */
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import PersonaliseWeb from "./pages/PersonaliseWeb";
import FeaturesPage from "./pages/FeaturesPage";

/* 🔐 Auth Pages */
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";

/* ================= HOME PAGE ================= */

function Home() {
  return (
    <>
      <Hero />
      <Process />
      <Features />

      {/* CTA Section (Dark Theme) */}
      <section style={styles.cta}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>
            Ready to Experience the Future?
          </h2>

          <p style={styles.ctaText}>
            Join thousands of users who navigate the web without limits.
          </p>

          <div style={styles.ctaBtns}>
            <button
              className="cta-white-btn"
              style={styles.whiteBtn}
            >
              Get Started Now
            </button>

            <button
              className="cta-outline-btn"
              style={styles.outlineBtn}
            >
              Contact Support
            </button>
          </div>
        </div>

        {/* CTA Hover Styles */}
        <style>
          {`
            .cta-white-btn:hover {
              transform: translateY(-5px);
              box-shadow: 0 18px 45px rgba(0,0,0,0.35);
            }

            .cta-outline-btn:hover {
              background: rgba(255,255,255,0.12);
              transform: translateY(-5px);
              box-shadow: 0 18px 45px rgba(0,0,0,0.25);
            }
            .filler-card:hover {
              transform: translateY(-10px);
              box-shadow: 0 20px 40px rgba(0,0,0,0.08);
              border-color: #3b82f6;
            }
          `}
        </style>
      </section>

      {/* ================= NEW FILLER SECTION (Impact Stats) ================= */}
      <section style={styles.fillerSection}>
        <div style={styles.fillerContainer}>
          <p style={styles.fillerLabel}>GLOBAL IMPACT</p>
          <h3 style={styles.fillerTitle}>Empowering Accessibility Everywhere</h3>
          
          <div style={styles.fillerGrid}>
            {[
              { icon: <Users size={32} />, count: "50,000+", label: "Active Users", desc: "Navigating the web daily" },
              { icon: <Globe size={32} />, count: "120+", label: "Countries", desc: "Global accessibility reach" },
              { icon: <Zap size={32} />, count: "1.2M", label: "Interactions", desc: "Voice commands processed" },
              { icon: <ShieldCheck size={32} />, count: "99.9%", label: "Uptime", desc: "Reliable & Secure" },
            ].map((item, i) => (
              <div key={i} className="filler-card" style={styles.fillerCard}>
                <div style={styles.iconWrapper}>{item.icon}</div>
                <h4 style={styles.statCount}>{item.count}</h4>
                <p style={styles.statLabel}>{item.label}</p>
                <p style={styles.statDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ================= END FILLER SECTION ================= */}

    </>
  );
}

/* ================= MAIN APP ================= */

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/features" element={<FeaturesPage />} />

        {/* 🔐 Protected Route */}
        <Route
          path="/personalise-web"
          element={
            <ProtectedRoute>
              <PersonaliseWeb />
            </ProtectedRoute>
          }
        />

        {/* 🔑 Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </>
  );
}

/* ================= STYLES ================= */

const styles = {
  // ... (Your Existing CTA Styles)
  cta: {
    padding: "120px 20px",
    background: "linear-gradient(135deg, #0a192f, #112240)",
    color: "white",
    textAlign: "center",
    marginTop: "120px",
    transition: "all 0.3s ease"
  },

  ctaContent: {
    maxWidth: "900px",
    margin: "0 auto"
  },

  ctaTitle: {
    fontSize: "48px",
    fontWeight: "800",
    marginBottom: "20px"
  },

  ctaText: {
    fontSize: "20px",
    opacity: 0.85,
    marginBottom: "50px"
  },

  ctaBtns: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },

  whiteBtn: {
    background: "white",
    color: "#0a192f",
    padding: "16px 40px",
    border: "none",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },

  outlineBtn: {
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.7)",
    color: "white",
    padding: "16px 40px",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },

  // ... (New Filler Section Styles)
  fillerSection: {
    padding: "100px 20px",
    background: "#ffffff", // White background to break the dark theme
    borderTop: "1px solid #f1f5f9"
  },
  fillerContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center"
  },
  fillerLabel: {
    color: "#3b82f6",
    fontWeight: "700",
    fontSize: "14px",
    letterSpacing: "1.5px",
    marginBottom: "15px",
    textTransform: "uppercase"
  },
  fillerTitle: {
    fontSize: "36px",
    fontWeight: "800",
    color: "#0a192f",
    marginBottom: "60px"
  },
  fillerGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "30px"
  },
  fillerCard: {
    background: "#f8fafc",
    padding: "40px 30px",
    borderRadius: "16px",
    border: "1px solid #e2e8f0",
    transition: "all 0.3s ease",
    cursor: "default"
  },
  iconWrapper: {
    color: "#3b82f6",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "center"
  },
  statCount: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#0a192f",
    marginBottom: "5px"
  },
  statLabel: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#3b82f6",
    marginBottom: "10px"
  },
  statDesc: {
    fontSize: "14px",
    color: "#64748b",
    lineHeight: "1.5"
  }
};

export default App;