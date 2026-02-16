// import React, { useState, useEffect } from "react";
// import { Download, FolderOpen, Settings, Puzzle, CheckCircle } from "lucide-react";

// const slides = [
//   "Talk to Web",
//   "ACCESS WITHOUT BARRIERS",
//   "INTELLIGENT WEB COMPANION",
//   "HUMAN-CENTRIC DESIGN"
// ];

// const HowItWorks = () => {
//   const [index, setIndex] = useState(0);
//   const [animate, setAnimate] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setAnimate(true);

//       setTimeout(() => {
//         setIndex((prev) => (prev + 1) % slides.length);
//         setAnimate(false);
//       }, 800);

//     }, 2000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <>
//       {/* ================= HERO ================= */}
//       <section style={styles.hero}>
//         <div style={styles.backgroundWrapper}>
//           <div
//             style={{
//               ...styles.backgroundText,
//               transform: animate ? "translateX(-120%)" : "translateX(0%)",
//               transition: animate ? "transform 0.8s ease-in-out" : "none"
//             }}
//           >
//             {slides[index]}
//           </div>
//         </div>

//         <div style={styles.content}>
//           <p style={styles.tag}>WEB COMPANION</p>

//           <h1 style={styles.title}>How VocalNav Works</h1>

//           <p style={styles.subtitle}>
//             Your AI-powered assistant for every interface.
//           </p>

//           <button style={styles.downloadBtn}>
//             <Download size={18} />
//             Download Extension
//           </button>
//         </div>
//       </section>

//       {/* ================= INSTALL SECTION ================= */}
//       <section style={styles.installSection}>
//         <div style={styles.installContainer}>

//           <h2 style={styles.installTitle}>Install in 4 Simple Steps</h2>
//           <p style={styles.installSubtitle}>
//             A quick setup. No coding required. Fully secure.
//           </p>

//           {/* Timeline Line */}
//           <div style={styles.timeline}></div>

//           <div style={styles.stepsGrid}>

//             <div style={styles.stepCard}>
//               <div style={styles.stepNumber}>01</div>
//               <div style={styles.iconWrapper}>
//                 <FolderOpen size={34} color="#3b82f6" />
//               </div>
//               <h3 style={styles.stepHeading}>Download the Package</h3>
//               <p style={styles.stepText}>
//                 Click the download button above to get the VocalNav extension ZIP file.
//               </p>
//             </div>

//             <div style={styles.stepCard}>
//               <div style={styles.stepNumber}>02</div>
//               <Settings size={34} color="#3b82f6" />
//               <h3 style={styles.stepHeading}>Enable Developer Mode</h3>
//               <p style={styles.stepText}>
//                 Open Chrome → Extensions → Toggle “Developer Mode” in the top-right corner.
//               </p>
//             </div>

//             <div style={styles.stepCard}>
//               <div style={styles.stepNumber}>03</div>
//               <Puzzle size={34} color="#3b82f6" />
//               <h3 style={styles.stepHeading}>Load Unpacked</h3>
//               <p style={styles.stepText}>
//                 Click “Load Unpacked” and select the extracted VocalNav folder.
//               </p>
//             </div>

//             <div style={styles.stepCard}>
//               <div style={styles.stepNumber}>04</div>
//               <CheckCircle size={34} color="#3b82f6" />
//               <h3 style={styles.stepHeading}>Start Navigating</h3>
//               <p style={styles.stepText}>
//                 The extension activates instantly. Click the icon and begin.
//               </p>
//             </div>

//           </div>

//           {/* Support Section */}
//           <div style={styles.extraInfo}>
//             <h3 style={styles.supportTitle}>Need Help?</h3>
//             <p style={styles.supportText}>
//               VocalNav is built for accessibility and simplicity.
//               Our support team is ready to assist you anytime.
//             </p>
//           </div>

//         </div>
//       </section>
//     </>
//   );
// };

// const styles = {

//   /* HERO */

//   hero: {
//     position: "relative",
//     height: "85vh",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     background: "linear-gradient(to bottom, #f8fafc, #eef2f7)",
//     overflow: "hidden",
//     textAlign: "center"
//   },

//   backgroundWrapper: {
//     position: "absolute",
//     width: "100%",
//     overflow: "hidden",
//     whiteSpace: "nowrap"
//   },

//   backgroundText: {
//     fontSize: "88px",
//     fontWeight: "900",
//     opacity: 0.12,
//     letterSpacing: "6px",
//     color: "#3b82f6",
//     userSelect: "none"
//   },

//   content: {
//     position: "relative",
//     zIndex: 2,
//     transform: "translateY(-65px)"
//   },

//   tag: {
//     color: "#3b82f6",
//     fontWeight: "600",
//     letterSpacing: "2px",
//     marginBottom: "20px"
//   },

//   title: {
//     fontSize: "64px",
//     fontWeight: "800",
//     color: "#0a192f",
//     marginBottom: "20px"
//   },

//   subtitle: {
//     fontSize: "20px",
//     color: "#64748b",
//     marginBottom: "40px"
//   },

//   downloadBtn: {
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "10px",
//     background: "#0a192f",
//     marginTop: "90px",
//     color: "white",
//     padding: "16px 40px",
//     borderRadius: "10px",
//     border: "none",
//     fontWeight: "600",
//     cursor: "pointer",
//     transition: "all 0.3s ease"
//   },

//   /* INSTALL SECTION */

//   installSection: {
//     padding: "120px 0",
//     background: "#ffffff"
//   },

//   installContainer: {
//     width: "90%",
//     maxWidth: "1200px",
//     margin: "0 auto",
//     textAlign: "center",
//     position: "relative"
//   },

//   installTitle: {
//     fontSize: "42px",
//     fontWeight: "800",
//     color: "#0a192f",
//     marginBottom: "15px"
//   },

//   installSubtitle: {
//     fontSize: "18px",
//     color: "#64748b",
//     marginBottom: "80px"
//   },

//   timeline: {
//     position: "absolute",
//     top: "180px",
//     left: "50%",
//     transform: "translateX(-50%)",
//     width: "80%",
//     height: "2px",
//     background: "linear-gradient(to right, #3b82f6, #93c5fd)"
//   },

//   stepsGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(4, 1fr)",
//     gap: "40px",
//     position: "relative",
//     zIndex: 2
//   },

//   stepCard: {
//     padding: "50px 30px",
//     borderRadius: "20px",
//     background: "#f8fafc",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
//     transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
//     cursor: "pointer",
//     position: "relative",
//     overflow: "hidden"
//   },

//   stepNumber: {
//     fontSize: "12px",
//     fontWeight: "700",
//     color: "#3b82f6",
//     marginBottom: "20px",
//     letterSpacing: "2px"
//   },

//   stepHeading: {
//     fontSize: "20px",
//     fontWeight: "700",
//     margin: "20px 0 15px 0",
//     color: "#0a192f"
//   },

//   stepText: {
//     fontSize: "15px",
//     color: "#64748b",
//     lineHeight: "1.6"
//   },

//   extraInfo: {
//     marginTop: "100px",
//     padding: "60px",
//     background: "linear-gradient(to right, #eef2f7, #f8fafc)",
//     borderRadius: "20px"
//   },

//   supportTitle: {
//     fontSize: "24px",
//     fontWeight: "700",
//     marginBottom: "15px"
//   },

//   supportText: {
//     color: "#64748b",
//     fontSize: "16px"
//   }


// };

// export default HowItWorks;



import React, { useState, useEffect } from "react";
import { Download, FolderOpen, Settings, Puzzle, CheckCircle } from "lucide-react";

const slides = [
  "Talk to Web",
  "ACCESS WITHOUT BARRIERS",
  "INTELLIGENT WEB COMPANION",
  "HUMAN-CENTRIC DESIGN"
];

const HowItWorks = () => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % slides.length);
        setAnimate(false);
      }, 800);

    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      <section style={styles.hero}>
        <div style={styles.backgroundWrapper}>
          <div
            style={{
              ...styles.backgroundText,
              transform: animate ? "translateX(-120%)" : "translateX(0%)",
              transition: animate ? "transform 0.7s ease-in-out" : "none"
            }}
          >
            {slides[index]}
          </div>
        </div>

        <div style={styles.content}>
          <p style={styles.tag}>WEB COMPANION</p>

          <h1 style={styles.title}>How VocalNav Works</h1>

          <p style={styles.subtitle}>
            Your AI-powered assistant for every interface.
          </p>

          <button style={styles.downloadBtn}>
            <Download size={18} />
            Download Extension
          </button>
        </div>
      </section>

      {/* ================= INSTALL SECTION ================= */}
      <section style={styles.installSection}>
        <div style={styles.installContainer}>

          <h2 style={styles.installTitle}>Install in 4 Simple Steps</h2>
          <p style={styles.installSubtitle}>
            A quick setup. No coding required. Fully secure.
          </p>

          {/* Timeline Line */}
          <div style={styles.timeline}></div>

          <div style={styles.stepsGrid}>

            <div
              style={styles.stepCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(59,130,246,0.15)";
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.borderTop = "3px solid #3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                e.currentTarget.style.background = "#f8fafc";
                e.currentTarget.style.borderTop = "3px solid transparent";
              }}
            >
              <div style={styles.stepNumber}>01</div>
              <div style={styles.iconWrapper}>
                <FolderOpen size={34} color="#3b82f6" />
              </div>
              <h3 style={styles.stepHeading}>Download the Package</h3>
              <p style={styles.stepText}>
                Click the download button above to get the VocalNav extension ZIP file.
              </p>
            </div>

            <div
              style={styles.stepCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(59,130,246,0.15)";
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.borderTop = "3px solid #3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                e.currentTarget.style.background = "#f8fafc";
                e.currentTarget.style.borderTop = "3px solid transparent";
              }}
            >
              <div style={styles.stepNumber}>02</div>
              <div style={styles.iconWrapper}>
                <Settings size={34} color="#3b82f6" />
              </div>
              <h3 style={styles.stepHeading}>Enable Developer Mode</h3>
              <p style={styles.stepText}>
                Open Chrome → Extensions → Toggle “Developer Mode” in the top-right corner.
              </p>
            </div>

            <div
              style={styles.stepCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(59,130,246,0.15)";
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.borderTop = "3px solid #3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                e.currentTarget.style.background = "#f8fafc";
                e.currentTarget.style.borderTop = "3px solid transparent";
              }}
            >
              <div style={styles.stepNumber}>03</div>
              <div style={styles.iconWrapper}>
                <Puzzle size={34} color="#3b82f6" />
              </div>
              <h3 style={styles.stepHeading}>Load Unpacked</h3>
              <p style={styles.stepText}>
                Click “Load Unpacked” and select the extracted VocalNav folder.
              </p>
            </div>

            <div
              style={styles.stepCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 50px rgba(59,130,246,0.15)";
                e.currentTarget.style.background = "#ffffff";
                e.currentTarget.style.borderTop = "3px solid #3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                e.currentTarget.style.background = "#f8fafc";
                e.currentTarget.style.borderTop = "3px solid transparent";
              }}
            >
              <div style={styles.stepNumber}>04</div>
              <div style={styles.iconWrapper}>
                <CheckCircle size={34} color="#3b82f6" />
              </div>
              <h3 style={styles.stepHeading}>Start Navigating</h3>
              <p style={styles.stepText}>
                The extension activates instantly. Click the icon and begin.
              </p>
            </div>

          </div>

          <div style={styles.extraInfo}>
            <h3 style={styles.supportTitle}>Need Help?</h3>
            <p style={styles.supportText}>
              VocalNav is built for accessibility and simplicity.
              Our support team is ready to assist you anytime.
            </p>
          </div>

        </div>
      </section>
    </>
  );
};

const styles = {

  hero: {
    position: "relative",
    height: "85vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(to bottom, #f8fafc, #eef2f7)",
    overflow: "hidden",
    textAlign: "center"
  },

  backgroundWrapper: {
    position: "absolute",
    width: "100%",
    overflow: "hidden",
    whiteSpace: "nowrap"
  },

  backgroundText: {
    fontSize: "88px",
    fontWeight: "900",
    opacity: 0.12,
    letterSpacing: "6px",
    color: "#3b82f6",
    userSelect: "none"
  },

  content: {
    position: "relative",
    zIndex: 2,
    transform: "translateY(-65px)"
  },

  tag: {
    color: "#3b82f6",
    fontWeight: "600",
    letterSpacing: "2px",
    marginBottom: "20px"
  },

  title: {
    fontSize: "64px",
    fontWeight: "800",
    color: "#0a192f",
    marginBottom: "20px"
  },

  subtitle: {
    fontSize: "20px",
    color: "#64748b",
    marginBottom: "40px"
  },

  downloadBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    background: "#0a192f",
    marginTop: "90px",
    color: "white",
    padding: "16px 40px",
    borderRadius: "10px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },

  installSection: {
    padding: "120px 0",
    background: "#ffffff"
  },

  installContainer: {
    width: "90%",
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center",
    position: "relative"
  },

  installTitle: {
    fontSize: "42px",
    fontWeight: "800",
    color: "#0a192f",
    marginBottom: "15px"
  },

  installSubtitle: {
    fontSize: "18px",
    color: "#64748b",
    marginBottom: "80px"
  },

  timeline: {
    position: "absolute",
    top: "180px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80%",
    height: "2px",
    background: "linear-gradient(to right, #3b82f6, #93c5fd)",
    boxShadow: "0 0 15px rgba(59,130,246,0.3)",
    borderRadius: "10px"
  },

  stepsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "40px",
    position: "relative",
    zIndex: 2
  },

  stepCard: {
    padding: "50px 30px",
    borderRadius: "20px",
    background: "#f8fafc",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
    borderTop: "3px solid transparent"
  },

  iconWrapper: {
    marginBottom: "20px",
    transition: "all 0.3s ease"
  },

  stepNumber: {
    fontSize: "12px",
    fontWeight: "700",
    color: "#3b82f6",
    marginBottom: "20px",
    letterSpacing: "2px"
  },

  stepHeading: {
    fontSize: "20px",
    fontWeight: "700",
    margin: "20px 0 15px 0",
    color: "#0a192f"
  },

  stepText: {
    fontSize: "15px",
    color: "#64748b",
    lineHeight: "1.6"
  },

  extraInfo: {
    marginTop: "100px",
    padding: "60px",
    background: "linear-gradient(to right, #eef2f7, #f8fafc)",
    borderRadius: "20px"
  },

  supportTitle: {
    fontSize: "24px",
    fontWeight: "700",
    marginBottom: "15px"
  },

  supportText: {
    color: "#64748b",
    fontSize: "16px"
  }
};

export default HowItWorks;
