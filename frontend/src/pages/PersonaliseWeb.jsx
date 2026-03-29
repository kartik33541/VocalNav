// import React, { useState, useEffect } from "react";
// import { auth } from "../firebase/firebase";
// import { 
//   Settings, 
//   Volume2, 
//   Eye, 
//   Brain, 
//   Save, 
//   CheckCircle2, 
//   AlertCircle,
//   Cpu,
//   BarChart3
// } from "lucide-react";

// const PersonaliseWeb = () => {
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [statusMsg, setStatusMsg] = useState(null);

//   // User Preferences State
//   const [preferences, setPreferences] = useState({
//     defaultMode: "navigate",
//     voiceSpeed: 1.0,
//     autoReadText: false,
//     simplifyLayouts: true,
//     intelligentNav: true // 🔥 New Setting for MSS
//   });

//   // 🔥 New State: Cognitive Bloom's Taxonomy Levels
//   const [cognitiveStats, setCognitiveStats] = useState({
//     scores: {
//       Remember: 0,
//       Understand: 0,
//       Apply: 0,
//       Analyze: 0,
//       Evaluate: 0,
//       Create: 0
//     },
//     currentLevel: "Remember"
//   });

//   const user = auth.currentUser;

//   // 1. Fetch Existing Preferences on Load
//   useEffect(() => {
//     if (!user) return;

//     const fetchPreferences = async () => {
//       try {
//         const response = await fetch(`http://localhost:3001/api/preferences?uid=${user.uid}`);
//         if (response.ok) {
//           const data = await response.json();
//           if (data.preferences) {
//             setPreferences(prev => ({ ...prev, ...data.preferences }));
//           }
//           if (data.cognitiveStats) {
//             setCognitiveStats(data.cognitiveStats);
//           }
//         }
//       } catch (err) {
//         console.error("Failed to load preferences:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPreferences();
//   }, [user]);

//   // 2. Save Preferences to Backend (Auto-sync)
//   const saveToBackend = async (newPrefs) => {
//     if (!user) return;
//     setSaving(true);
//     setStatusMsg(null);

//     try {
//       const response = await fetch("http://localhost:3001/api/preferences", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           uid: user.uid,
//           email: user.email,
//           preferences: newPrefs
//         })
//       });

//       if (!response.ok) throw new Error("Failed to save");
      
//       setStatusMsg({ type: "success", text: "Synced securely!" });
//       setTimeout(() => setStatusMsg(null), 2500);
//     } catch (err) {
//       setStatusMsg({ type: "error", text: "Sync failed. Is the server running?" });
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Helper to update state and auto-save
//   const updatePreference = (key, value) => {
//     const newPrefs = { ...preferences, [key]: value };
//     setPreferences(newPrefs);
//     saveToBackend(newPrefs);
//   };

//   if (loading) {
//     return <div style={styles.loadingState}>Loading your preferences...</div>;
//   }

//   return (
//     <div style={styles.pageWrapper}>
//       <div style={styles.container}>
        
//         <div style={styles.header}>
//           <Settings size={36} color="#3b82f6" style={{ marginBottom: "10px" }} />
//           <h1 style={styles.title}>Personalise Your Web</h1>
//           <p style={styles.subtitle}>
//             Tailor VocalNav to fit your exact cognitive and accessibility needs.
//           </p>
//         </div>

//         {/* Floating Status Message */}
//         <div style={{...styles.statusContainer, opacity: statusMsg ? 1 : 0, transform: statusMsg ? "translateY(0)" : "translateY(-10px)"}}>
//           {statusMsg && (
//             <div style={statusMsg.type === "success" ? styles.successBox : styles.errorBox}>
//               {statusMsg.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
//               {statusMsg.text}
//             </div>
//           )}
//         </div>

//         <div style={styles.grid}>
          
//           {/* ================= LEFT: MODE SELECTION ================= */}
//           <div className="hover-section" style={styles.card}>
//             <div style={styles.cardHeader}>
//               <Brain size={22} color="#3b82f6" />
//               <h2 style={styles.cardTitle}>Default Cognitive Mode</h2>
//             </div>
//             <p style={styles.cardDesc}>Select how VocalNav should interpret pages by default.</p>
            
//             <div style={styles.optionsList}>
//               {[
//                 { id: "navigate", label: "Standard Navigation", desc: "Default AI assistance." },
//                 { id: "blind", label: "Blind Mode", desc: "High-fidelity audio descriptions." },
//                 { id: "illiterate", label: "Illiterate Mode", desc: "Visual-to-voice translation." },
//                 { id: "overwhelmed", label: "Overwhelmed Mode", desc: "Strips clutter, focuses on core tasks." }
//               ].map((mode) => (
//                 <div 
//                   key={mode.id}
//                   className="mode-card"
//                   onClick={() => updatePreference("defaultMode", mode.id)}
//                   style={{
//                     ...styles.optionCard,
//                     ...(preferences.defaultMode === mode.id ? styles.optionCardActive : {})
//                   }}
//                 >
//                   <div style={{
//                     ...styles.radioCircle,
//                     ...(preferences.defaultMode === mode.id ? styles.radioCircleActive : {})
//                   }}>
//                     {preferences.defaultMode === mode.id && <div style={styles.radioDot}></div>}
//                   </div>
//                   <div>
//                     <h4 style={styles.optionTitle}>{mode.label}</h4>
//                     <p style={styles.optionDesc}>{mode.desc}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* ================= RIGHT: SETTINGS & TOGGLES ================= */}
//           <div style={styles.column}>
            
//             {/* Voice Settings */}
//             <div className="hover-section" style={styles.card}>
//               <div style={styles.cardHeader}>
//                 <Volume2 size={22} color="#3b82f6" />
//                 <h2 style={styles.cardTitle}>Voice Settings</h2>
//               </div>
              
//               <div style={styles.settingRow}>
//                 <div>
//                   <h4 style={styles.settingTitle}>Voice Speed ({preferences.voiceSpeed}x)</h4>
//                   <p style={styles.settingDesc}>Adjust the speaking rate of the AI.</p>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="0.5" 
//                   max="2.0" 
//                   step="0.1" 
//                   value={preferences.voiceSpeed}
//                   onChange={(e) => setPreferences({...preferences, voiceSpeed: parseFloat(e.target.value)})}
//                   onMouseUp={(e) => updatePreference("voiceSpeed", parseFloat(e.target.value))}
//                   style={styles.slider}
//                 />
//               </div>

//               <div style={styles.settingRow}>
//                 <div>
//                   <h4 style={styles.settingTitle}>Auto-Read Text</h4>
//                   <p style={styles.settingDesc}>Automatically read main content upon page load.</p>
//                 </div>
//                 {/* Custom Functional Toggle */}
//                 <div 
//                   onClick={() => updatePreference("autoReadText", !preferences.autoReadText)}
//                   style={{...styles.toggleContainer, ...(preferences.autoReadText ? styles.toggleActive : {})}}
//                 >
//                   <div style={{...styles.toggleCircle, ...(preferences.autoReadText ? styles.toggleCircleActive : {})}} />
//                 </div>
//               </div>
//             </div>

//             {/* Visual Layout & Advanced AI */}
//             <div className="hover-section" style={styles.card}>
//               <div style={styles.cardHeader}>
//                 <Eye size={22} color="#3b82f6" />
//                 <h2 style={styles.cardTitle}>Visual & AI Settings</h2>
//               </div>

//               <div style={styles.settingRow}>
//                 <div>
//                   <h4 style={styles.settingTitle}>Simplify Layouts</h4>
//                   <p style={styles.settingDesc}>Hide ads and unnecessary sidebars automatically.</p>
//                 </div>
//                 <div 
//                   onClick={() => updatePreference("simplifyLayouts", !preferences.simplifyLayouts)}
//                   style={{...styles.toggleContainer, ...(preferences.simplifyLayouts ? styles.toggleActive : {})}}
//                 >
//                   <div style={{...styles.toggleCircle, ...(preferences.simplifyLayouts ? styles.toggleCircleActive : {})}} />
//                 </div>
//               </div>

//               <div style={styles.settingRow}>
//                 <div>
//                   <h4 style={styles.settingTitle}>Intelligent Navigation (MSS)</h4>
//                   <p style={styles.settingDesc}>Enable DOM + Visual reasoning for deep page understanding.</p>
//                 </div>
//                 <div 
//                   onClick={() => updatePreference("intelligentNav", !preferences.intelligentNav)}
//                   style={{...styles.toggleContainer, ...(preferences.intelligentNav ? styles.toggleActive : {})}}
//                 >
//                   <div style={{...styles.toggleCircle, ...(preferences.intelligentNav ? styles.toggleCircleActive : {})}} />
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* ================= BOTTOM: BLOOM'S COGNITIVE LEVEL CHART ================= */}
//         <div className="hover-section" style={{...styles.card, marginTop: "30px"}}>
//           <div style={styles.cardHeader}>
//             <BarChart3 size={24} color="#3b82f6" />
//             <h2 style={styles.cardTitle}>Cognitive Interaction Level</h2>
//           </div>
//           <p style={styles.cardDesc}>
//             VocalNav dynamically maps your questioning and browsing behavior to Bloom's Taxonomy. 
//             This helps the AI adapt its explanations to your current comprehension level.
//           </p>

//           <div style={styles.chartContainer}>
//             {Object.keys(cognitiveStats.scores).map((level) => (
//               <div key={level} style={styles.chartRow}>
//                 <span style={styles.chartLabel}>{level}</span>
//                 <div style={styles.barTrack}>
//                   <div style={{
//                     ...styles.barFill, 
//                     width: `${cognitiveStats.scores[level]}%`,
//                     background: cognitiveStats.currentLevel === level ? "linear-gradient(90deg, #3b82f6, #60a5fa)" : "#94a3b8"
//                   }}></div>
//                 </div>
//                 <span style={styles.chartScore}>{cognitiveStats.scores[level]}</span>
//               </div>
//             ))}
//           </div>

//           <div style={styles.currentLevelBox}>
//             Current Level: <span style={styles.currentLevelHighlight}>{cognitiveStats.currentLevel}</span>
//           </div>
//         </div>

//         {/* ================= MANUAL SAVE ACTION ================= */}
//         <div style={styles.actionContainer}>
//           <button 
//             className="save-btn"
//             style={styles.saveBtn} 
//             onClick={() => saveToBackend(preferences)}
//             disabled={saving}
//           >
//             {saving ? "Syncing..." : <><Save size={18} /> Force Sync Preferences</>}
//           </button>
//         </div>

//       </div>

//       {/* Global Styles for Smooth Hovers & Custom Elements */}
//       <style>
//         {`
//           .mode-card:hover {
//             transform: translateY(-4px);
//             border-color: #93c5fd !important;
//             box-shadow: 0 10px 25px rgba(59,130,246,0.1);
//           }
//           .hover-section {
//             transition: all 0.3s ease;
//           }
//           .hover-section:hover {
//             box-shadow: 0 15px 40px rgba(0,0,0,0.06) !important;
//           }
//           .save-btn:hover {
//             background: #112240 !important;
//             transform: translateY(-2px);
//             box-shadow: 0 10px 25px rgba(10,25,47,0.25) !important;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// const styles = {
//   pageWrapper: { minHeight: "100vh", background: "#f8fafc", padding: "120px 20px 80px 20px", fontFamily: "'Inter', sans-serif" },
//   container: { maxWidth: "1050px", margin: "0 auto", position: "relative" },
//   loadingState: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "18px", color: "#64748b" },
  
//   header: { textAlign: "center", marginBottom: "40px" },
//   title: { fontSize: "44px", fontWeight: "900", color: "#0a192f", margin: "0 0 10px 0", letterSpacing: "-1px" },
//   subtitle: { fontSize: "18px", color: "#64748b", maxWidth: "600px", margin: "0 auto" },
  
//   statusContainer: { height: "30px", display: "flex", justifyContent: "center", marginBottom: "20px", transition: "all 0.3s ease" },
//   successBox: { display: "flex", alignItems: "center", gap: "8px", background: "#dcfce7", color: "#166534", padding: "8px 16px", borderRadius: "20px", fontSize: "14px", fontWeight: "600", boxShadow: "0 4px 12px rgba(22, 101, 52, 0.1)" },
//   errorBox: { display: "flex", alignItems: "center", gap: "8px", background: "#fee2e2", color: "#991b1b", padding: "8px 16px", borderRadius: "20px", fontSize: "14px", fontWeight: "600", boxShadow: "0 4px 12px rgba(153, 27, 27, 0.1)" },
  
//   grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "30px" },
//   column: { display: "flex", flexDirection: "column", gap: "30px" },
  
//   card: { background: "white", padding: "40px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9", position: "relative", overflow: "hidden" },
//   cardHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" },
//   cardTitle: { fontSize: "24px", fontWeight: "800", color: "#0a192f", margin: 0 },
//   cardDesc: { color: "#64748b", fontSize: "15px", marginBottom: "30px", lineHeight: "1.6" },
  
//   optionsList: { display: "flex", flexDirection: "column", gap: "16px" },
//   optionCard: { display: "flex", alignItems: "center", gap: "18px", padding: "20px", borderRadius: "16px", border: "2px solid #e2e8f0", cursor: "pointer", transition: "all 0.3s ease", background: "#ffffff" },
//   optionCardActive: { borderColor: "#3b82f6", background: "rgba(59,130,246,0.04)" },
//   radioCircle: { width: "22px", height: "22px", borderRadius: "50%", border: "2px solid #cbd5e1", display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0, transition: "all 0.2s ease" },
//   radioCircleActive: { borderColor: "#3b82f6" },
//   radioDot: { width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6" },
//   optionTitle: { margin: "0 0 6px 0", fontSize: "17px", fontWeight: "700", color: "#0a192f" },
//   optionDesc: { margin: 0, fontSize: "14px", color: "#64748b" },

//   settingRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 0", borderBottom: "1px solid #f1f5f9", gap: "20px" },
//   settingTitle: { margin: "0 0 6px 0", fontSize: "17px", fontWeight: "700", color: "#0a192f" },
//   settingDesc: { margin: 0, fontSize: "14px", color: "#64748b", lineHeight: "1.5" },
//   slider: { width: "120px", cursor: "pointer", accentColor: "#3b82f6" },
  
//   // Custom Fully Functional Toggle
//   toggleContainer: { width: "50px", height: "26px", background: "#cbd5e1", borderRadius: "13px", position: "relative", cursor: "pointer", transition: "background 0.3s ease" },
//   toggleActive: { background: "#3b82f6" },
//   toggleCircle: { width: "20px", height: "20px", background: "white", borderRadius: "50%", position: "absolute", top: "3px", left: "3px", transition: "transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)", boxShadow: "0 2px 4px rgba(0,0,0,0.2)" },
//   toggleCircleActive: { transform: "translateX(24px)" },
  
//   // Bloom's Chart Styles
//   chartContainer: { display: "flex", flexDirection: "column", gap: "16px", marginTop: "20px" },
//   chartRow: { display: "flex", alignItems: "center", gap: "20px" },
//   chartLabel: { width: "100px", fontSize: "15px", fontWeight: "600", color: "#475569", textAlign: "right" },
//   barTrack: { flex: 1, height: "12px", background: "#f1f5f9", borderRadius: "6px", overflow: "hidden", position: "relative" },
//   barFill: { height: "100%", borderRadius: "6px", transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)" },
//   chartScore: { width: "30px", fontSize: "15px", fontWeight: "700", color: "#0a192f", textAlign: "left" },
  
//   currentLevelBox: { marginTop: "35px", textAlign: "center", fontSize: "18px", fontWeight: "600", color: "#64748b", padding: "20px", background: "#f8fafc", borderRadius: "16px", border: "1px dashed #e2e8f0" },
//   currentLevelHighlight: { color: "#3b82f6", fontWeight: "800", marginLeft: "8px", fontSize: "20px" },

//   actionContainer: { display: "flex", justifyContent: "flex-end", marginTop: "40px" },
//   saveBtn: { display: "flex", alignItems: "center", gap: "10px", background: "#0a192f", color: "white", padding: "16px 40px", borderRadius: "14px", border: "none", fontSize: "16px", fontWeight: "700", cursor: "pointer", transition: "all 0.3s ease", boxShadow: "0 10px 20px rgba(10,25,47,0.15)" },
// };

// export default PersonaliseWeb;





















import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { 
  Settings, 
  Volume2, 
  Eye, 
  Brain, 
  Save, 
  CheckCircle2, 
  AlertCircle,
  BarChart3
} from "lucide-react";

const PersonaliseWeb = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  // User Preferences State
  const [preferences, setPreferences] = useState({
    defaultMode: "navigate",
    voiceSpeed: 1.0,
    autoReadText: false,
    simplifyLayouts: true,
    intelligentNav: true
  });

  // Cognitive Bloom's Taxonomy Levels
  const [cognitiveStats, setCognitiveStats] = useState({
    scores: {
      Remember: 0,
      Understand: 0,
      Apply: 0,
      Analyze: 0,
      Evaluate: 0,
      Create: 0
    },
    currentLevel: "Remember"
  });

  const user = auth.currentUser;
  
  // Extract user's first name for a friendly greeting
  const userFirstName = user?.displayName ? user.displayName.split(" ")[0] : "there";

  // 1. Fetch Existing Preferences from FIRESTORE on Load
  useEffect(() => {
    if (!user) return;

    const fetchPreferences = async () => {
      try {
        const userDocRef = doc(db, "users", user.uid);
        const userDocSnap = await getDoc(userDocRef);
        
        if (userDocSnap.exists()) {
          const data = userDocSnap.data();
          if (data.preferences) {
            setPreferences(prev => ({ ...prev, ...data.preferences }));
          }
          if (data.cognitiveStats) {
            setCognitiveStats(data.cognitiveStats);
          }
        }
      } catch (err) {
        console.error("Failed to load preferences from Firestore:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPreferences();
  }, [user]);

  // 2. Save Preferences to FIRESTORE (Auto-sync)
  const saveToBackend = async (newPrefs) => {
    if (!user) return;
    setSaving(true);
    setStatusMsg(null);

    try {
      const userDocRef = doc(db, "users", user.uid);
      
      // merge: true ensures we only update the preferences object 
      await setDoc(userDocRef, { preferences: newPrefs }, { merge: true });

      setStatusMsg({ type: "success", text: "Synced securely!" });
      setTimeout(() => setStatusMsg(null), 2500);
    } catch (err) {
      console.error("Failed to save to Firestore:", err);
      setStatusMsg({ type: "error", text: "Sync failed. Check connection." });
    } finally {
      setSaving(false);
    }
  };

  // Helper to update state and auto-save
  const updatePreference = (key, value) => {
    const newPrefs = { ...preferences, [key]: value };
    setPreferences(newPrefs);
    saveToBackend(newPrefs);
  };

  if (loading) {
    return <div style={styles.loadingState}>Loading your preferences...</div>;
  }

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        
        <div style={styles.header}>
          <div style={styles.greetingBox}>
            <span style={styles.wave}>👋</span> Hi, {userFirstName}!
          </div>
          <Settings size={36} color="#3b82f6" style={{ marginBottom: "10px" }} />
          <h1 style={styles.title}>Personalise Your Web</h1>
          <p style={styles.subtitle}>
            Tailor VocalNav to fit your exact cognitive and accessibility needs.
          </p>
        </div>

        {/* Floating Status Message */}
        <div style={{...styles.statusContainer, opacity: statusMsg ? 1 : 0, transform: statusMsg ? "translateY(0)" : "translateY(-10px)"}}>
          {statusMsg && (
            <div style={statusMsg.type === "success" ? styles.successBox : styles.errorBox}>
              {statusMsg.type === "success" ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              {statusMsg.text}
            </div>
          )}
        </div>

        <div style={styles.grid}>
          
          {/* ================= LEFT: MODE SELECTION ================= */}
          <div className="hover-section" style={styles.card}>
            <div style={styles.cardHeader}>
              <Brain size={22} color="#3b82f6" />
              <h2 style={styles.cardTitle}>Default Cognitive Mode</h2>
            </div>
            <p style={styles.cardDesc}>Select how VocalNav should interpret pages by default.</p>
            
            <div style={styles.optionsList}>
              {[
                { id: "navigate", label: "Standard Navigation", desc: "Default AI assistance." },
                { id: "blind", label: "Blind Mode", desc: "High-fidelity audio descriptions." },
                { id: "illiterate", label: "Illiterate Mode", desc: "Visual-to-voice translation." },
                { id: "overwhelmed", label: "Overwhelmed Mode", desc: "Strips clutter, focuses on core tasks." }
              ].map((mode) => (
                <div 
                  key={mode.id}
                  className="mode-card"
                  onClick={() => updatePreference("defaultMode", mode.id)}
                  style={{
                    ...styles.optionCard,
                    ...(preferences.defaultMode === mode.id ? styles.optionCardActive : {})
                  }}
                >
                  <div style={{
                    ...styles.radioCircle,
                    ...(preferences.defaultMode === mode.id ? styles.radioCircleActive : {})
                  }}>
                    {preferences.defaultMode === mode.id && <div style={styles.radioDot}></div>}
                  </div>
                  <div>
                    <h4 style={styles.optionTitle}>{mode.label}</h4>
                    <p style={styles.optionDesc}>{mode.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT: SETTINGS & TOGGLES ================= */}
          <div style={styles.column}>
            
            {/* Voice Settings */}
            <div className="hover-section" style={styles.card}>
              <div style={styles.cardHeader}>
                <Volume2 size={22} color="#3b82f6" />
                <h2 style={styles.cardTitle}>Voice Settings</h2>
              </div>
              
              <div style={styles.settingRow}>
                <div>
                  <h4 style={styles.settingTitle}>Voice Speed ({preferences.voiceSpeed}x)</h4>
                  <p style={styles.settingDesc}>Adjust the speaking rate of the AI.</p>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2.0" 
                  step="0.1" 
                  value={preferences.voiceSpeed}
                  onChange={(e) => setPreferences({...preferences, voiceSpeed: parseFloat(e.target.value)})}
                  onMouseUp={(e) => updatePreference("voiceSpeed", parseFloat(e.target.value))}
                  style={styles.slider}
                />
              </div>

              <div style={styles.settingRow}>
                <div>
                  <h4 style={styles.settingTitle}>Auto-Read Text</h4>
                  <p style={styles.settingDesc}>Automatically read main content upon page load.</p>
                </div>
                {/* Custom Functional Toggle */}
                <div 
                  onClick={() => updatePreference("autoReadText", !preferences.autoReadText)}
                  style={{...styles.toggleContainer, ...(preferences.autoReadText ? styles.toggleActive : {})}}
                >
                  <div style={{...styles.toggleCircle, ...(preferences.autoReadText ? styles.toggleCircleActive : {})}} />
                </div>
              </div>
            </div>

            {/* Visual Layout & Advanced AI */}
            <div className="hover-section" style={styles.card}>
              <div style={styles.cardHeader}>
                <Eye size={22} color="#3b82f6" />
                <h2 style={styles.cardTitle}>Visual & AI Settings</h2>
              </div>

              <div style={styles.settingRow}>
                <div>
                  <h4 style={styles.settingTitle}>Simplify Layouts</h4>
                  <p style={styles.settingDesc}>Hide ads and unnecessary sidebars automatically.</p>
                </div>
                <div 
                  onClick={() => updatePreference("simplifyLayouts", !preferences.simplifyLayouts)}
                  style={{...styles.toggleContainer, ...(preferences.simplifyLayouts ? styles.toggleActive : {})}}
                >
                  <div style={{...styles.toggleCircle, ...(preferences.simplifyLayouts ? styles.toggleCircleActive : {})}} />
                </div>
              </div>

              <div style={styles.settingRow}>
                <div>
                  <h4 style={styles.settingTitle}>Intelligent Navigation (MSS)</h4>
                  <p style={styles.settingDesc}>Enable DOM + Visual reasoning for deep page understanding.</p>
                </div>
                <div 
                  onClick={() => updatePreference("intelligentNav", !preferences.intelligentNav)}
                  style={{...styles.toggleContainer, ...(preferences.intelligentNav ? styles.toggleActive : {})}}
                >
                  <div style={{...styles.toggleCircle, ...(preferences.intelligentNav ? styles.toggleCircleActive : {})}} />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ================= BOTTOM: BLOOM'S COGNITIVE LEVEL CHART ================= */}
        <div className="hover-section" style={{...styles.card, marginTop: "30px"}}>
          <div style={styles.cardHeader}>
            <BarChart3 size={24} color="#3b82f6" />
            <h2 style={styles.cardTitle}>Cognitive Interaction Level</h2>
          </div>
          <p style={styles.cardDesc}>
            VocalNav dynamically maps your questioning and browsing behavior to Bloom's Taxonomy. 
            This helps the AI adapt its explanations to your current comprehension level.
          </p>

          <div style={styles.chartContainer}>
            {Object.keys(cognitiveStats.scores).map((level) => (
              <div key={level} style={styles.chartRow}>
                <span style={styles.chartLabel}>{level}</span>
                <div style={styles.barTrack}>
                  <div style={{
                    ...styles.barFill, 
                    width: `${cognitiveStats.scores[level]}%`,
                    background: cognitiveStats.currentLevel === level ? "linear-gradient(90deg, #3b82f6, #60a5fa)" : "#94a3b8"
                  }}></div>
                </div>
                <span style={styles.chartScore}>{cognitiveStats.scores[level]}</span>
              </div>
            ))}
          </div>

          <div style={styles.currentLevelBox}>
            Current Level: <span style={styles.currentLevelHighlight}>{cognitiveStats.currentLevel}</span>
          </div>
        </div>

        {/* ================= MANUAL SAVE ACTION ================= */}
        <div style={styles.actionContainer}>
          <button 
            className="save-btn"
            style={styles.saveBtn} 
            onClick={() => saveToBackend(preferences)}
            disabled={saving}
          >
            {saving ? "Syncing..." : <><Save size={18} /> Force Sync Preferences</>}
          </button>
        </div>

      </div>

      {/* Global Styles for Smooth Hovers & Custom Elements */}
      <style>
        {`
          .mode-card:hover {
            transform: translateY(-4px);
            border-color: #93c5fd !important;
            box-shadow: 0 10px 25px rgba(59,130,246,0.1);
          }
          .hover-section {
            transition: all 0.3s ease;
          }
          .hover-section:hover {
            box-shadow: 0 15px 40px rgba(0,0,0,0.06) !important;
          }
          .save-btn:hover {
            background: #112240 !important;
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(10,25,47,0.25) !important;
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  pageWrapper: { minHeight: "100vh", background: "#f8fafc", padding: "120px 20px 80px 20px", fontFamily: "'Inter', sans-serif" },
  container: { maxWidth: "1050px", margin: "0 auto", position: "relative" },
  loadingState: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "18px", color: "#64748b" },
  
  header: { textAlign: "center", marginBottom: "40px" },
  greetingBox: { display: "inline-flex", alignItems: "center", gap: "8px", background: "white", padding: "8px 20px", borderRadius: "100px", fontSize: "15px", fontWeight: "700", color: "#3b82f6", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", marginBottom: "20px" },
  wave: { fontSize: "18px", animation: "wave 2.5s infinite" },
  title: { fontSize: "44px", fontWeight: "900", color: "#0a192f", margin: "0 0 10px 0", letterSpacing: "-1px" },
  subtitle: { fontSize: "18px", color: "#64748b", maxWidth: "600px", margin: "0 auto" },
  
  statusContainer: { height: "30px", display: "flex", justifyContent: "center", marginBottom: "20px", transition: "all 0.3s ease" },
  successBox: { display: "flex", alignItems: "center", gap: "8px", background: "#dcfce7", color: "#166534", padding: "8px 16px", borderRadius: "20px", fontSize: "14px", fontWeight: "600", boxShadow: "0 4px 12px rgba(22, 101, 52, 0.1)" },
  errorBox: { display: "flex", alignItems: "center", gap: "8px", background: "#fee2e2", color: "#991b1b", padding: "8px 16px", borderRadius: "20px", fontSize: "14px", fontWeight: "600", boxShadow: "0 4px 12px rgba(153, 27, 27, 0.1)" },
  
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "30px" },
  column: { display: "flex", flexDirection: "column", gap: "30px" },
  
  card: { background: "white", padding: "40px", borderRadius: "24px", boxShadow: "0 10px 30px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9", position: "relative", overflow: "hidden" },
  cardHeader: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" },
  cardTitle: { fontSize: "24px", fontWeight: "800", color: "#0a192f", margin: 0 },
  cardDesc: { color: "#64748b", fontSize: "15px", marginBottom: "30px", lineHeight: "1.6" },
  
  optionsList: { display: "flex", flexDirection: "column", gap: "16px" },
  optionCard: { display: "flex", alignItems: "center", gap: "18px", padding: "20px", borderRadius: "16px", border: "2px solid #e2e8f0", cursor: "pointer", transition: "all 0.3s ease", background: "#ffffff" },
  optionCardActive: { borderColor: "#3b82f6", background: "rgba(59,130,246,0.04)" },
  radioCircle: { width: "22px", height: "22px", borderRadius: "50%", border: "2px solid #cbd5e1", display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0, transition: "all 0.2s ease" },
  radioCircleActive: { borderColor: "#3b82f6" },
  radioDot: { width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6" },
  optionTitle: { margin: "0 0 6px 0", fontSize: "17px", fontWeight: "700", color: "#0a192f" },
  optionDesc: { margin: 0, fontSize: "14px", color: "#64748b" },

  settingRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 0", borderBottom: "1px solid #f1f5f9", gap: "20px" },
  settingTitle: { margin: "0 0 6px 0", fontSize: "17px", fontWeight: "700", color: "#0a192f" },
  settingDesc: { margin: 0, fontSize: "14px", color: "#64748b", lineHeight: "1.5" },
  slider: { width: "120px", cursor: "pointer", accentColor: "#3b82f6" },
  
  // Custom Fully Functional Toggle
  toggleContainer: { width: "50px", height: "26px", background: "#cbd5e1", borderRadius: "13px", position: "relative", cursor: "pointer", transition: "background 0.3s ease" },
  toggleActive: { background: "#3b82f6" },
  toggleCircle: { width: "20px", height: "20px", background: "white", borderRadius: "50%", position: "absolute", top: "3px", left: "3px", transition: "transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1)", boxShadow: "0 2px 4px rgba(0,0,0,0.2)" },
  toggleCircleActive: { transform: "translateX(24px)" },
  
  // Bloom's Chart Styles
  chartContainer: { display: "flex", flexDirection: "column", gap: "16px", marginTop: "20px" },
  chartRow: { display: "flex", alignItems: "center", gap: "20px" },
  chartLabel: { width: "100px", fontSize: "15px", fontWeight: "600", color: "#475569", textAlign: "right" },
  barTrack: { flex: 1, height: "12px", background: "#f1f5f9", borderRadius: "6px", overflow: "hidden", position: "relative" },
  barFill: { height: "100%", borderRadius: "6px", transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)" },
  chartScore: { width: "30px", fontSize: "15px", fontWeight: "700", color: "#0a192f", textAlign: "left" },
  
  currentLevelBox: { marginTop: "35px", textAlign: "center", fontSize: "18px", fontWeight: "600", color: "#64748b", padding: "20px", background: "#f8fafc", borderRadius: "16px", border: "1px dashed #e2e8f0" },
  currentLevelHighlight: { color: "#3b82f6", fontWeight: "800", marginLeft: "8px", fontSize: "20px" },

  actionContainer: { display: "flex", justifyContent: "flex-end", marginTop: "40px" },
  saveBtn: { display: "flex", alignItems: "center", gap: "10px", background: "#0a192f", color: "white", padding: "16px 40px", borderRadius: "14px", border: "none", fontSize: "16px", fontWeight: "700", cursor: "pointer", transition: "all 0.3s ease", boxShadow: "0 10px 20px rgba(10,25,47,0.15)" },
};

export default PersonaliseWeb;