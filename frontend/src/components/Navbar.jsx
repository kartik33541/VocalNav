// import React from "react";
// import { NavLink } from "react-router-dom";
// import { User } from "lucide-react";

// const Navbar = () => {
//   return (
//     <nav style={styles.nav}>
//       <div style={styles.container}>

//         {/* Logo Section */}
//         <div style={styles.logoSection}>
//           <div style={styles.logoBox}>V</div>
//           <span style={styles.logoText}>VocalNav</span>
//         </div>

//         {/* Navigation Links */}
//         <div style={styles.links}>
//           <NavLink to="/" style={styles.link} className="nav-link">
//             Home
//           </NavLink>

//           <NavLink to="/how-it-works" style={styles.link} className="nav-link">
//             How It Works
//           </NavLink>

//           <NavLink to="/personalise-web" style={styles.link} className="nav-link">
//             Personalise Web
//           </NavLink>

//           <NavLink to="/about" style={styles.link} className="nav-link">
//             About
//           </NavLink>

//           {/* ✅ FIXED PATH */}
//           <NavLink to="/features" style={styles.link} className="nav-link">
//             Features
//           </NavLink>
//         </div>

//         {/* Right Side */}
//         <div style={styles.rightSide}>
//           <span style={styles.signIn}>Sign In</span>

//           <button style={styles.getStarted}>
//             Get Started
//           </button>

//           <User size={20} style={styles.userIcon} />
//         </div>
//       </div>

//       {/* Safe CSS for Hover + Active */}
//       <style>
//         {`
//           .nav-link {
//             text-decoration: none;
//             color: #0a192f;
//             font-weight: 500;
//             position: relative;
//             transition: all 0.3s ease;
//           }

//           .nav-link:hover {
//             color: #3b82f6;
//           }

//           .nav-link::after {
//             content: "";
//             position: absolute;
//             left: 0;
//             bottom: -6px;
//             width: 0%;
//             height: 2px;
//             background: #3b82f6;
//             transition: 0.3s ease;
//           }

//           .nav-link:hover::after {
//             width: 100%;
//           }

//           .nav-link.active {
//             color: #3b82f6;
//             font-weight: 600;
//           }
//         `}
//       </style>
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     padding: "18px 0",
//     background: "white",
//     borderBottom: "1px solid #e2e8f0",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000
//   },

//   container: {
//     width: "90%",
//     maxWidth: "1200px",
//     margin: "0 auto",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center"
//   },

//   logoSection: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px"
//   },

//   logoBox: {
//     width: "42px",
//     height: "42px",
//     background: "#0a192f",
//     color: "white",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     borderRadius: "10px",
//     fontWeight: "800",
//     fontSize: "18px"
//   },

//   logoText: {
//     fontSize: "22px",
//     fontWeight: "800",
//     color: "#0a192f"
//   },

//   links: {
//     display: "flex",
//     gap: "30px"
//   },

//   link: {
//     fontSize: "15px"
//   },

//   rightSide: {
//     display: "flex",
//     alignItems: "center",
//     gap: "18px"
//   },

//   signIn: {
//     cursor: "pointer",
//     fontWeight: "500"
//   },

//   getStarted: {
//     background: "#0a192f",
//     color: "white",
//     border: "none",
//     padding: "10px 22px",
//     borderRadius: "8px",
//     fontWeight: "600",
//     cursor: "pointer",
//     transition: "all 0.3s ease"
//   },

//   userIcon: {
//     marginLeft: "6px",
//     cursor: "pointer"
//   }
// };

// export default Navbar;

// import React from "react";
// import { NavLink } from "react-router-dom";
// import { User } from "lucide-react";

// /* 🔐 Auth Imports */
// import { useAuth } from "../context/AuthContext";
// import { signOut } from "firebase/auth";
// import { auth } from "../firebase/firebase";

// const Navbar = () => {
//   const { user } = useAuth();

//   return (
//     <nav style={styles.nav}>
//       <div style={styles.container}>

//         {/* Logo Section */}
//         <div style={styles.logoSection}>
//           <div style={styles.logoBox}>V</div>
//           <span style={styles.logoText}>VocalNav</span>
//         </div>

//         {/* Navigation Links */}
//         <div style={styles.links}>
//           <NavLink to="/" style={styles.link} className="nav-link">
//             Home
//           </NavLink>

//           <NavLink to="/how-it-works" style={styles.link} className="nav-link">
//             How It Works
//           </NavLink>

//           <NavLink to="/personalise-web" style={styles.link} className="nav-link">
//             Personalise Web
//           </NavLink>

//           <NavLink to="/about" style={styles.link} className="nav-link">
//             About
//           </NavLink>

//           <NavLink to="/features" style={styles.link} className="nav-link">
//             Features
//           </NavLink>
//         </div>

//         {/* Right Side */}
//         <div style={styles.rightSide}>

//           {user ? (
//             <button
//               onClick={() => signOut(auth)}
//               style={styles.getStarted}
//             >
//               Logout
//             </button>
//           ) : (
//             <NavLink to="/login" style={styles.getStarted}>
//               Sign In
//             </NavLink>
//           )}

//           <User size={20} style={styles.userIcon} />
//         </div>
//       </div>

//       {/* Safe CSS for Hover + Active */}
//       <style>
//         {`
//           .nav-link {
//             text-decoration: none;
//             color: #0a192f;
//             font-weight: 500;
//             position: relative;
//             transition: all 0.3s ease;
//           }

//           .nav-link:hover {
//             color: #3b82f6;
//           }

//           .nav-link::after {
//             content: "";
//             position: absolute;
//             left: 0;
//             bottom: -6px;
//             width: 0%;
//             height: 2px;
//             background: #3b82f6;
//             transition: 0.3s ease;
//           }

//           .nav-link:hover::after {
//             width: 100%;
//           }

//           .nav-link.active {
//             color: #3b82f6;
//             font-weight: 600;
//           }
//         `}
//       </style>
//     </nav>
//   );
// };

// const styles = {
//   nav: {
//     padding: "18px 0",
//     background: "white",
//     borderBottom: "1px solid #e2e8f0",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000
//   },

//   container: {
//     width: "90%",
//     maxWidth: "1200px",
//     margin: "0 auto",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center"
//   },

//   logoSection: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px"
//   },

//   logoBox: {
//     width: "42px",
//     height: "42px",
//     background: "#0a192f",
//     color: "white",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     borderRadius: "10px",
//     fontWeight: "800",
//     fontSize: "18px"
//   },

//   logoText: {
//     fontSize: "22px",
//     fontWeight: "800",
//     color: "#0a192f"
//   },

//   links: {
//     display: "flex",
//     gap: "30px"
//   },

//   link: {
//     fontSize: "15px"
//   },

//   rightSide: {
//     display: "flex",
//     alignItems: "center",
//     gap: "18px"
//   },

//   getStarted: {
//     background: "#0a192f",
//     color: "white",
//     border: "none",
//     padding: "10px 22px",
//     borderRadius: "8px",
//     fontWeight: "600",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//     textDecoration: "none",
//     display: "inline-flex",
//     alignItems: "center",
//     justifyContent: "center"
//   },

//   userIcon: {
//     marginLeft: "6px",
//     cursor: "pointer"
//   }
// };

// export default Navbar;




import React from "react";
import { NavLink } from "react-router-dom";
import { User } from "lucide-react";

/* 🔐 Auth Imports */
import { useAuth } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";

const Navbar = () => {
  const { user } = useAuth();

  // ✅ Get First Letter for Avatar
  const getInitial = () => {
    if (!user) return null;

    if (user.displayName) {
      return user.displayName.charAt(0).toUpperCase();
    }

    if (user.email) {
      return user.email.charAt(0).toUpperCase();
    }

    return "U";
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>

        {/* Logo Section */}
        <div style={styles.logoSection}>
          <div style={styles.logoBox}>V</div>
          <span style={styles.logoText}>VocalNav</span>
        </div>

        {/* Navigation Links */}
        <div style={styles.links}>
          <NavLink to="/" style={styles.link} className="nav-link">
            Home
          </NavLink>

          <NavLink to="/how-it-works" style={styles.link} className="nav-link">
            How It Works
          </NavLink>

          <NavLink to="/personalise-web" style={styles.link} className="nav-link">
            Personalise Web
          </NavLink>

          <NavLink to="/about" style={styles.link} className="nav-link">
            About
          </NavLink>

          <NavLink to="/features" style={styles.link} className="nav-link">
            Features
          </NavLink>
        </div>

        {/* Right Side */}
        <div style={styles.rightSide}>

          {user ? (
            <>
              {/* Avatar Circle */}
              <div style={styles.avatar}>
                {getInitial()}
              </div>

              <button
                onClick={() => signOut(auth)}
                style={styles.getStarted}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" style={styles.getStarted}>
                Sign In
              </NavLink>

              <User size={20} style={styles.userIcon} />
            </>
          )}
        </div>
      </div>

      {/* Safe CSS for Hover + Active */}
      <style>
        {`
          .nav-link {
            text-decoration: none;
            color: #0a192f;
            font-weight: 500;
            position: relative;
            transition: all 0.3s ease;
          }

          .nav-link:hover {
            color: #3b82f6;
          }

          .nav-link::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -6px;
            width: 0%;
            height: 2px;
            background: #3b82f6;
            transition: 0.3s ease;
          }

          .nav-link:hover::after {
            width: 100%;
          }

          .nav-link.active {
            color: #3b82f6;
            font-weight: 600;
          }
        `}
      </style>
    </nav>
  );
};

const styles = {
  nav: {
    padding: "18px 0",
    background: "white",
    borderBottom: "1px solid #e2e8f0",
    position: "sticky",
    top: 0,
    zIndex: 1000
  },

  container: {
    width: "90%",
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  logoBox: {
    width: "42px",
    height: "42px",
    background: "#0a192f",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
    fontWeight: "800",
    fontSize: "18px"
  },

  logoText: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#0a192f"
  },

  links: {
    display: "flex",
    gap: "30px"
  },

  link: {
    fontSize: "15px"
  },

  rightSide: {
    display: "flex",
    alignItems: "center",
    gap: "18px"
  },

  getStarted: {
    background: "#0a192f",
    color: "white",
    border: "none",
    padding: "10px 22px",
    borderRadius: "8px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  },

  userIcon: {
    marginLeft: "6px",
    cursor: "pointer"
  },

  /* 🔥 NEW Avatar Style */
  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "#3b82f6",
    color: "white",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    boxShadow: "0 4px 12px rgba(59,130,246,0.4)",
    transition: "all 0.3s ease"
  }
};

export default Navbar;
