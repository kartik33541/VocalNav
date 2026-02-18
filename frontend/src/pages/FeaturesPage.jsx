// import React, { useEffect, useRef, useState } from "react";
// import {
//   Brain,
//   Mic,
//   ShieldCheck,
//   Globe,
//   Chrome,
//   Accessibility,
//   EyeOff,
//   UserX,
//   Zap,
//   Layers,
//   Cpu,
//   Lock,
//   Download
// } from "lucide-react";

// const featureList = [
//   {
//     icon: <Brain size={36} />,
//     title: "AI Context Understanding",
//     desc: "VocalNav analyzes page hierarchy and semantic structure to understand user intent beyond simple keywords."
//   },
//   {
//     icon: <Mic size={36} />,
//     title: "Natural Voice Navigation",
//     desc: "Navigate complex web apps using conversational language. No more memorizing rigid voice commands."
//   },
//   {
//     icon: <Accessibility size={36} />,
//     title: "Adaptive Assistance Modes",
//     desc: "Tailored experiences for different cognitive and physical needs, ensuring the web is usable for everyone."
//   },
//   {
//     icon: <Globe size={36} />,
//     title: "Real-Time Web Interpretation",
//     desc: "Dynamic rendering of complex interfaces into simplified, voice-accessible elements in real-time."
//   },
//   {
//     icon: <ShieldCheck size={36} />,
//     title: "Privacy-First Architecture",
//     desc: "Processing happens locally where possible. We never sell your data or track your browsing history."
//   },
//   {
//     icon: <Chrome size={36} />,
//     title: "Seamless Chrome Integration",
//     desc: "A lightweight, powerful extension that works across all your favorite websites without slowing down."
//   }
// ];

// const accessibilityModes = [
//   {
//     mode: "Blind Mode",
//     icon: <EyeOff size={40} />,
//     color: "#3b82f6",
//     desc: "High-fidelity audio descriptions and spatial web awareness for non-visual navigation."
//   },
//   {
//     mode: "Illiterate Mode",
//     icon: <UserX size={40} />,
//     color: "#10b981",
//     desc: "Visual-to-voice translation and simplified iconography for users with reading difficulties."
//   },
//   {
//     mode: "Overwhelmed Mode",
//     icon: <Zap size={40} />,
//     color: "#f59e0b",
//     desc: "Cognitive load reduction that strips away clutter and focuses on essential tasks."
//   }
// ];

// const FeaturesPage = () => {
//   const [visibleSections, setVisibleSections] = useState({});
//   const sectionRefs = {
//     features: useRef(null),
//     modes: useRef(null),
//     architecture: useRef(null)
//   };

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
//           }
//         });
//       },
//       { threshold: 0.15 }
//     );

//     Object.values(sectionRefs).forEach((ref) => {
//       if (ref.current) observer.observe(ref.current);
//     });

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div style={styles.pageWrapper}>
//       {/* 1️⃣ HERO SECTION */}
//       <section style={styles.hero}>
//         <div style={styles.animatedBg}></div>
//         <div style={styles.heroContent}>
//           <p style={styles.badge}>REVOLUTIONIZING ACCESS</p>
//           <h1 style={styles.heroTitle}>The Intelligence Behind <span style={styles.gradientText}>VocalNav</span></h1>
//           <p style={styles.heroSubtitle}>
//             We combine advanced LLMs with browser-native hooks to create a seamless bridge between humans and the digital world.
//           </p>
//           <button 
//             style={styles.heroCta}
//             onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
//             onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
//           >
//             Start Exploring Features
//           </button>
//         </div>
//       </section>

//       {/* 2️⃣ CORE FEATURE GRID */}
//       <section id="features" style={styles.section} ref={sectionRefs.features}>
//         <div style={styles.sectionHeader}>
//           <h2 style={styles.sectionTitle}>Product Capabilities</h2>
//           <p style={styles.sectionSub}>Everything you need to navigate the web with confidence.</p>
//         </div>
//         <div style={styles.grid}>
//           {featureList.map((item, index) => (
//             <div
//               key={index}
//               style={{
//                 ...styles.card,
//                 ...(visibleSections.features ? styles.reveal : {})
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = "translateY(-12px)";
//                 e.currentTarget.style.boxShadow = "0 20px 40px rgba(59,130,246,0.15)";
//                 e.currentTarget.style.borderColor = "#3b82f6";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = "translateY(0)";
//                 e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
//                 e.currentTarget.style.borderColor = "transparent";
//               }}
//             >
//               <div style={styles.iconBox}>{item.icon}</div>
//               <h3 style={styles.cardTitle}>{item.title}</h3>
//               <p style={styles.desc}>{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 3️⃣ ACCESSIBILITY MODES SECTION */}
//       <section id="modes" style={styles.modesSection} ref={sectionRefs.modes}>
//         <div style={styles.sectionHeader}>
//           <h2 style={styles.sectionTitleWhite}>Inclusive by Design</h2>
//           <p style={styles.sectionSubWhite}>Custom-tailored interfaces for specific user needs.</p>
//         </div>
//         <div style={styles.modesGrid}>
//           {accessibilityModes.map((mode, index) => (
//             <div 
//               key={index} 
//               style={{
//                 ...styles.modeCard,
//                 borderLeft: `5px solid ${mode.color}`,
//                 ...(visibleSections.modes ? styles.reveal : {})
//               }}
//             >
//               <div style={{...styles.modeIcon, color: mode.color}}>{mode.icon}</div>
//               <h3 style={styles.modeTitle}>{mode.mode}</h3>
//               <p style={styles.modeDesc}>{mode.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 4️⃣ TECHNICAL ARCHITECTURE SECTION */}
//       <section id="architecture" style={styles.section} ref={sectionRefs.architecture}>
//         <div style={styles.sectionHeader}>
//           <h2 style={styles.sectionTitle}>The Architecture of Trust</h2>
//           <p style={styles.sectionSub}>How we ensure speed, reliability, and security.</p>
//         </div>
//         <div style={styles.archGrid}>
//           <div style={styles.archItem}>
//             <Layers color="#3b82f6" size={32} />
//             <h4>AI Analysis Layer</h4>
//             <p>On-device processing handles UI recognition for maximum speed.</p>
//           </div>
//           <div style={styles.archItem}>
//             <Cpu color="#3b82f6" size={32} />
//             <h4>Neural Synthesis</h4>
//             <p>Our cloud layer provides deep reasoning for complex conversational tasks.</p>
//           </div>
//           <div style={styles.archItem}>
//             <Lock color="#3b82f6" size={32} />
//             <h4>Zero-Knowledge Privacy</h4>
//             <p>Your audio and data are encrypted with keys only you possess.</p>
//           </div>
//         </div>
//       </section>

//       {/* 5️⃣ CTA SECTION */}
//       <section style={styles.ctaSection}>
//         <div style={styles.ctaContent}>
//           <h2 style={styles.ctaTitle}>Ready to Experience the Difference?</h2>
//           <p style={styles.ctaSubtitle}>Join the mission to make the web accessible to everyone, everywhere.</p>
//           <div style={styles.ctaButtonGroup}>
//             <button style={styles.primaryBtn}>Get Started Free</button>
//             <button style={styles.secondaryBtn}>
//               <Download size={18} /> Download Extension
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// const styles = {
//   pageWrapper: {
//     minHeight: "100vh",
//     background: "#ffffff",
//     overflowX: "hidden"
//   },
//   hero: {
//     height: "90vh",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     position: "relative",
//     overflow: "hidden",
//     textAlign: "center",
//     padding: "0 20px"
//   },
//   animatedBg: {
//     position: "absolute",
//     top: "-50%",
//     left: "-50%",
//     width: "200%",
//     height: "200%",
//     background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(255,255,255,0) 70%)",
//     animation: "pulse 15s infinite alternate",
//     zIndex: 1
//   },
//   heroContent: { position: "relative", zIndex: 2, maxWidth: "900px" },
//   badge: { color: "#3b82f6", fontWeight: "700", letterSpacing: "2px", fontSize: "14px", marginBottom: "20px" },
//   heroTitle: { fontSize: "clamp(40px, 8vw, 72px)", fontWeight: "900", color: "#0a192f", lineHeight: "1.1", marginBottom: "30px" },
//   gradientText: { background: "linear-gradient(90deg, #3b82f6, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
//   heroSubtitle: { fontSize: "22px", color: "#64748b", lineHeight: "1.6", marginBottom: "40px", maxWidth: "700px", margin: "0 auto 40px auto" },
//   heroCta: { background: "#0a192f", color: "white", padding: "18px 45px", borderRadius: "50px", border: "none", fontWeight: "600", fontSize: "18px", cursor: "pointer", transition: "all 0.3s ease" },
  
//   section: { padding: "120px 10%" },
//   sectionHeader: { textAlign: "center", marginBottom: "80px" },
//   sectionTitle: { fontSize: "42px", fontWeight: "800", color: "#0a192f", marginBottom: "15px" },
//   sectionSub: { fontSize: "18px", color: "#64748b" },
  
//   grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" },
//   card: { background: "#fff", padding: "50px 35px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid #f1f5f9", transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)", opacity: 0, transform: "translateY(30px)" },
//   reveal: { opacity: 1, transform: "translateY(0)" },
//   iconBox: { width: "70px", height: "70px", background: "#eff6ff", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b82f6", marginBottom: "25px" },
//   cardTitle: { fontSize: "22px", fontWeight: "700", color: "#0a192f", marginBottom: "15px" },
//   desc: { color: "#64748b", lineHeight: "1.7", fontSize: "16px" },

//   modesSection: { padding: "120px 10%", background: "#0a192f" },
//   sectionTitleWhite: { fontSize: "42px", fontWeight: "800", color: "#fff", marginBottom: "15px" },
//   sectionSubWhite: { fontSize: "18px", color: "#94a3b8" },
//   modesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" },
//   modeCard: { background: "rgba(255,255,255,0.03)", backdropFilter: "blur(10px)", padding: "40px", borderRadius: "20px", transition: "all 0.4s ease", opacity: 0, transform: "translateY(20px)" },
//   modeIcon: { marginBottom: "20px" },
//   modeTitle: { color: "#fff", fontSize: "24px", fontWeight: "700", marginBottom: "12px" },
//   modeDesc: { color: "#94a3b8", lineHeight: "1.6" },

//   archGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px", textAlign: "center" },
//   archItem: { padding: "20px" },
  
//   ctaSection: { padding: "100px 10%", background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)", textAlign: "center" },
//   ctaContent: { maxWidth: "800px", margin: "0 auto" },
//   ctaTitle: { fontSize: "48px", fontWeight: "900", color: "#0a192f", marginBottom: "20px" },
//   ctaSubtitle: { fontSize: "20px", color: "#64748b", marginBottom: "40px" },
//   ctaButtonGroup: { display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" },
//   primaryBtn: { background: "#3b82f6", color: "white", padding: "16px 35px", borderRadius: "12px", border: "none", fontWeight: "700", cursor: "pointer", fontSize: "16px" },
//   secondaryBtn: { background: "white", color: "#0a192f", padding: "16px 35px", borderRadius: "12px", border: "1px solid #e2e8f0", fontWeight: "700", cursor: "pointer", fontSize: "16px", display: "flex", alignItems: "center", gap: "10px" }
// };

// export default FeaturesPage;


import React, { useEffect, useRef, useState } from "react";
import {
  Brain,
  Mic,
  ShieldCheck,
  Globe,
  Chrome,
  Accessibility,
  EyeOff,
  UserX,
  Zap,
  Layers,
  Cpu,
  Lock,
  Download
} from "lucide-react";

const featureList = [
  {
    icon: <Brain size={36} />,
    title: "AI Context Understanding",
    desc: "VocalNav analyzes page hierarchy and semantic structure to understand user intent beyond simple keywords."
  },
  {
    icon: <Mic size={36} />,
    title: "Natural Voice Navigation",
    desc: "Navigate complex web apps using conversational language. No more memorizing rigid voice commands."
  },
  {
    icon: <Accessibility size={36} />,
    title: "Adaptive Assistance Modes",
    desc: "Tailored experiences for different cognitive and physical needs, ensuring the web is usable for everyone."
  },
  {
    icon: <Globe size={36} />,
    title: "Real-Time Web Interpretation",
    desc: "Dynamic rendering of complex interfaces into simplified, voice-accessible elements in real-time."
  },
  {
    icon: <ShieldCheck size={36} />,
    title: "Privacy-First Architecture",
    desc: "Processing happens locally where possible. We never sell your data or track your browsing history."
  },
  {
    icon: <Chrome size={36} />,
    title: "Seamless Chrome Integration",
    desc: "A lightweight, powerful extension that works across all your favorite websites without slowing down."
  }
];

const accessibilityModes = [
  {
    mode: "Blind Mode",
    icon: <EyeOff size={40} />,
    color: "#3b82f6",
    desc: "High-fidelity audio descriptions and spatial web awareness for non-visual navigation."
  },
  {
    mode: "Illiterate Mode",
    icon: <UserX size={40} />,
    color: "#10b981",
    desc: "Visual-to-voice translation and simplified iconography for users with reading difficulties."
  },
  {
    mode: "Overwhelmed Mode",
    icon: <Zap size={40} />,
    color: "#f59e0b",
    desc: "Cognitive load reduction that strips away clutter and focuses on essential tasks."
  }
];

const FeaturesPage = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = {
    features: useRef(null),
    modes: useRef(null),
    architecture: useRef(null)
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div style={styles.pageWrapper}>
      {/* 1️⃣ HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.animatedBg}></div>
        <div style={styles.heroContent}>
          <p style={styles.badge}>REVOLUTIONIZING ACCESS</p>
          <h1 style={styles.heroTitle}>The Intelligence Behind <span style={styles.gradientText}>VocalNav</span></h1>
          <p style={styles.heroSubtitle}>
            We combine advanced LLMs with browser-native hooks to create a seamless bridge between humans and the digital world.
          </p>
          <button 
            style={styles.heroCta}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            Start Exploring Features
          </button>
        </div>
      </section>

      {/* 2️⃣ CORE FEATURE GRID */}
      <section id="features" style={styles.section} ref={sectionRefs.features}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Product Capabilities</h2>
          <p style={styles.sectionSub}>Everything you need to navigate the web with confidence.</p>
        </div>
        <div style={styles.grid}>
          {featureList.map((item, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                ...(visibleSections.features ? styles.reveal : {})
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-12px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(59,130,246,0.15)";
                e.currentTarget.style.borderColor = "#3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <div style={styles.iconBox}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3️⃣ ACCESSIBILITY MODES SECTION */}
      <section id="modes" style={styles.modesSection} ref={sectionRefs.modes}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitleWhite}>Inclusive by Design</h2>
          <p style={styles.sectionSubWhite}>Custom-tailored interfaces for specific user needs.</p>
        </div>
        <div style={styles.modesGrid}>
          {accessibilityModes.map((mode, index) => (
            <div 
              key={index} 
              style={{
                ...styles.modeCard,
                borderLeft: `5px solid ${mode.color}`,
                ...(visibleSections.modes ? styles.reveal : {})
              }}
            >
              <div style={{...styles.modeIcon, color: mode.color}}>{mode.icon}</div>
              <h3 style={styles.modeTitle}>{mode.mode}</h3>
              <p style={styles.modeDesc}>{mode.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4️⃣ TECHNICAL ARCHITECTURE SECTION (ENHANCED) */}
      <section id="architecture" style={styles.section} ref={sectionRefs.architecture}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>The Architecture of Trust</h2>
          <p style={styles.sectionSub}>How we ensure speed, reliability, and security.</p>
        </div>
        <div style={styles.archGrid}>
          {[
            { icon: <Layers size={32} />, title: "AI Analysis Layer", text: "On-device processing handles UI recognition for maximum speed." },
            { icon: <Cpu size={32} />, title: "Neural Synthesis", text: "Our cloud layer provides deep reasoning for complex conversational tasks." },
            { icon: <Lock size={32} />, title: "Zero-Knowledge Privacy", text: "Your audio and data are encrypted with keys only you possess." }
          ].map((arch, i) => (
            <div 
              key={i} 
              style={styles.archItem}
              onMouseEnter={(e) => {
                const icon = e.currentTarget.querySelector('.arch-icon');
                if(icon) icon.style.transform = "scale(1.2) rotate(5deg)";
                e.currentTarget.style.background = "#eff6ff";
                e.currentTarget.style.boxShadow = "0 15px 30px rgba(59,130,246,0.08)";
              }}
              onMouseLeave={(e) => {
                const icon = e.currentTarget.querySelector('.arch-icon');
                if(icon) icon.style.transform = "scale(1) rotate(0deg)";
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="arch-icon" style={styles.archIconWrapper}>{arch.icon}</div>
              <h4 style={styles.archHeading}>{arch.title}</h4>
              <p style={styles.archText}>{arch.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5️⃣ CTA SECTION (ENHANCED) */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Ready to Experience the Difference?</h2>
          <p style={styles.ctaSubtitle}>Join the mission to make the web accessible to everyone, everywhere.</p>
          <div style={styles.ctaButtonGroup}>
            <button 
              style={styles.primaryBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px) scale(1.05)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(59,130,246,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Get Started Free
            </button>
            <button 
              style={styles.secondaryBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3b82f6";
                e.currentTarget.style.background = "#f0f7ff";
                e.currentTarget.style.color = "#3b82f6";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e2e8f0";
                e.currentTarget.style.background = "white";
                e.currentTarget.style.color = "#0a192f";
              }}
            >
              <Download size={18} /> Download Extension
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  pageWrapper: { minHeight: "100vh", background: "#ffffff", overflowX: "hidden" },
  hero: { height: "90vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", textAlign: "center", padding: "0 20px" },
  animatedBg: { position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(255,255,255,0) 70%)", animation: "pulse 15s infinite alternate", zIndex: 1 },
  heroContent: { position: "relative", zIndex: 2, maxWidth: "900px" },
  badge: { color: "#3b82f6", fontWeight: "700", letterSpacing: "2px", fontSize: "14px", marginBottom: "20px" },
  heroTitle: { fontSize: "clamp(40px, 8vw, 72px)", fontWeight: "900", color: "#0a192f", lineHeight: "1.1", marginBottom: "30px" },
  gradientText: { background: "linear-gradient(90deg, #3b82f6, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  heroSubtitle: { fontSize: "22px", color: "#64748b", lineHeight: "1.6", marginBottom: "40px", maxWidth: "700px", margin: "0 auto 40px auto" },
  heroCta: { background: "#0a192f", color: "white", padding: "18px 45px", borderRadius: "50px", border: "none", fontWeight: "600", fontSize: "18px", cursor: "pointer", transition: "all 0.3s ease" },
  
  section: { padding: "120px 10%" },
  sectionHeader: { textAlign: "center", marginBottom: "80px" },
  sectionTitle: { fontSize: "42px", fontWeight: "800", color: "#0a192f", marginBottom: "15px" },
  sectionSub: { fontSize: "18px", color: "#64748b" },
  
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px" },
  card: { background: "#fff", padding: "50px 35px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid #f1f5f9", transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)", opacity: 0, transform: "translateY(30px)" },
  reveal: { opacity: 1, transform: "translateY(0)" },
  iconBox: { width: "70px", height: "70px", background: "#eff6ff", borderRadius: "18px", display: "flex", alignItems: "center", justifyContent: "center", color: "#3b82f6", marginBottom: "25px" },
  cardTitle: { fontSize: "22px", fontWeight: "700", color: "#0a192f", marginBottom: "15px" },
  desc: { color: "#64748b", lineHeight: "1.7", fontSize: "16px" },

  modesSection: { padding: "120px 10%", background: "#0a192f" },
  sectionTitleWhite: { fontSize: "42px", fontWeight: "800", color: "#fff", marginBottom: "15px" },
  sectionSubWhite: { fontSize: "18px", color: "#94a3b8" },
  modesGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" },
  modeCard: { background: "rgba(255,255,255,0.03)", backdropFilter: "blur(10px)", padding: "40px", borderRadius: "20px", transition: "all 0.4s ease", opacity: 0, transform: "translateY(20px)" },
  modeIcon: { marginBottom: "20px" },
  modeTitle: { color: "#fff", fontSize: "24px", fontWeight: "700", marginBottom: "12px" },
  modeDesc: { color: "#94a3b8", lineHeight: "1.6" },

  archGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px", textAlign: "center" },
  archItem: { padding: "40px 20px", borderRadius: "24px", transition: "all 0.4s ease", cursor: "default" },
  archIconWrapper: { display: "inline-block", color: "#3b82f6", marginBottom: "20px", transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)" },
  archHeading: { fontSize: "20px", fontWeight: "700", color: "#0a192f", marginBottom: "12px" },
  archText: { fontSize: "15px", color: "#64748b", lineHeight: "1.6" },
  
  ctaSection: { padding: "120px 10%", background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)", textAlign: "center" },
  ctaContent: { maxWidth: "800px", margin: "0 auto" },
  ctaTitle: { fontSize: "48px", fontWeight: "900", color: "#0a192f", marginBottom: "20px" },
  ctaSubtitle: { fontSize: "20px", color: "#64748b", marginBottom: "40px" },
  ctaButtonGroup: { display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" },
  primaryBtn: { background: "#3b82f6", color: "white", padding: "18px 40px", borderRadius: "14px", border: "none", fontWeight: "700", cursor: "pointer", fontSize: "17px", transition: "all 0.3s ease" },
  secondaryBtn: { background: "white", color: "#0a192f", padding: "18px 40px", borderRadius: "14px", border: "1px solid #e2e8f0", fontWeight: "700", cursor: "pointer", fontSize: "17px", display: "flex", alignItems: "center", gap: "12px", transition: "all 0.3s ease" }
};

export default FeaturesPage;