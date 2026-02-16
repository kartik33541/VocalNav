import React from "react";
import { Routes, Route } from "react-router-dom";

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

/* Home Page Layout */
function Home() {
  return (
    <>
      <Hero />
      <Process />
      <Features />

      {/* CTA Section */}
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
          `}
        </style>
      </section>
    </>
  );
}

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/personalise-web" element={<PersonaliseWeb />} />
        <Route path="/features" element={<FeaturesPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

/* Styles */
const styles = {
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
    opacity: "0.85",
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
  }
};

export default App;
