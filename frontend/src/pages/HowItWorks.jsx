// import React, { useState, useEffect, useRef } from "react";
// import {
//   Download,
//   FolderOpen,
//   Settings,
//   Puzzle,
//   CheckCircle
// } from "lucide-react";

// import AIUnderstand from "../assets/AI_Understand.svg";
// import VoiceAssistant from "../assets/VoiceAssistant.svg";
// import Privacy from "../assets/Privacy.svg";

// const slides = [
//   "Talk to Web",
//   "ACCESS WITHOUT BARRIERS",
//   "INTELLIGENT WEB COMPANION",
//   "HUMAN-CENTRIC DESIGN"
// ];

// const HowItWorks = () => {
//   const [index, setIndex] = useState(0);
//   const [animate, setAnimate] = useState(false);

//   const revealRef = useRef(null);
//   const [visible, setVisible] = useState(false);

//   /* ================= HERO SLIDER ================= */
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setAnimate(true);

//       setTimeout(() => {
//         setIndex((prev) => (prev + 1) % slides.length);
//         setAnimate(false);
//       }, 800);
//     }, 2500);

//     return () => clearInterval(interval);
//   }, []);

//   /* ================= SCROLL REVEAL ================= */
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setVisible(true);
//         }
//       },
//       { threshold: 0.2 }
//     );

//     if (revealRef.current) observer.observe(revealRef.current);

//     return () => {
//       if (revealRef.current) observer.unobserve(revealRef.current);
//     };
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
//               transition: animate ? "transform 0.7s ease-in-out" : "none"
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

//           <button
//             style={styles.downloadBtn}
//             onMouseDown={(e) =>
//               (e.currentTarget.style.transform = "scale(1.1)")
//             }
//             onMouseUp={(e) =>
//               (e.currentTarget.style.transform = "scale(1)")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.transform = "scale(1)")
//             }
//           >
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

//           <div style={styles.timeline}></div>

//           <div style={styles.stepsGrid}>
//             {[
//               {
//                 number: "01",
//                 icon: <FolderOpen size={34} color="#3b82f6" />,
//                 title: "Download the Package",
//                 text: "Click the download button above to get the VocalNav extension ZIP file."
//               },
//               {
//                 number: "02",
//                 icon: <Settings size={34} color="#3b82f6" />,
//                 title: "Enable Developer Mode",
//                 text: "Open Chrome → Extensions → Toggle 'Developer Mode' in the top-right corner."
//               },
//               {
//                 number: "03",
//                 icon: <Puzzle size={34} color="#3b82f6" />,
//                 title: "Load Unpacked",
//                 text: "Click 'Load Unpacked' and select the extracted VocalNav folder."
//               },
//               {
//                 number: "04",
//                 icon: <CheckCircle size={34} color="#3b82f6" />,
//                 title: "Start Navigating",
//                 text: "The extension activates instantly. Click the icon and begin."
//               }
//             ].map((step, i) => (
//               <div
//                 key={i}
//                 style={styles.stepCard}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.transform = "translateY(-12px)";
//                   e.currentTarget.style.boxShadow =
//                     "0 20px 50px rgba(59,130,246,0.15)";
//                   e.currentTarget.style.background = "#ffffff";
//                   e.currentTarget.style.borderTop =
//                     "3px solid #3b82f6";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = "translateY(0)";
//                   e.currentTarget.style.boxShadow =
//                     "0 10px 30px rgba(0,0,0,0.05)";
//                   e.currentTarget.style.background = "#f8fafc";
//                   e.currentTarget.style.borderTop =
//                     "3px solid transparent";
//                 }}
//               >
//                 <div style={styles.stepNumber}>{step.number}</div>
//                 <div style={styles.iconWrapper}>{step.icon}</div>
//                 <h3 style={styles.stepHeading}>{step.title}</h3>
//                 <p style={styles.stepText}>{step.text}</p>
//               </div>
//             ))}
//           </div>

//           <div style={styles.extraInfo}>
//             <h3 style={styles.supportTitle}>Need Help?</h3>
//             <p style={styles.supportText}>
//               VocalNav is built for accessibility and simplicity.
//               Our support team is ready to assist you anytime.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* ================= NEW FEATURE SECTION ================= */}
//       <section style={styles.featureSection} ref={revealRef}>
//         <div style={styles.featureContainer}>
//           <h2 style={styles.featureTitle}>
//             Built for Intelligence, Designed for Humans
//           </h2>

//           <div style={styles.featureGrid}>
//             {[
//               {
//                 img: AIUnderstand,
//                 title: "AI That Understands You",
//                 text: "Adaptive explanation levels tailored to each user’s comfort."
//               },
//               {
//                 img: VoiceAssistant,
//                 title: "Real Voice Interaction",
//                 text: "Speak naturally and navigate seamlessly."
//               },
//               {
//                 img: Privacy,
//                 title: "Privacy First Architecture",
//                 text: "No unnecessary data collection. Your interactions stay yours."
//               }
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 style={{
//                   ...styles.featureCard,
//                   ...(visible ? styles.revealVisible : {})
//                 }}
//               >
//                 <img
//                   src={item.img}
//                   alt={item.title}
//                   style={styles.featureImg}
//                 />
//                 <h3 style={styles.featureHeading}>{item.title}</h3>
//                 <p style={styles.featureText}>{item.text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// const styles = {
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
//     transition: "transform 0.1s ease-in-out"
//   },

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
//     background: "linear-gradient(to right, #3b82f6, #93c5fd)",
//     boxShadow: "0 0 15px rgba(59,130,246,0.3)",
//     borderRadius: "10px"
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
//     overflow: "hidden",
//     borderTop: "3px solid transparent"
//   },

//   iconWrapper: {
//     marginBottom: "20px"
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
//   },

//   featureSection: {
//     padding: "120px 0",
//     background: "#f8fafc"
//   },

//   featureContainer: {
//     width: "90%",
//     maxWidth: "1200px",
//     margin: "0 auto",
//     textAlign: "center"
//   },

//   featureTitle: {
//     fontSize: "42px",
//     fontWeight: "800",
//     color: "#0a192f",
//     marginBottom: "80px"
//   },

//   featureGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(3, 1fr)",
//     gap: "50px"
//   },

//   featureCard: {
//     background: "#ffffff",
//     padding: "50px 30px",
//     borderRadius: "20px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
//     transition: "all 0.4s ease",
//     transform: "translateY(40px)",
//     opacity: 0
//   },

//   revealVisible: {
//     transform: "translateY(0)",
//     opacity: 1
//   },

//   featureImg: {
//     width: "220px",
//     marginBottom: "25px"
//   },

//   featureHeading: {
//     fontSize: "22px",
//     fontWeight: "700",
//     marginBottom: "15px",
//     color: "#0a192f"
//   },

//   featureText: {
//     fontSize: "15px",
//     color: "#64748b",
//     lineHeight: "1.7"
//   }
// };

// export default HowItWorks;


import React, { useState, useEffect, useRef } from "react";
import {
  Download,
  FolderOpen,
  Settings,
  Puzzle,
  CheckCircle
} from "lucide-react";

import AIUnderstand from "../assets/AI_Understand.svg";
import VoiceAssistant from "../assets/VoiceAssistant.svg";
import Privacy from "../assets/Privacy.svg";

const slides = [
  "Talk to Web",
  "ACCESS WITHOUT BARRIERS",
  "INTELLIGENT WEB COMPANION",
  "HUMAN-CENTRIC DESIGN"
];

const HowItWorks = () => {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  const revealRef = useRef(null);
  const [visible, setVisible] = useState(false);

  /* ================= HERO SLIDER ================= */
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

  /* ================= SCROLL REVEAL ================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (revealRef.current) observer.observe(revealRef.current);

    return () => {
      if (revealRef.current) observer.unobserve(revealRef.current);
    };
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

          <button
            style={styles.downloadBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#3b82f6";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#0a192f";
              e.currentTarget.style.transform = "scale(1)";
            }}
            onMouseDown={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseUp={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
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

          <div style={styles.timeline}></div>

          <div style={styles.stepsGrid}>
            {[
              {
                number: "01",
                icon: <FolderOpen size={34} color="#3b82f6" />,
                title: "Download the Package",
                text: "Click the download button above to get the VocalNav extension ZIP file."
              },
              {
                number: "02",
                icon: <Settings size={34} color="#3b82f6" />,
                title: "Enable Developer Mode",
                text: "Open Chrome → Extensions → Toggle 'Developer Mode' in the top-right corner."
              },
              {
                number: "03",
                icon: <Puzzle size={34} color="#3b82f6" />,
                title: "Load Unpacked",
                text: "Click 'Load Unpacked' and select the extracted VocalNav folder."
              },
              {
                number: "04",
                icon: <CheckCircle size={34} color="#3b82f6" />,
                title: "Start Navigating",
                text: "The extension activates instantly. Click the icon and begin."
              }
            ].map((step, i) => (
              <div
                key={i}
                style={styles.stepCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-12px)";
                  e.currentTarget.style.boxShadow =
                    "0 20px 50px rgba(59,130,246,0.15)";
                  e.currentTarget.style.background = "#ffffff";
                  e.currentTarget.style.borderTop =
                    "3px solid #3b82f6";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 30px rgba(0,0,0,0.05)";
                  e.currentTarget.style.background = "#f8fafc";
                  e.currentTarget.style.borderTop =
                    "3px solid transparent";
                }}
              >
                <div style={styles.stepNumber}>{step.number}</div>
                <div style={styles.iconWrapper}>{step.icon}</div>
                <h3 style={styles.stepHeading}>{step.title}</h3>
                <p style={styles.stepText}>{step.text}</p>
              </div>
            ))}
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

      {/* ================= NEW FEATURE SECTION ================= */}
      <section style={styles.featureSection} ref={revealRef}>
        <div style={styles.featureContainer}>
          <h2 style={styles.featureTitle}>
            Built for Intelligence, Designed for Humans
          </h2>

          <div style={styles.featureGrid}>
            {[
              {
                img: AIUnderstand,
                title: "AI That Understands You",
                text: "Adaptive explanation levels tailored to each user’s comfort."
              },
              {
                img: VoiceAssistant,
                title: "Real Voice Interaction",
                text: "Speak naturally and navigate seamlessly."
              },
              {
                img: Privacy,
                title: "Privacy First Architecture",
                text: "No unnecessary data collection. Your interactions stay yours."
              }
            ].map((item, i) => (
              <div
                key={i}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(59, 130, 246, 0.15)";
                  e.currentTarget.style.border = "1px solid rgba(59, 130, 246, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                  e.currentTarget.style.border = "1px solid transparent";
                }}
                style={{
                  ...styles.featureCard,
                  ...(visible ? styles.revealVisible : {})
                }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={styles.featureImg}
                />
                <h3 style={styles.featureHeading}>{item.title}</h3>
                <p style={styles.featureText}>{item.text}</p>
              </div>
            ))}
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
    transition: "all 0.3s ease-in-out"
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
    marginBottom: "20px"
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
  },

  featureSection: {
    padding: "120px 0",
    background: "#f8fafc"
  },

  featureContainer: {
    width: "90%",
    maxWidth: "1200px",
    margin: "0 auto",
    textAlign: "center"
  },

  featureTitle: {
    fontSize: "42px",
    fontWeight: "800",
    color: "#0a192f",
    marginBottom: "80px"
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "50px"
  },

  featureCard: {
    background: "#ffffff",
    padding: "50px 30px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    border: "1px solid transparent",
    transform: "translateY(40px)",
    opacity: 0,
    cursor: "pointer"
  },

  revealVisible: {
    transform: "translateY(0)",
    opacity: 1
  },

  featureImg: {
    width: "220px",
    marginBottom: "25px"
  },

  featureHeading: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "15px",
    color: "#0a192f"
  },

  featureText: {
    fontSize: "15px",
    color: "#64748b",
    lineHeight: "1.7"
  }
};

export default HowItWorks;