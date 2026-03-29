// import React, { useState } from "react";
// import { auth, googleProvider } from "../firebase/firebase";
// import {
//   createUserWithEmailAndPassword,
//   updateProfile,
//   signInWithPopup
// } from "firebase/auth";
// import { useNavigate, Link } from "react-router-dom";
// import { User, Mail, Lock, ArrowRight, Chrome, AlertCircle } from "lucide-react";

// const Register = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Hover states
//   const [isRegisterHovered, setIsRegisterHovered] = useState(false);
//   const [isGoogleHovered, setIsGoogleHovered] = useState(false);

//   const navigate = useNavigate();

//   // Email Validation Regex
//   const validateEmail = (email) => {
//     return String(email)
//       .toLowerCase()
//       .match(
//         /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
//       );
//   };

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     setError("");

//     // 1. Check for Empty Columns (Blank Fields)
//     if (!name.trim() || !email.trim() || !password.trim()) {
//       return setError("Please fill in all columns.");
//     }

//     // 2. Check for Invalid Email
//     if (!validateEmail(email)) {
//       return setError("Please enter a valid email address.");
//     }

//     // 3. Password Strength (Optional but recommended)
//     if (password.length < 6) {
//       return setError("Password must be at least 6 characters.");
//     }

//     try {
//       setLoading(true);
//       const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//       await updateProfile(userCredential.user, { displayName: name });
//       navigate("/");
//     } catch (err) {
//       if (err.code === 'auth/email-already-in-use') {
//         setError("This email is already registered.");
//       } else {
//         setError("Failed to create account. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleRegister = async () => {
//     try {
//       setLoading(true);
//       await signInWithPopup(auth, googleProvider);
//       navigate("/");
//     } catch (err) {
//       setError("Google sign-in failed. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.pageWrapper}>
//       {/* Background Shapes */}
//       <div style={styles.circle1}></div>
//       <div style={styles.circle2}></div>

//       <div style={styles.container}>
//         <div style={styles.formCard}>
//           <div style={styles.header}>
//             <h2 style={styles.heading}>Create Account</h2>
//             <p style={styles.subheading}>Join the mission for an accessible web.</p>
//           </div>

//           {error && (
//             <div style={styles.errorBox}>
//               <AlertCircle size={16} style={{ marginRight: "8px" }} />
//               {error}
//             </div>
//           )}

//           <form style={styles.form} onSubmit={handleRegister}>
//             <div style={styles.inputGroup}>
//               <User size={18} style={styles.inputIcon} />
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 style={styles.input}
//               />
//             </div>

//             <div style={styles.inputGroup}>
//               <Mail size={18} style={styles.inputIcon} />
//               <input
//                 type="email"
//                 placeholder="Email Address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 style={styles.input}
//               />
//             </div>

//             <div style={styles.inputGroup}>
//               <Lock size={18} style={styles.inputIcon} />
//               <input
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 style={styles.input}
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               onMouseEnter={() => setIsRegisterHovered(true)}
//               onMouseLeave={() => setIsRegisterHovered(false)}
//               style={{
//                 ...styles.button,
//                 ...(isRegisterHovered ? styles.buttonHover : {}),
//                 ...(loading ? styles.buttonDisabled : {})
//               }}
//             >
//               {loading ? "Creating Account..." : "Register"}
//               {!loading && <ArrowRight size={18} style={{ marginLeft: '8px' }} />}
//             </button>
//           </form>

//           <div style={styles.divider}>
//             <span style={styles.dividerLine}></span>
//             <span style={styles.dividerText}>OR</span>
//             <span style={styles.dividerLine}></span>
//           </div>

//           <button
//             onClick={handleGoogleRegister}
//             disabled={loading}
//             onMouseEnter={() => setIsGoogleHovered(true)}
//             onMouseLeave={() => setIsGoogleHovered(false)}
//             style={{
//               ...styles.googleButton,
//               ...(isGoogleHovered ? styles.googleButtonHover : {})
//             }}
//           >
//             <Chrome size={20} style={{ marginRight: '10px' }} />
//             Sign up with Google
//           </button>

//           <p style={styles.bottomText}>
//             Already have an account?{" "}
//             <Link to="/login" style={styles.link}>
//               Login
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   pageWrapper: {
//     minHeight: "100vh",
//     background: "#f8fafc",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     position: "relative",
//     overflow: "hidden",
//     fontFamily: "'Inter', sans-serif"
//   },
//   circle1: {
//     position: "absolute",
//     width: "500px",
//     height: "500px",
//     background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(255,255,255,0) 70%)",
//     top: "-150px",
//     left: "-150px",
//     borderRadius: "50%",
//     zIndex: 0
//   },
//   circle2: {
//     position: "absolute",
//     width: "400px",
//     height: "400px",
//     background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(255,255,255,0) 70%)",
//     bottom: "-100px",
//     right: "-100px",
//     borderRadius: "50%",
//     zIndex: 0
//   },
//   container: {
//     zIndex: 10,
//     width: "100%",
//     display: "flex",
//     justifyContent: "center",
//     padding: "20px"
//   },
//   formCard: {
//     background: "#ffffff",
//     width: "400px",
//     padding: "45px",
//     borderRadius: "20px",
//     boxShadow: "0 20px 60px rgba(0, 0, 0, 0.05)",
//     border: "1px solid #f1f5f9"
//   },
//   header: {
//     textAlign: "center",
//     marginBottom: "30px"
//   },
//   heading: {
//     color: "#0a192f",
//     fontSize: "28px",
//     fontWeight: "800",
//     marginBottom: "8px"
//   },
//   subheading: {
//     color: "#64748b",
//     fontSize: "15px"
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "20px"
//   },
//   inputGroup: {
//     position: "relative",
//     display: "flex",
//     alignItems: "center"
//   },
//   inputIcon: {
//     position: "absolute",
//     left: "15px",
//     color: "#94a3b8",
//     zIndex: 2
//   },
//   input: {
//     width: "100%",
//     padding: "14px 14px 14px 45px",
//     background: "#f8fafc",
//     border: "1px solid #e2e8f0",
//     borderRadius: "10px",
//     color: "#0a192f", // Dark text for "black columns" effect
//     fontSize: "15px",
//     outline: "none",
//     transition: "all 0.3s ease",
//     fontWeight: "500",
//     boxSizing: "border-box"
//   },
//   button: {
//     padding: "14px",
//     background: "#0a192f",
//     color: "white",
//     border: "none",
//     borderRadius: "10px",
//     fontWeight: "700",
//     fontSize: "16px",
//     cursor: "pointer",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     transition: "all 0.3s ease",
//     marginTop: "10px",
//     boxShadow: "0 4px 12px rgba(10, 25, 47, 0.2)"
//   },
//   buttonHover: {
//     background: "#112240",
//     transform: "translateY(-2px)",
//     boxShadow: "0 8px 20px rgba(10, 25, 47, 0.3)"
//   },
//   buttonDisabled: {
//     background: "#94a3b8",
//     cursor: "not-allowed",
//     transform: "none"
//   },
//   divider: {
//     display: "flex",
//     alignItems: "center",
//     margin: "25px 0",
//     gap: "10px"
//   },
//   dividerLine: {
//     flex: 1,
//     height: "1px",
//     background: "#e2e8f0"
//   },
//   dividerText: {
//     color: "#94a3b8",
//     fontSize: "12px",
//     fontWeight: "600"
//   },
//   googleButton: {
//     width: "100%",
//     padding: "12px",
//     background: "#ffffff",
//     color: "#0f172a",
//     border: "1px solid #e2e8f0",
//     borderRadius: "10px",
//     cursor: "pointer",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     fontSize: "15px",
//     fontWeight: "600",
//     transition: "all 0.3s ease"
//   },
//   googleButtonHover: {
//     background: "#f8fafc",
//     borderColor: "#cbd5e1",
//     transform: "translateY(-2px)",
//     boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)"
//   },
//   bottomText: {
//     textAlign: "center",
//     marginTop: "25px",
//     fontSize: "14px",
//     color: "#64748b"
//   },
//   link: {
//     color: "#3b82f6",
//     textDecoration: "none",
//     fontWeight: "700"
//   },
//   errorBox: {
//     background: "#fee2e2",
//     color: "#991b1b",
//     padding: "12px",
//     borderRadius: "8px",
//     fontSize: "13px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: "20px",
//     border: "1px solid #fca5a5",
//     fontWeight: "500"
//   }
// };

// export default Register;









import React, { useState } from "react";
import { auth, googleProvider, db } from "../firebase/firebase"; // 🔥 Imported 'db' here
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore"; // 🔥 Imported Firestore functions
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, ArrowRight, Chrome, AlertCircle } from "lucide-react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Hover states
  const [isRegisterHovered, setIsRegisterHovered] = useState(false);
  const [isGoogleHovered, setIsGoogleHovered] = useState(false);

  const navigate = useNavigate();

  // Email Validation Regex
  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
  };

  // 🔥 Helper function to create the Firestore Document for the new user
  const createUserDocument = async (user, displayName) => {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      name: displayName || user.displayName || "New User",
      createdAt: new Date().toISOString(),
      // Default Preferences
      preferences: {
        defaultMode: "overwhelmed", // Default set to overwhelmed as requested
        voiceSpeed: 1.0,
        autoReadText: false,
        simplifyLayouts: true,
        intelligentNav: true
      },
      // Cognitive Levels Initialized to 0
      cognitiveStats: {
        scores: {
          Remember: 0,
          Understand: 0,
          Apply: 0,
          Analyze: 0,
          Evaluate: 0,
          Create: 0
        },
        currentLevel: "Remember"
      }
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    // 1. Check for Empty Columns (Blank Fields)
    if (!name.trim() || !email.trim() || !password.trim()) {
      return setError("Please fill in all columns.");
    }

    // 2. Check for Invalid Email
    if (!validateEmail(email)) {
      return setError("Please enter a valid email address.");
    }

    // 3. Password Strength
    if (password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }

    try {
      setLoading(true);
      // Create Auth Account
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update Display Name in Auth
      await updateProfile(user, { displayName: name });
      
      // 🔥 Create Document in Firestore
      await createUserDocument(user, name);

      navigate("/");
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError("This email is already registered.");
      } else {
        setError("Failed to create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      setLoading(true);
      const userCredential = await signInWithPopup(auth, googleProvider);
      const user = userCredential.user;
      
      // 🔥 Create Document in Firestore (Google Auth provides the display name)
      // Note: setDoc with { merge: true } might be better here if you allow login from this button too, 
      // but assuming this is strictly registration, setDoc is fine.
      await createUserDocument(user, user.displayName);

      navigate("/");
    } catch (err) {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.pageWrapper}>
      {/* Background Shapes */}
      <div style={styles.circle1}></div>
      <div style={styles.circle2}></div>

      <div style={styles.container}>
        <div style={styles.formCard}>
          <div style={styles.header}>
            <h2 style={styles.heading}>Create Account</h2>
            <p style={styles.subheading}>Join the mission for an accessible web.</p>
          </div>

          {error && (
            <div style={styles.errorBox}>
              <AlertCircle size={16} style={{ marginRight: "8px" }} />
              {error}
            </div>
          )}

          <form style={styles.form} onSubmit={handleRegister}>
            <div style={styles.inputGroup}>
              <User size={18} style={styles.inputIcon} />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <Mail size={18} style={styles.inputIcon} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <Lock size={18} style={styles.inputIcon} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              onMouseEnter={() => setIsRegisterHovered(true)}
              onMouseLeave={() => setIsRegisterHovered(false)}
              style={{
                ...styles.button,
                ...(isRegisterHovered ? styles.buttonHover : {}),
                ...(loading ? styles.buttonDisabled : {})
              }}
            >
              {loading ? "Creating Account..." : "Register"}
              {!loading && <ArrowRight size={18} style={{ marginLeft: '8px' }} />}
            </button>
          </form>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>OR</span>
            <span style={styles.dividerLine}></span>
          </div>

          <button
            onClick={handleGoogleRegister}
            disabled={loading}
            onMouseEnter={() => setIsGoogleHovered(true)}
            onMouseLeave={() => setIsGoogleHovered(false)}
            style={{
              ...styles.googleButton,
              ...(isGoogleHovered ? styles.googleButtonHover : {})
            }}
          >
            <Chrome size={20} style={{ marginRight: '10px' }} />
            Sign up with Google
          </button>

          <p style={styles.bottomText}>
            Already have an account?{" "}
            <Link to="/login" style={styles.link}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    background: "#f8fafc",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Inter', sans-serif"
  },
  circle1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(255,255,255,0) 70%)",
    top: "-150px",
    left: "-150px",
    borderRadius: "50%",
    zIndex: 0
  },
  circle2: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(255,255,255,0) 70%)",
    bottom: "-100px",
    right: "-100px",
    borderRadius: "50%",
    zIndex: 0
  },
  container: {
    zIndex: 10,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    padding: "20px"
  },
  formCard: {
    background: "#ffffff",
    width: "400px",
    padding: "45px",
    borderRadius: "20px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.05)",
    border: "1px solid #f1f5f9"
  },
  header: {
    textAlign: "center",
    marginBottom: "30px"
  },
  heading: {
    color: "#0a192f",
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "8px"
  },
  subheading: {
    color: "#64748b",
    fontSize: "15px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  inputGroup: {
    position: "relative",
    display: "flex",
    alignItems: "center"
  },
  inputIcon: {
    position: "absolute",
    left: "15px",
    color: "#94a3b8",
    zIndex: 2
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 45px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    color: "#0a192f", 
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s ease",
    fontWeight: "500",
    boxSizing: "border-box"
  },
  button: {
    padding: "14px",
    background: "#0a192f",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.3s ease",
    marginTop: "10px",
    boxShadow: "0 4px 12px rgba(10, 25, 47, 0.2)"
  },
  buttonHover: {
    background: "#112240",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(10, 25, 47, 0.3)"
  },
  buttonDisabled: {
    background: "#94a3b8",
    cursor: "not-allowed",
    transform: "none"
  },
  divider: {
    display: "flex",
    alignItems: "center",
    margin: "25px 0",
    gap: "10px"
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#e2e8f0"
  },
  dividerText: {
    color: "#94a3b8",
    fontSize: "12px",
    fontWeight: "600"
  },
  googleButton: {
    width: "100%",
    padding: "12px",
    background: "#ffffff",
    color: "#0f172a",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "15px",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  googleButtonHover: {
    background: "#f8fafc",
    borderColor: "#cbd5e1",
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)"
  },
  bottomText: {
    textAlign: "center",
    marginTop: "25px",
    fontSize: "14px",
    color: "#64748b"
  },
  link: {
    color: "#3b82f6",
    textDecoration: "none",
    fontWeight: "700"
  },
  errorBox: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "13px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
    border: "1px solid #fca5a5",
    fontWeight: "500"
  }
};

export default Register;