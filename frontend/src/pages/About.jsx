// import React, { useEffect, useRef, useState } from "react";
// import { 
//   Target, 
//   Users, 
//   ShieldCheck, 
//   Cpu, 
//   Mail, 
//   Phone, 
//   ArrowRight,
//   Sparkles,
//   Layers,
//   Lock,
//   Search,
//   BookOpen,
//   Camera,
//   Eye
// } from "lucide-react";

// const About = () => {
//   const [reveal, setReveal] = useState(false);
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setReveal(true);
//       },
//       { threshold: 0.1 }
//     );
//     if (scrollRef.current) observer.observe(scrollRef.current);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div style={styles.pageWrapper}>
//       {/* 1️⃣ HERO SECTION */}
//       <section style={styles.hero}>
//         <div style={styles.heroBlob}></div>
//         <div style={styles.container}>
//           <div style={styles.badge}>
//             <Sparkles size={14} /> <span>Redefining Interaction</span>
//           </div>
//           <h1 style={styles.heroTitle}>Humanizing the Web <br />through <span style={styles.gradientText}>AI Intelligence</span></h1>
//           <p style={styles.heroSubtitle}>
//             VocalNav is more than a tool—it's a digital bridge built to ensure that no user is left behind in an increasingly complex digital world.
//           </p>
//         </div>
//       </section>

//       {/* 2️⃣ NARRATIVE SECTION */}
//       <section style={styles.sectionLight}>
//         <div style={styles.container}>
//           <div style={styles.narrativeGrid}>
//             <div style={styles.narrativeCard}>
//               <h2 style={styles.sectionTitle}>What is VocalNav?</h2>
//               <p style={styles.paragraph}>
//                 VocalNav is a browser-based intelligent assistant that transforms how users interact with websites. Instead of forcing individuals to adapt to complex digital interfaces, VocalNav adapts the web to the user.
//               </p>
//               <p style={styles.paragraph}>
//                 Through intelligent structure analysis, voice interaction, and personalized interface modes, we simplify navigation for those facing accessibility challenges.
//               </p>
//             </div>
//             <div style={styles.problemCard}>
//               <h2 style={styles.sectionTitleWhite}>The Accessibility Gap</h2>
//               <p style={styles.paragraphWhite}>
//                 Modern websites prioritize aesthetics over accessibility. This creates a "Digital Inequality" where complex layouts become insurmountable walls.
//               </p>
//               <p style={styles.paragraphWhite}>
//                 Traditional tools merely read text; VocalNav interprets <strong>intent</strong>. We solve cognitive overload by restructuring the web into a guided experience.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 3️⃣ THE PILLARS OF OUR TECHNOLOGY */}
//       <section style={styles.sectionSoft}>
//         <div style={styles.container}>
//           <h2 style={styles.pillarMainHeading}>
//             The Pillars of Our Technology
//           </h2>
//           <div style={styles.pillarGrid}>
//             {[
//               { title: "AI-Driven DOM Understanding", desc: "Our engine maps the Document Object Model (DOM) in real-time, identifying critical paths for navigation.", icon: <Cpu /> },
//               { title: "Mode-Based Adaptation", desc: "Whether it's Blind Mode or Overwhelmed Mode, our UI morphs to match specific cognitive comfort zones.", icon: <Target /> },
//               { title: "Real Voice Interaction", desc: "No rigid commands. Users speak naturally, and our AI translates intent into browser actions.", icon: <Users /> },
//               { title: "Privacy-First Architecture", desc: "We use local processing to ensure your data stays where it belongs—with you.", icon: <ShieldCheck /> }
//             ].map((pillar, i) => (
//               <div 
//                 key={i} 
//                 className="hover-card"
//                 style={{
//                     ...styles.pillarCard,
//                     animation: `humanFloat ${3 + i}s ease-in-out infinite` 
//                 }}
//               >
//                 <div style={styles.pillarIcon}>{pillar.icon}</div>
//                 <h3 style={styles.pillarTitle}>{pillar.title}</h3>
//                 <p style={styles.pillarDesc}>{pillar.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 4️⃣ MODERN FRAMEWORK SECTION (TECHNICAL CORE) */}
//       <section style={styles.frameworkSection}>
//         <div style={styles.container}>
//             <div style={{textAlign: 'center', marginBottom: '60px'}}>
//                 <h2 style={styles.frameworkTitle}>Intelligent Core Architecture</h2>
//                 <p style={styles.frameworkSubtitle}>
//                     VocalNav is built on advanced AI architecture combining intelligent retrieval, adaptive learning models, and proactive security layers.
//                 </p>
//             </div>

//             <div style={styles.frameworkGrid}>
//                 {[
//                     { 
//                         title: "Retrieval-Augmented Generation (RAG)", 
//                         icon: <Search />,
//                         text: "Leverages RAG to combine real-time DOM retrieval with generative AI, ensuring explanations are accurate to the live browsing environment." 
//                     },
//                     { 
//                         title: "Bloom’s Cognitive Domain", 
//                         icon: <BookOpen />,
//                         text: "Dynamically adapts explanation depth based on cognitive levels, transforming complex browsing into guided comprehension." 
//                     },
//                     { 
//                         title: "MSS – Multi-Screenshot System", 
//                         icon: <Camera />,
//                         text: "A hybrid visual + DOM intelligence engine that understands layout shifts and dynamic UI changes through visual perception." 
//                     },
//                     { 
//                         title: "Scam Detection & Prevention", 
//                         icon: <ShieldCheck />,
//                         text: "A proactive security layer identifying phishing patterns and manipulative UI dark patterns to safeguard every interaction." 
//                     }
//                 ].map((item, i) => (
//                     <div key={i} className="framework-card-hover" style={styles.frameworkCard}>
//                         <div style={styles.frameworkIconBox}>{item.icon}</div>
//                         <h3 style={styles.frameworkHeading}>{item.title}</h3>
//                         <p style={styles.frameworkText}>{item.text}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//       </section>

//       {/* 5️⃣ MISSION & ROADMAP */}
//       <section style={styles.sectionDark} ref={scrollRef}>
//         <div style={styles.container}>
//           <div style={styles.missionHeader}>
//             <h2 style={styles.sectionTitleWhite}>Our Mission & Vision</h2>
//             <p style={styles.paragraphWhite}>
//               We believe accessibility should be the default. We are committed to building research-driven AI that empowers every individual.
//             </p>
//           </div>
          
//           <div style={styles.roadmapContainer}>
//             <div style={{...styles.roadmapLine, height: reveal ? "100%" : "0%"}}></div>
//             {[
//               { year: "Phase 1", task: "Core Engine & DOM Analysis Research" },
//               { year: "Phase 2", task: "Adaptive Modes & Voice Synthesis Beta" },
//               { year: "Phase 3", task: "Cross-Platform Extension Scalability" }
//             ].map((step, i) => (
//               <div key={i} style={{...styles.roadmapItem, opacity: reveal ? 1 : 0}}>
//                 <div style={styles.roadmapDot}></div>
//                 <h4 style={styles.roadmapYear}>{step.year}</h4>
//                 <p style={styles.roadmapTask}>{step.task}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 6️⃣ CONTACT SECTION */}
//       <section style={styles.contactSection}>
//         <div style={styles.container}>
//           <div style={styles.contactGlass}>
//             <h2 style={styles.sectionTitleWhite}>Let's Connect</h2>
//             <p style={styles.paragraphWhite}>
//               Whether you're a researcher or a developer, we'd love to hear from you.
//             </p>
//             <div style={styles.contactLinkGrid}>
//               <div className="contact-item" style={styles.contactInfo}>
//                 <Mail size={20} />
//                 <span>kartikrawat@example.com</span>
//               </div>
//               <div className="contact-item" style={styles.contactInfo}>
//                 <Phone size={20} />
//                 <span>+91 98765 43210</span>
//               </div>
//             </div>
//             <button className="cta-button-hover" style={styles.finalCta}>
//               Join the Mission <ArrowRight size={18} />
//             </button>
//           </div>
//         </div>
//       </section>

//       <style>
//         {`
//           @keyframes humanFloat {
//             0% { transform: translateY(0px); }
//             50% { transform: translateY(-10px); }
//             100% { transform: translateY(0px); }
//           }
//           .hover-card:hover {
//             transform: translateY(-15px) scale(1.02);
//             box-shadow: 0 25px 50px rgba(59,130,246,0.15);
//             border-color: #3b82f6 !important;
//           }
//           .framework-card-hover:hover {
//             transform: translateY(-12px);
//             box-shadow: 0 25px 60px rgba(59,130,246,0.18);
//             border: 1px solid rgba(59,130,246,0.3) !important;
//             background: #fff !important;
//           }
//           .contact-item:hover {
//             color: #3b82f6 !important;
//           }
//           .cta-button-hover:hover {
//             background: #2563eb !important;
//             transform: scale(1.05);
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// const styles = {
//   pageWrapper: { background: "#ffffff", overflowX: "hidden" },
//   container: { maxWidth: "1100px", margin: "0 auto", padding: "0 25px" },
  
//   hero: { padding: "160px 0 120px 0", textAlign: "center", position: "relative", background: "#0a192f" },
//   heroBlob: { position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "400px", background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)", zIndex: 0 },
//   badge: { display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 16px", borderRadius: "100px", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", color: "#3b82f6", fontSize: "13px", fontWeight: "600", marginBottom: "30px", position: "relative" },
//   heroTitle: { fontSize: "clamp(32px, 5vw, 64px)", fontWeight: "900", color: "#fff", lineHeight: "1.1", marginBottom: "30px", position: "relative" },
//   gradientText: { background: "linear-gradient(90deg, #3b82f6, #93c5fd)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
//   heroSubtitle: { fontSize: "20px", color: "#94a3b8", maxWidth: "800px", margin: "0 auto", lineHeight: "1.6", position: "relative" },

//   sectionLight: { padding: "100px 0" },
//   narrativeGrid: { display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "40px", alignItems: "stretch" },
//   narrativeCard: { padding: "50px", background: "#f8fafc", borderRadius: "30px" },
//   problemCard: { padding: "50px", background: "#0a192f", borderRadius: "30px" },

//   sectionSoft: { padding: "120px 0", background: "#fff" },
//   pillarMainHeading: { fontSize: "48px", fontWeight: "900", color: "#0a192f", textAlign: "center", marginBottom: "60px" },
//   pillarGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "30px" },
//   pillarCard: { padding: "45px 35px", border: "1px solid #f1f5f9", borderRadius: "28px", transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)", background: "#fff", cursor: "pointer" },
//   pillarIcon: { color: "#3b82f6", marginBottom: "20px" },
//   pillarTitle: { fontSize: "21px", fontWeight: "700", marginBottom: "15px", color: "#0a192f" },
//   pillarDesc: { fontSize: "15px", color: "#64748b", lineHeight: "1.7" },

//   frameworkSection: { padding: "140px 0", background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)" },
//   frameworkTitle: { fontSize: "48px", fontWeight: "900", color: "#0a192f", marginBottom: "20px" },
//   frameworkSubtitle: { fontSize: "18px", color: "#64748b", maxWidth: "800px", margin: "0 auto 80px auto", lineHeight: "1.7" },
//   frameworkGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px" },
//   frameworkCard: { background: "#ffffff", padding: "50px 35px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid rgba(59,130,246,0.05)", transition: "all 0.35s ease", cursor: "pointer" },
//   frameworkIconBox: { color: "#3b82f6", marginBottom: "25px", transform: "scale(1.1)" },
//   frameworkHeading: { fontSize: "22px", fontWeight: "700", color: "#0a192f", marginBottom: "20px" },
//   frameworkText: { fontSize: "15px", color: "#64748b", lineHeight: "1.7" },

//   sectionDark: { padding: "120px 0", background: "#0a192f" },
//   missionHeader: { maxWidth: "700px", marginBottom: "80px" },
//   roadmapContainer: { position: "relative", paddingLeft: "40px" },
//   roadmapLine: { position: "absolute", left: "4px", top: 0, width: "2px", background: "#3b82f6", transition: "height 1.5s ease" },
//   roadmapItem: { position: "relative", marginBottom: "40px", transition: "all 0.6s ease" },
//   roadmapDot: { position: "absolute", left: "-40px", top: "5px", width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6" },
//   roadmapYear: { color: "#3b82f6", fontSize: "14px", fontWeight: "700", textTransform: "uppercase" },
//   roadmapTask: { color: "#fff", fontSize: "18px", marginTop: "5px" },

//   contactSection: { padding: "100px 0", background: "#f8fafc" },
//   contactGlass: { background: "#0a192f", padding: "80px 50px", borderRadius: "40px", textAlign: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.2)" },
//   contactLinkGrid: { display: "flex", justifyContent: "center", gap: "40px", margin: "40px 0", flexWrap: "wrap" },
//   contactInfo: { display: "flex", alignItems: "center", gap: "10px", color: "#fff", fontSize: "16px", cursor: "pointer", transition: "color 0.3s ease" },
//   finalCta: { display: "inline-flex", alignItems: "center", gap: "10px", background: "#3b82f6", color: "#fff", padding: "16px 40px", borderRadius: "12px", border: "none", fontWeight: "700", cursor: "pointer", transition: "all 0.3s ease" },

//   sectionTitle: { fontSize: "36px", fontWeight: "800", marginBottom: "25px", color: "#0a192f" },
//   sectionTitleWhite: { fontSize: "36px", fontWeight: "800", marginBottom: "25px", color: "#fff" },
//   paragraph: { fontSize: "17px", lineHeight: "1.8", marginBottom: "20px", color: "#475569" },
//   paragraphWhite: { fontSize: "17px", lineHeight: "1.8", marginBottom: "20px", color: "#cbd5e1" }
// };

// export default About;

import React, { useEffect, useRef, useState } from "react";
import { 
  Target, 
  Users, 
  ShieldCheck, 
  Cpu, 
  Mail, 
  Phone, 
  ArrowRight,
  Sparkles,
  Layers,
  Lock,
  Search,
  BookOpen,
  Camera,
  Eye
} from "lucide-react";

const About = () => {
  const [reveal, setReveal] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setReveal(true);
      },
      { threshold: 0.1 }
    );
    if (scrollRef.current) observer.observe(scrollRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={styles.pageWrapper}>
      {/* 1️⃣ ENHANCED DYNAMIC HERO SECTION */}
      <section style={styles.hero}>
        {/* Animated Background Elements */}
        <div style={styles.heroMesh}></div>
        <div style={{...styles.heroBlob, ...styles.blob1}}></div>
        <div style={{...styles.heroBlob, ...styles.blob2}}></div>
        
        <div style={styles.container}>
          <div style={styles.heroContentWrapper}>
            <div style={styles.badge}>
              <Sparkles size={14} style={styles.sparkleIcon} /> 
              <span>Redefining Interaction</span>
            </div>
            
            <h1 style={styles.heroTitle}>
              Humanizing the Web <br />
              through <span style={styles.gradientText}>AI Intelligence</span>
            </h1>
            
            <p style={styles.heroSubtitle}>
              VocalNav is more than a tool—it's a digital bridge built to ensure that 
              no user is left behind in an increasingly complex digital world.
            </p>

            <div style={styles.heroVisualTrigger}>
                <div style={styles.scrollIndicator}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 2️⃣ NARRATIVE SECTION */}
      <section style={styles.sectionLight}>
        <div style={styles.container}>
          <div style={styles.narrativeGrid}>
            <div style={styles.narrativeCard}>
              <h2 style={styles.sectionTitle}>What is VocalNav?</h2>
              <p style={styles.paragraph}>
                VocalNav is a browser-based intelligent assistant that transforms how users interact with websites. Instead of forcing individuals to adapt to complex digital interfaces, VocalNav adapts the web to the user.
              </p>
              <p style={styles.paragraph}>
                Through intelligent structure analysis, voice interaction, and personalized interface modes, we simplify navigation for those facing accessibility challenges.
              </p>
            </div>
            <div style={styles.problemCard}>
              <h2 style={styles.sectionTitleWhite}>The Accessibility Gap</h2>
              <p style={styles.paragraphWhite}>
                Modern websites prioritize aesthetics over accessibility. This creates a "Digital Inequality" where complex layouts become insurmountable walls.
              </p>
              <p style={styles.paragraphWhite}>
                Traditional tools merely read text; VocalNav interprets <strong>intent</strong>. We solve cognitive overload by restructuring the web into a guided experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ THE PILLARS OF OUR TECHNOLOGY */}
      <section style={styles.sectionSoft}>
        <div style={styles.container}>
          <h2 style={styles.pillarMainHeading}>
            The Pillars of Our Technology
          </h2>
          <div style={styles.pillarGrid}>
            {[
              { title: "AI-Driven DOM Understanding", desc: "Our engine maps the Document Object Model (DOM) in real-time, identifying critical paths for navigation.", icon: <Cpu /> },
              { title: "Mode-Based Adaptation", desc: "Whether it's Blind Mode or Overwhelmed Mode, our UI morphs to match specific cognitive comfort zones.", icon: <Target /> },
              { title: "Real Voice Interaction", desc: "No rigid commands. Users speak naturally, and our AI translates intent into browser actions.", icon: <Users /> },
              { title: "Privacy-First Architecture", desc: "We use local processing to ensure your data stays where it belongs—with you.", icon: <ShieldCheck /> }
            ].map((pillar, i) => (
              <div 
                key={i} 
                className="hover-card"
                style={{
                    ...styles.pillarCard,
                    animation: `humanFloat ${3 + i}s ease-in-out infinite` 
                }}
              >
                <div style={styles.pillarIcon}>{pillar.icon}</div>
                <h3 style={styles.pillarTitle}>{pillar.title}</h3>
                <p style={styles.pillarDesc}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4️⃣ MODERN FRAMEWORK SECTION (TECHNICAL CORE) */}
      <section style={styles.frameworkSection}>
        <div style={styles.container}>
            <div style={{textAlign: 'center', marginBottom: '60px'}}>
                <h2 style={styles.frameworkTitle}>Intelligent Core Architecture</h2>
                <p style={styles.frameworkSubtitle}>
                    VocalNav is built on advanced AI architecture combining intelligent retrieval, adaptive learning models, and proactive security layers.
                </p>
            </div>

            <div style={styles.frameworkGrid}>
                {[
                    { 
                        title: "Retrieval-Augmented Generation (RAG)", 
                        icon: <Search />,
                        text: "Leverages RAG to combine real-time DOM retrieval with generative AI, ensuring explanations are accurate to the live browsing environment." 
                    },
                    { 
                        title: "Bloom’s Cognitive Domain", 
                        icon: <BookOpen />,
                        text: "Dynamically adapts explanation depth based on cognitive levels, transforming complex browsing into guided comprehension." 
                    },
                    { 
                        title: "MSS – Multi-Screenshot System", 
                        icon: <Camera />,
                        text: "A hybrid visual + DOM intelligence engine that understands layout shifts and dynamic UI changes through visual perception." 
                    },
                    { 
                        title: "Scam Detection & Prevention", 
                        icon: <ShieldCheck />,
                        text: "A proactive security layer identifying phishing patterns and manipulative UI dark patterns to safeguard every interaction." 
                    }
                ].map((item, i) => (
                    <div key={i} className="framework-card-hover" style={styles.frameworkCard}>
                        <div style={styles.frameworkIconBox}>{item.icon}</div>
                        <h3 style={styles.frameworkHeading}>{item.title}</h3>
                        <p style={styles.frameworkText}>{item.text}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 5️⃣ MISSION & ROADMAP */}
      <section style={styles.sectionDark} ref={scrollRef}>
        <div style={styles.container}>
          <div style={styles.missionHeader}>
            <h2 style={styles.sectionTitleWhite}>Our Mission & Vision</h2>
            <p style={styles.paragraphWhite}>
              We believe accessibility should be the default. We are committed to building research-driven AI that empowers every individual.
            </p>
          </div>
          
          <div style={styles.roadmapContainer}>
            <div style={{...styles.roadmapLine, height: reveal ? "100%" : "0%"}}></div>
            {[
              { year: "Phase 1", task: "Core Engine & DOM Analysis Research" },
              { year: "Phase 2", task: "Adaptive Modes & Voice Synthesis Beta" },
              { year: "Phase 3", task: "Cross-Platform Extension Scalability" }
            ].map((step, i) => (
              <div key={i} style={{...styles.roadmapItem, opacity: reveal ? 1 : 0}}>
                <div style={styles.roadmapDot}></div>
                <h4 style={styles.roadmapYear}>{step.year}</h4>
                <p style={styles.roadmapTask}>{step.task}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6️⃣ CONTACT SECTION */}
      <section style={styles.contactSection}>
        <div style={styles.container}>
          <div style={styles.contactGlass}>
            <h2 style={styles.sectionTitleWhite}>Let's Connect</h2>
            <p style={styles.paragraphWhite}>
              Whether you're a researcher or a developer, we'd love to hear from you.
            </p>
            <div style={styles.contactLinkGrid}>
              <div className="contact-item" style={styles.contactInfo}>
                <Mail size={20} />
                <span>kartikrawat@example.com</span>
              </div>
              <div className="contact-item" style={styles.contactInfo}>
                <Phone size={20} />
                <span>+91 98765 43210</span>
              </div>
            </div>
            <button className="cta-button-hover" style={styles.finalCta}>
              Join the Mission <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <style>
        {`
          @keyframes humanFloat {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
          @keyframes heroReveal {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes meshMove {
            0% { background-position: 0% 0%; }
            100% { background-position: 100% 100%; }
          }
          @keyframes blobFloat {
            0% { transform: translate(-50%, -50%) scale(1); }
            100% { transform: translate(-45%, -55%) scale(1.1); }
          }
          @keyframes scrollPulse {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(10px); opacity: 0; }
          }

          .hover-card:hover {
            transform: translateY(-15px) scale(1.02);
            box-shadow: 0 25px 50px rgba(59,130,246,0.15);
            border-color: #3b82f6 !important;
          }
          .framework-card-hover:hover {
            transform: translateY(-12px);
            box-shadow: 0 25px 60px rgba(59,130,246,0.18);
            border: 1px solid rgba(59,130,246,0.3) !important;
            background: #fff !important;
          }
          .contact-item:hover {
            color: #3b82f6 !important;
          }
          .cta-button-hover:hover {
            background: #2563eb !important;
            transform: scale(1.05);
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  pageWrapper: { background: "#ffffff", overflowX: "hidden" },
  container: { maxWidth: "1100px", margin: "0 auto", padding: "0 25px" },
  
  // ENHANCED HERO STYLES
  hero: { 
    height: "90vh", 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center", 
    position: "relative", 
    overflow: "hidden", 
    textAlign: "center", 
    padding: "0 20px",
    background: "#0a192f" 
  },
  heroMesh: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.15,
    backgroundImage: `linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)`,
    backgroundSize: "50px 50px",
    animation: "meshMove 20s linear infinite",
    zIndex: 1
  },
  heroBlob: {
    position: "absolute",
    borderRadius: "50%",
    filter: "blur(80px)",
    zIndex: 0,
    animation: "blobFloat 10s ease-in-out infinite alternate"
  },
  blob1: {
    top: "20%",
    left: "20%",
    width: "400px",
    height: "400px",
    background: "rgba(59, 130, 246, 0.2)"
  },
  blob2: {
    bottom: "10%",
    right: "10%",
    width: "500px",
    height: "500px",
    background: "rgba(147, 197, 253, 0.1)"
  },
  heroContentWrapper: {
    position: "relative",
    zIndex: 5,
    animation: "heroReveal 1.2s ease-out forwards"
  },
  badge: { 
    display: "inline-flex", 
    alignItems: "center", 
    gap: "8px", 
    padding: "10px 20px", 
    borderRadius: "100px", 
    background: "rgba(255, 255, 255, 0.05)", 
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(59,130,246,0.3)", 
    color: "#3b82f6", 
    fontSize: "14px", 
    fontWeight: "700", 
    marginBottom: "30px",
    boxShadow: "0 0 20px rgba(59,130,246,0.2)"
  },
  sparkleIcon: {
    animation: "humanFloat 2s ease-in-out infinite"
  },
  heroTitle: { 
    fontSize: "clamp(42px, 6vw, 78px)", 
    fontWeight: "900", 
    color: "#fff", 
    lineHeight: "1.1", 
    marginBottom: "35px",
    letterSpacing: "-1px"
  },
  gradientText: { 
    background: "linear-gradient(90deg, #3b82f6, #93c5fd, #3b82f6)", 
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text", 
    WebkitTextFillColor: "transparent",
    animation: "meshMove 5s linear infinite"
  },
  heroSubtitle: { 
    fontSize: "22px", 
    color: "#94a3b8", 
    maxWidth: "850px", 
    margin: "0 auto", 
    lineHeight: "1.6" 
  },
  heroVisualTrigger: {
    marginTop: "60px",
    display: "flex",
    justifyContent: "center"
  },
  scrollIndicator: {
    width: "30px",
    height: "50px",
    border: "2px solid rgba(148, 163, 184, 0.3)",
    borderRadius: "20px",
    position: "relative",
    "&::before": {
        content: '""',
        position: "absolute",
        top: "10px",
        left: "50%",
        width: "6px",
        height: "6px",
        background: "#3b82f6",
        borderRadius: "50%",
        transform: "translateX(-50%)",
        animation: "scrollPulse 2s infinite"
    }
  },

  // REST OF THE STYLES (Preserved)
  sectionLight: { padding: "100px 0" },
  narrativeGrid: { display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "40px", alignItems: "stretch" },
  narrativeCard: { padding: "50px", background: "#f8fafc", borderRadius: "30px" },
  problemCard: { padding: "50px", background: "#0a192f", borderRadius: "30px" },

  sectionSoft: { padding: "120px 0", background: "#fff" },
  pillarMainHeading: { fontSize: "48px", fontWeight: "900", color: "#0a192f", textAlign: "center", marginBottom: "60px" },
  pillarGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "30px" },
  pillarCard: { padding: "45px 35px", border: "1px solid #f1f5f9", borderRadius: "28px", transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)", background: "#fff", cursor: "pointer" },
  pillarIcon: { color: "#3b82f6", marginBottom: "20px" },
  pillarTitle: { fontSize: "21px", fontWeight: "700", marginBottom: "15px", color: "#0a192f" },
  pillarDesc: { fontSize: "15px", color: "#64748b", lineHeight: "1.7" },

  frameworkSection: { padding: "140px 0", background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)" },
  frameworkTitle: { fontSize: "48px", fontWeight: "900", color: "#0a192f", marginBottom: "20px" },
  frameworkSubtitle: { fontSize: "18px", color: "#64748b", maxWidth: "800px", margin: "0 auto 80px auto", lineHeight: "1.7" },
  frameworkGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px" },
  frameworkCard: { background: "#ffffff", padding: "50px 35px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid rgba(59,130,246,0.05)", transition: "all 0.35s ease", cursor: "pointer" },
  frameworkIconBox: { color: "#3b82f6", marginBottom: "25px", transform: "scale(1.1)" },
  frameworkHeading: { fontSize: "22px", fontWeight: "700", color: "#0a192f", marginBottom: "20px" },
  frameworkText: { fontSize: "15px", color: "#64748b", lineHeight: "1.7" },

  sectionDark: { padding: "120px 0", background: "#0a192f" },
  missionHeader: { maxWidth: "700px", marginBottom: "80px" },
  roadmapContainer: { position: "relative", paddingLeft: "40px" },
  roadmapLine: { position: "absolute", left: "4px", top: 0, width: "2px", background: "#3b82f6", transition: "height 1.5s ease" },
  roadmapItem: { position: "relative", marginBottom: "40px", transition: "all 0.6s ease" },
  roadmapDot: { position: "absolute", left: "-40px", top: "5px", width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6" },
  roadmapYear: { color: "#3b82f6", fontSize: "14px", fontWeight: "700", textTransform: "uppercase" },
  roadmapTask: { color: "#fff", fontSize: "18px", marginTop: "5px" },

  contactSection: { padding: "100px 0", background: "#f8fafc" },
  contactGlass: { background: "#0a192f", padding: "80px 50px", borderRadius: "40px", textAlign: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.2)" },
  contactLinkGrid: { display: "flex", justifyContent: "center", gap: "40px", margin: "40px 0", flexWrap: "wrap" },
  contactInfo: { display: "flex", alignItems: "center", gap: "10px", color: "#fff", fontSize: "16px", cursor: "pointer", transition: "color 0.3s ease" },
  finalCta: { display: "inline-flex", alignItems: "center", gap: "10px", background: "#3b82f6", color: "#fff", padding: "16px 40px", borderRadius: "12px", border: "none", fontWeight: "700", cursor: "pointer", transition: "all 0.3s ease" },

  sectionTitle: { fontSize: "36px", fontWeight: "800", marginBottom: "25px", color: "#0a192f" },
  sectionTitleWhite: { fontSize: "36px", fontWeight: "800", marginBottom: "25px", color: "#fff" },
  paragraph: { fontSize: "17px", lineHeight: "1.8", marginBottom: "20px", color: "#475569" },
  paragraphWhite: { fontSize: "17px", lineHeight: "1.8", marginBottom: "20px", color: "#cbd5e1" }
};

export default About;