// import React, { useState } from "react";
// import { Download, ArrowRight } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import HeroImage from "../assets/hero.svg";

// const Hero = () => {
//   const navigate = useNavigate();

//   const [hovered, setHovered] = useState(false);
//   const [clicked, setClicked] = useState(false);
//   const [btnHover, setBtnHover] = useState(false);
//   const [downloadHover, setDownloadHover] = useState(false);

//   const handleClick = () => {
//     setClicked(true);
//     setTimeout(() => setClicked(false), 2000);
//   };

//   return (
//     <section style={styles.hero}>
//       <div style={styles.container}>

//         {/* LEFT SIDE */}
//         <div style={styles.leftColumn}>
//           <div style={styles.badge}>
//             Trusted by 5,000+ accessibility advocates
//           </div>

//           <h1 style={styles.title}>
//             The Web Mentor <br />
//             <span style={styles.gradient}>First Experience</span>
//           </h1>

//           <p style={styles.subtitle}>
//             VocalNav ensures a seamless first experience for every user.
//             An AI-powered web mentor that translates complex digital structures
//             into intuitive, voice-guided journeys.
//           </p>

//           <div style={styles.btnGroup}>

//             {/* GET STARTED → How It Works */}
//             <button
//               style={styles.primaryBtn}
//               onClick={() => navigate("/how-it-works")}
//             >
//               Get Started Free <ArrowRight size={18} />
//             </button>

//             {/* EXPLORE MODES → Features */}
//             <button
//               style={{
//                 ...styles.secondaryBtn,
//                 ...(btnHover ? styles.secondaryBtnHover : {})
//               }}
//               onMouseEnter={() => setBtnHover(true)}
//               onMouseLeave={() => setBtnHover(false)}
//               onClick={() => navigate("/featuresPage")}
//             >
//               Explore Modes
//             </button>

//           </div>

//           {/* DOWNLOAD EXTENSION → How It Works (temporary redirect) */}
//           <div
//             style={{
//               ...styles.downloadBox,
//               ...(downloadHover ? styles.downloadBoxHover : {})
//             }}
//             onMouseEnter={() => setDownloadHover(true)}
//             onMouseLeave={() => setDownloadHover(false)}
//             onClick={() => navigate("/how-it-works")}
//           >
//             <Download size={18} />
//             <span
//               style={{
//                 ...styles.downloadText,
//                 ...(downloadHover ? { color: "white" } : {})
//               }}
//             >
//               Download Extension for Chrome
//             </span>
//           </div>

//         </div>

//         {/* RIGHT SIDE SVG */}
//         <div
//           style={styles.rightColumn}
//           onMouseEnter={() => setHovered(true)}
//           onMouseLeave={() => setHovered(false)}
//           onClick={handleClick}
//         >
//           <img
//             src={HeroImage}
//             alt="VocalNav Illustration"
//             style={{
//               ...styles.svgImage,
//               animation: hovered
//                 ? "floatHover 2s ease-in-out infinite"
//                 : "float 4s ease-in-out infinite",
//             }}
//           />

//           {hovered && !clicked && (
//             <div style={styles.hoverPopup}>
//               Meet Your Web Mentor
//             </div>
//           )}

//           {clicked && (
//             <div style={styles.clickPopup}>
//               VocalNav Activated Successfully
//             </div>
//           )}
//         </div>

//       </div>

//       <style>
//         {`
//           @keyframes float {
//             0% { transform: translateY(0px); }
//             50% { transform: translateY(-6px); }
//             100% { transform: translateY(0px); }
//           }

//           @keyframes floatHover {
//             0% { transform: translateY(0px); }
//             50% { transform: translateY(-16px); }
//             100% { transform: translateY(0px); }
//           }
//         `}
//       </style>
//     </section>
//   );
// };

// const styles = {
//   hero: {
//     padding: "120px 0",
//     background: "white",
//   },

//   container: {
//     width: "90%",
//     maxWidth: "1200px",
//     margin: "0 auto",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     gap: "80px",
//   },

//   leftColumn: {
//     flex: 1,
//     textAlign: "left",
//   },

//   rightColumn: {
//     flex: 1,
//     display: "flex",
//     justifyContent: "center",
//     position: "relative",
//     cursor: "pointer",
//   },

//   svgImage: {
//     width: "100%",
//     maxWidth: "520px",
//     height: "auto",
//     transition: "all 0.3s ease",
//     filter: "drop-shadow(0px 20px 40px rgba(0,0,0,0.08))",
//   },

//   hoverPopup: {
//     position: "absolute",
//     bottom: "40px",
//     left: "50%",
//     transform: "translateX(-50%)",
//     background: "#e0f2fe",
//     color: "#0a192f",
//     padding: "12px 22px",
//     borderRadius: "12px",
//     fontWeight: "600",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
//   },

//   clickPopup: {
//     position: "absolute",
//     bottom: "40px",
//     left: "50%",
//     transform: "translateX(-50%)",
//     background: "#0a192f",
//     color: "white",
//     padding: "16px 30px",
//     borderRadius: "16px",
//     fontWeight: "600",
//     boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
//   },

//   badge: {
//     display: "inline-block",
//     padding: "8px 16px",
//     background: "#f1f5f9",
//     borderRadius: "20px",
//     fontSize: "13px",
//     fontWeight: "600",
//     marginBottom: "24px",
//   },

//   title: {
//     fontSize: "58px",
//     fontWeight: "800",
//     lineHeight: "1.1",
//     marginBottom: "24px",
//     color: "#0a192f",
//   },

//   gradient: {
//     color: "#3b82f6",
//   },

//   subtitle: {
//     fontSize: "18px",
//     color: "#64748b",
//     marginBottom: "40px",
//     maxWidth: "500px",
//   },

//   btnGroup: {
//     display: "flex",
//     gap: "16px",
//     marginBottom: "30px",
//   },

//   primaryBtn: {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     background: "#0a192f",
//     color: "white",
//     border: "none",
//     padding: "14px 32px",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontWeight: "600",
//   },

//   secondaryBtn: {
//     background: "white",
//     border: "1px solid #e2e8f0",
//     padding: "14px 32px",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontWeight: "600",
//     transition: "all 0.3s ease",
//   },

//   secondaryBtnHover: {
//     background: "#0a192f",
//     color: "white",
//     border: "1px solid #0a192f",
//     transform: "translateY(-3px)",
//     boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
//   },

//   downloadBox: {
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "10px",
//     background: "#f8fafc",
//     padding: "12px 18px",
//     borderRadius: "10px",
//     border: "1px solid #e2e8f0",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//   },

//   downloadBoxHover: {
//     background: "#0a192f",
//     color: "white",
//     transform: "translateY(-3px)",
//     boxShadow: "0 12px 25px rgba(0,0,0,0.18)",
//   },

//   downloadText: {
//     fontWeight: "600",
//     color: "#0a192f",
//   },
// };

// export default Hero;


import React, { useState, useEffect } from "react";
import { Download, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import HeroImage from "../assets/hero.svg";

const Hero = () => {
  const navigate = useNavigate();

  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [btnHover, setBtnHover] = useState(false);
  const [downloadHover, setDownloadHover] = useState(false);
  
  // State for load animation
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setIsLoaded(true);
  }, []);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 2000);
  };

  return (
    <section style={styles.hero}>
      <div style={styles.container}>

        {/* LEFT SIDE */}
        <div 
          style={{
            ...styles.leftColumn,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease-out"
          }}
        >
          <div style={styles.badge}>
            Trusted by 5,000+ accessibility advocates
          </div>

          <h1 style={styles.title}>
            The Web Mentor <br />
            <span style={styles.gradient}>First Experience</span>
          </h1>

          <p style={styles.subtitle}>
            VocalNav ensures a seamless first experience for every user.
            An AI-powered web mentor that translates complex digital structures
            into intuitive, voice-guided journeys.
          </p>

          <div style={styles.btnGroup}>

            {/* GET STARTED → How It Works */}
            <button
              style={styles.primaryBtn}
              onClick={() => navigate("/how-it-works")}
            >
              Get Started Free <ArrowRight size={20} />
            </button>

            {/* EXPLORE MODES → Features */}
            <button
              style={{
                ...styles.secondaryBtn,
                ...(btnHover ? styles.secondaryBtnHover : {})
              }}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              onClick={() => navigate("/featuresPage")}
            >
              Explore Modes
            </button>

          </div>

          {/* DOWNLOAD EXTENSION */}
          <div
            style={{
              ...styles.downloadBox,
              ...(downloadHover ? styles.downloadBoxHover : {})
            }}
            onMouseEnter={() => setDownloadHover(true)}
            onMouseLeave={() => setDownloadHover(false)}
            onClick={() => navigate("/how-it-works")}
          >
            <Download size={20} />
            <span
              style={{
                ...styles.downloadText,
                ...(downloadHover ? { color: "white" } : {})
              }}
            >
              Download Extension for Chrome
            </span>
          </div>

        </div>

        {/* RIGHT SIDE SVG */}
        <div
          style={{
            ...styles.rightColumn,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease-out 0.2s" // 0.2s delay for staggered effect
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={handleClick}
        >
          <img
            src={HeroImage}
            alt="VocalNav Illustration"
            style={{
              ...styles.svgImage,
              animation: hovered
                ? "floatHover 2s ease-in-out infinite"
                : "float 4s ease-in-out infinite",
            }}
          />

          {hovered && !clicked && (
            <div style={styles.hoverPopup}>
              Meet Your Web Mentor
            </div>
          )}

          {clicked && (
            <div style={styles.clickPopup}>
              VocalNav Activated Successfully
            </div>
          )}
        </div>

      </div>

      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
            100% { transform: translateY(0px); }
          }

          @keyframes floatHover {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-16px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
};

const styles = {
  hero: {
    padding: "60px 0 100px 0", // Reduced top padding significantly (was 120px/140px)
    background: "white",
    overflow: "hidden"
  },

  container: {
    width: "90%",
    maxWidth: "1280px", // Increased max-width for better spacing
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "60px",
  },

  leftColumn: {
    flex: 1.1, // Giving text slightly more width
    textAlign: "left",
  },

  rightColumn: {
    flex: 0.9,
    display: "flex",
    justifyContent: "center",
    position: "relative",
    cursor: "pointer",
  },

  svgImage: {
    width: "100%",
    maxWidth: "600px", // Increased SVG size (was 520px)
    height: "auto",
    transition: "all 0.3s ease",
    filter: "drop-shadow(0px 25px 50px rgba(0,0,0,0.1))", // Deeper shadow for depth
  },

  hoverPopup: {
    position: "absolute",
    bottom: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#e0f2fe",
    color: "#0a192f",
    padding: "12px 22px",
    borderRadius: "12px",
    fontWeight: "600",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    whiteSpace: "nowrap",
    zIndex: 10
  },

  clickPopup: {
    position: "absolute",
    bottom: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#0a192f",
    color: "white",
    padding: "16px 30px",
    borderRadius: "16px",
    fontWeight: "600",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    whiteSpace: "nowrap",
    zIndex: 10
  },

  badge: {
    display: "inline-block",
    padding: "10px 20px",
    background: "#f1f5f9",
    borderRadius: "30px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#475569",
    marginBottom: "28px",
    border: "1px solid #e2e8f0"
  },

  title: {
    fontSize: "64px", // Increased Font Size (was 58px)
    fontWeight: "900",
    lineHeight: "1.1",
    marginBottom: "28px",
    color: "#0a192f",
    letterSpacing: "-1px"
  },

  gradient: {
    color: "#3b82f6",
    backgroundImage: "linear-gradient(90deg, #3b82f6, #60a5fa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "inline-block"
  },

  subtitle: {
    fontSize: "20px", // Increased Font Size (was 18px)
    color: "#64748b",
    marginBottom: "48px",
    maxWidth: "550px",
    lineHeight: "1.6"
  },

  btnGroup: {
    display: "flex",
    gap: "20px",
    marginBottom: "40px",
  },

  primaryBtn: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#0a192f",
    color: "white",
    border: "none",
    padding: "16px 36px", // Larger button touch target
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
    transition: "transform 0.2s ease"
  },

  secondaryBtn: {
    background: "white",
    border: "1px solid #e2e8f0",
    padding: "16px 36px", // Larger button touch target
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
    color: "#0a192f",
    transition: "all 0.3s ease",
  },

  secondaryBtnHover: {
    background: "#0a192f",
    color: "white",
    border: "1px solid #0a192f",
    transform: "translateY(-3px)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
  },

  downloadBox: {
    display: "inline-flex",
    alignItems: "center",
    gap: "12px",
    background: "#f8fafc",
    padding: "14px 24px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  downloadBoxHover: {
    background: "#0a192f",
    color: "white",
    transform: "translateY(-3px)",
    boxShadow: "0 12px 25px rgba(0,0,0,0.18)",
    border: "1px solid #0a192f"
  },

  downloadText: {
    fontWeight: "600",
    color: "#0a192f",
    fontSize: "15px"
  },
};

export default Hero;