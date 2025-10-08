import React, { useState } from "react";
import Dashboard from "./Admin";
import Organizer from "./Organizer";
import Voter from "./Voter";


const Homepage = ({ onLoginSuccess }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);
  

  const handleLoginSuccess = (role, userInfo) => {
  console.log("handleLoginSuccess called with:", role, userInfo);
  
  setUserRole(role);
  setUserData(userInfo); // Store user data
  
  const normalizedRole = role.toLowerCase().trim();
  
  if (normalizedRole === "admin") {
    setCurrentPage("dashboard");
  } else if (normalizedRole === "organizer") {
    setCurrentPage("organizer");
  } else if (normalizedRole === "voter") {
    setCurrentPage("voter");
  }
};

  const handleLoginClick = () => {
    setCurrentPage('login');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage("home");
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  // Professional Login Component
  const LoginComponent = ({onLogin}) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    
    // Sign up specific fields
    const [fullName, setFullName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [aadharNumber, setAadharNumber] = useState('');
    const [role, setRole] = useState('voter'); 

    const handleSubmit = async (e) => {
  e.preventDefault();

  const url = isSignUp
    ? "http://localhost:7075/users/signup"
    : "http://localhost:7075/users/signin";

  const payload = isSignUp
    ? { fullname: fullName, email, password, phonenum: phoneNumber, aadhar: aadharNumber, role }
    : { email, password };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.text();
    console.log("Backend Response:", result);

    if (result.startsWith("200")) {
      alert(isSignUp ? "Signup successful!" : "Login successful!");

      // Extract role and user data from backend response
      const parts = result.split("::");
      const userRole = parts[2]?.trim().toLowerCase();
      
      // Create user data object
      const userInfo = {
        fullName: isSignUp ? fullName : (parts[3] || email.split('@')[0]), // Use signup name or fallback
        email: email,
        role: userRole
      };

      console.log("User info:", userInfo); // Debug

      setTimeout(() => {
        handleLoginSuccess(userRole, userInfo);
      }, 100);

    } else {
      alert(result || "Login failed");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Network error or server unavailable!");
  }
};

    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        padding: '20px',
        boxSizing: 'border-box'
      }}>
        
        {/* Background decorative elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '15%',
          width: '100px',
          height: '100px',
          background: 'linear-gradient(45deg, #ff6b6b, #ffa726)',
          borderRadius: '20px',
          opacity: 0.7,
          transform: 'rotate(45deg)',
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        
        <div style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: '80px',
          height: '80px',
          background: 'linear-gradient(45deg, #4ecdc4, #44a08d)',
          borderRadius: '50%',
          opacity: 0.6,
          animation: 'float 8s ease-in-out infinite reverse'
        }}></div>

        <div style={{
          position: 'absolute',
          top: '30%',
          right: '20%',
          width: '60px',
          height: '60px',
          background: 'linear-gradient(45deg, #f093fb, #f5576c)',
          borderRadius: '15px',
          opacity: 0.8,
          transform: 'rotate(-20deg)',
          animation: 'float 7s ease-in-out infinite'
        }}></div>

        {/* Main container */}
        <div style={{
          display: 'flex',
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.2)',
          overflow: 'hidden',
          maxWidth: '900px',
          width: '100%',
          minHeight: isSignUp ? '380px' : '500px',
          position: 'relative',
          zIndex: 1
        }}>
          
          {/* Left side - Welcome section */}
          <div style={{
            flex: 1,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
            padding: '60px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden'
          }}>
            
            {/* Floating elements in welcome section */}
            <div style={{
              position: 'absolute',
              top: '20%',
              right: '10%',
              width: '40px',
              height: '120px',
              background: 'linear-gradient(45deg, #ff9a9e, #fad0c4)',
              borderRadius: '20px',
              opacity: 0.6,
              transform: 'rotate(15deg)',
              animation: 'float 5s ease-in-out infinite'
            }}></div>
            
            <div style={{
              position: 'absolute',
              bottom: '30%',
              right: '20%',
              width: '80px',
              height: '80px',
              background: 'linear-gradient(45deg, #ffecd2, #fcb69f)',
              borderRadius: '50%',
              opacity: 0.7,
              animation: 'float 6s ease-in-out infinite reverse'
            }}></div>

            <div style={{
              position: 'absolute',
              top: '50%',
              left: '10%',
              width: '30px',
              height: '100px',
              background: 'linear-gradient(45deg, #a8edea, #fed6e3)',
              borderRadius: '15px',
              opacity: 0.5,
              transform: 'rotate(-10deg)',
              animation: 'float 7s ease-in-out infinite'
            }}></div>

            <h1 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: '700',
              marginBottom: '20px',
              lineHeight: '1.2',
              textShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              Welcome to SecureVote
            </h1>
            
            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.1rem)',
              opacity: 0.9,
              lineHeight: '1.6',
              marginBottom: '0',
              textShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              {isSignUp 
                ? "Join our secure voting platform and participate in democratic processes with confidence and transparency."
                : "Sign in to access your secure voting dashboard and participate in elections with confidence."
              }
            </p>
          </div>
          
          {/* Right side - Login form */}
          <div style={{
            flex: 1,
            padding: '60px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            background: '#fafafa'
          }}>
            
            <div style={{
              textAlign: 'center',
              marginBottom: '40px'
            }}>
              <h2 style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: '700',
                color: '#333',
                marginBottom: '10px'
              }}>
                {isSignUp ? 'USER REGISTRATION' : 'USER LOGIN'}
              </h2>
              <div style={{
                width: '40px',
                height: '3px',
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                margin: '0 auto',
                borderRadius: '2px'
              }}></div>
            </div>

            <div style={{ width: '100%' }}>
              {isSignUp && (
                <div style={{ marginBottom: '25px' }}>
                  <div style={{
                    position: 'relative',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    overflow: 'hidden'
                  }}>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        border: 'none',
                        fontSize: '14px',
                        color: '#333',
                        backgroundColor: 'transparent',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>
              )}

              <div style={{ marginBottom: '25px' }}>
                <div style={{
                  position: 'relative',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  overflow: 'hidden'
                }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    style={{
                      width: '100%',
                      padding: isSignUp ? '10px 14px' : '18px 20px',
                      border: 'none',
                      fontSize: isSignUp ? '14px' : '16px',
                      color: '#333',
                      backgroundColor: 'transparent',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {isSignUp && (
                <div style={{ marginBottom: '25px' }}>
                  <div style={{
                    position: 'relative',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    overflow: 'hidden'
                  }}>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Phone Number"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        border: 'none',
                        fontSize: '14px',
                        color: '#333',
                        backgroundColor: 'transparent',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>
              )}

              {isSignUp && (
                <div style={{ marginBottom: '25px' }}>
                  <div style={{
                    position: 'relative',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    overflow: 'hidden'
                  }}>
                    <input
                      type="text"
                      value={aadharNumber}
                      onChange={(e) => setAadharNumber(e.target.value)}
                      placeholder="Aadhar Number"
                      maxLength="12"
                      pattern="[0-9]{12}"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        border: 'none',
                        fontSize: '14px',
                        color: '#333',
                        backgroundColor: 'transparent',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>
              )}

              <div style={{ marginBottom: '30px' }}>
                <div style={{
                  position: 'relative',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  overflow: 'hidden'
                }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    style={{
                      width: '100%',
                      padding: isSignUp ? '10px 14px' : '18px 20px',
                      paddingRight: isSignUp ? '40px' : '50px',
                      border: 'none',
                      fontSize: isSignUp ? '14px' : '16px',
                      color: '#333',
                      backgroundColor: 'transparent',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: isSignUp ? '10px' : '15px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      fontSize: isSignUp ? '16px' : '18px',
                      color: '#999',
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              {/* Role Selection Field */}
              <div style={{ marginBottom: '30px' }}>
                <div style={{
                  position: 'relative',
                  background: 'white',
                  orderRadius: '12px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  overflow: 'hidden'
                  }}>
                  <select 
                    value={role} 
                    onChange={(e) => setRole(e.target.value)}
                    style={{
                    width: '100%',
                    padding: isSignUp ? '10px 14px' : '18px 20px',
                    border: 'none',
                    fontSize: isSignUp ? '14px' : '16px',
                    color: '#333',
                    backgroundColor: 'transparent',
                    outline: 'none',
                    boxSizing: 'border-box',
                    cursor: 'pointer'
                    }}
                    >
                    <option value="voter">Voter</option>
                    <option value="organizer">Organizer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              

              {!isSignUp && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '30px'
                }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '14px',
                    color: '#666',
                    cursor: 'pointer'
                  }}>
                    <input
                      type="checkbox"
                      style={{
                        marginRight: '8px',
                        transform: 'scale(1.1)'
                      }}
                    />
                    Remember me
                  </label>
                  
                  <div style={{
                    fontSize: '14px',
                    color: '#667eea',
                    textDecoration: 'none',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}>
                    Forgot Password?
                  </div>
                </div>
              )}

              <button
                onClick={handleSubmit}
                style={{
                  width: '100%',
                  padding: '18px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.6)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }}
              >
                {isSignUp ? 'Sign Up' : 'Sign In'}
              </button>
            </div>
            

            <div style={{
              textAlign: 'center',
              marginTop: '30px',
              paddingTop: '20px',
              borderTop: '1px solid #eee'
            }}>
              <p style={{
                fontSize: '14px',
                color: '#666',
                margin: '0 0 20px 0'
              }}>
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <span 
                  onClick={() => setIsSignUp(!isSignUp)}
                  style={{
                    color: '#667eea',
                    textDecoration: 'none',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </span>
              </p>
              
              <button 
                onClick={() => setCurrentPage('home')}
                style={{
                  padding: '0.75rem 1.5rem',
                  borderRadius: '25px',
                  border: '2px solid #667eea',
                  background: 'transparent',
                  color: '#667eea',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#667eea';
                }}
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg); 
            }
            50% { 
              transform: translateY(-20px) rotate(10deg); 
            }
          }
        `}</style>
      </div>
    );
  };

  // If user clicks login, show the login component
    if (currentPage === 'login') {
    return <LoginComponent onLogin={handleLoginSuccess} />;
  }

  if (currentPage === 'dashboard') {
  return <Dashboard onLogout={handleLogout} userData={userData} />;
}
if (currentPage === 'organizer') {
  return <Organizer onLogout={handleLogout} userData={userData} />;
}
if (currentPage === 'voter') {
  return <Voter onLogout={handleLogout} userData={userData} />;
}

  return (
    <div style={{ 
      width: "100vw", 
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif", 
      margin: 0, 
      padding: 0, 
      overflow: "auto",
      boxSizing: "border-box"
    }}>
      
      {/* Navigation */}
      <nav style={{
        width: "100%",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
        zIndex: 1000,
        boxSizing: "border-box"
      }}>
        <div style={{ fontWeight: "bold", fontSize: "1.5rem", color: "#1f2937" }}>SecureVote</div>
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <a href="#home" style={{ textDecoration: "none", color: "#374151", cursor: "pointer", fontWeight: "500", transition: "color 0.3s ease" }} onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
          <a href="#about" style={{ textDecoration: "none", color: "#374151", cursor: "pointer", fontWeight: "500", transition: "color 0.3s ease" }} onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
          <a href="#services" style={{ textDecoration: "none", color: "#374151", cursor: "pointer", fontWeight: "500", transition: "color 0.3s ease" }} onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a>
          <a href="#contact" style={{ textDecoration: "none", color: "#374151", cursor: "pointer", fontWeight: "500", transition: "color 0.3s ease" }} onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
          <button
            onClick={handleLoginClick}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: "25px",
              border: "2px solid #4f46e5",
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              color: "white",
              fontWeight: "600",
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(79, 70, 229, 0.3)",
              marginLeft: "1rem"
            }}
            onMouseOver={(e) => {
              e.target.style.background = "linear-gradient(135deg, #3730a3, #6d28d9)";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 25px rgba(79, 70, 229, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "linear-gradient(135deg, #4f46e5, #7c3aed)";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 15px rgba(79, 70, 229, 0.3)";
            }}
          >
            Login / Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100vw",
          height: "100vh",
          padding: "0 2rem",
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%)",
          color: "white",
          textAlign: "center",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Background decoration */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(255,255,255,0.05) 0%, transparent 50%)",
          pointerEvents: "none"
        }}></div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: "900px", width: "100%" }}>
          <h1 style={{ 
            fontSize: "clamp(2rem, 5vw, 4rem)", 
            fontWeight: "900", 
            margin: "0 0 1.5rem 0",
            lineHeight: "1.1"
          }}>
            Secure Online <span style={{ 
              background: "linear-gradient(45deg, #60a5fa, #c084fc, #fbbf24)", 
              WebkitBackgroundClip: "text", 
              backgroundClip: "text",
              color: "transparent",
              backgroundSize: "200% 200%",
              animation: "gradient 3s ease infinite"
            }}>Voting</span>
          </h1>
          <p style={{ 
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)", 
            maxWidth: "700px", 
            margin: "0 auto 3rem", 
            lineHeight: "1.6",
            opacity: "0.95"
          }}>
            Experience democracy in the digital age with our secure, transparent, and user-friendly online voting platform.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            <button 
              style={{
                padding: "1rem 2.5rem",
                borderRadius: "50px",
                border: "none",
                fontWeight: "600",
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                color: "white",
                cursor: "pointer",
                fontSize: "1.1rem",
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                transition: "all 0.3s ease",
                transform: "translateY(0)"
              }}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 15px 40px rgba(0,0,0,0.3)";
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
              }}
              onClick={() => scrollToSection('services')}
            >
              Start Voting Now
            </button>
            <button 
              style={{
                padding: "1rem 2.5rem",
                borderRadius: "50px",
                border: "2px solid rgba(255,255,255,0.8)",
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                color: "white",
                cursor: "pointer",
                fontSize: "1.1rem",
                fontWeight: "600",
                transition: "all 0.3s ease"
              }}
              onMouseOver={(e) => {
                e.target.style.background = "rgba(255,255,255,0.2)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "rgba(255,255,255,0.1)";
                e.target.style.transform = "translateY(0)";
              }}
              onClick={() => scrollToSection('contact')}
            >
              Demo Election
            </button>
          </div>
        </div>
        
        {/* Scroll down indicator */}
        <div style={{ 
          position: "absolute", 
          bottom: "2rem", 
          left: "50%", 
          transform: "translateX(-50%)",
          cursor: "pointer",
          zIndex: 1
        }}
        onClick={() => scrollToSection('services')}
        >
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", marginBottom: "0.5rem" }}>Scroll Down</div>
          <div style={{ 
            fontSize: "1.5rem", 
            animation: "bounce 2s infinite",
            opacity: "0.8"
          }}>↓</div>
        </div>

        <style jsx>{`
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-10px); }
            60% { transform: translateY(-5px); }
          }
        `}</style>
      </section>

      {/* Services Section */}
      <section
        id="services"
        style={{
          width: "100%",
          minHeight: "100vh",
          padding: "5rem 2rem",
          backgroundColor: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          boxSizing: "border-box"
        }}
      >
        <h2 style={{ 
          fontSize: "clamp(2rem, 4vw, 2.5rem)", 
          fontWeight: "800", 
          marginBottom: "3rem", 
          textAlign: "center",
          color: "#1f2937"
        }}>Our Voting Services</h2>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: "2.5rem", 
          width: "100%", 
          maxWidth: "1200px" 
        }}>
          {[
            {
              title: "Secure Elections",
              description: "Advanced encryption and blockchain technology ensure your vote is protected and tamper-proof throughout the entire election process.",
              icon: "🔒"
            },
            {
              title: "Online Polls",
              description: "Create and manage customized polls with real-time results, perfect for surveys, feedback collection, and quick decision making.",
              icon: "📊"
            },
            {
              title: "Automated Ballot Counts",
              description: "Eliminate human error with automated counting systems that provide instant, accurate results with complete transparency.",
              icon: "⚡"
            }
          ].map((service, index) => (
            <div key={index} style={{ 
              background: "white", 
              padding: "2.5rem", 
              borderRadius: "20px", 
              boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease",
              border: "1px solid rgba(0,0,0,0.05)",
              transform: "translateY(0)"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.15)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 40px rgba(0,0,0,0.08)";
            }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1.5rem", textAlign: "center" }}>{service.icon}</div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1rem", color: "#1f2937", textAlign: "center" }}>{service.title}</h3>
              <p style={{ color: "#6b7280", lineHeight: "1.6", textAlign: "center" }}>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        style={{
          width: "100%",
          minHeight: "100vh",
          padding: "5rem 2rem",
          backgroundColor: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          boxSizing: "border-box"
        }}
      >
        <div style={{ maxWidth: "1200px", width: "100%" }}>
          <h2 style={{ 
            fontSize: "clamp(2rem, 4vw, 2.5rem)", 
            fontWeight: "800", 
            marginBottom: "2rem", 
            textAlign: "center" 
          }}>
            About <span style={{ 
              background: "linear-gradient(135deg, #4f46e5, #9333ea)", 
              WebkitBackgroundClip: "text", 
              backgroundClip: "text",
              color: "transparent" 
            }}>SecureVote</span>
          </h2>
          <p style={{ 
            fontSize: "clamp(1rem, 2.5vw, 1.125rem)", 
            color: "#6b7280", 
            marginBottom: "4rem", 
            textAlign: "center", 
            maxWidth: "800px", 
            margin: "0 auto 4rem", 
            lineHeight: "1.7" 
          }}>
            We are pioneering the future of democratic participation through cutting-edge technology. 
            Our mission is to make voting accessible, secure, and transparent for everyone, anywhere in the world.
          </p>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
            gap: "3rem",
            marginTop: "3rem" 
          }}>
            {[
              { number: "500K+", label: "Votes Processed", color: "#2563eb" },
              { number: "99.9%", label: "Uptime Guarantee", color: "#9333ea" },
              { number: "150+", label: "Elections Hosted", color: "#059669" },
              { number: "24/7", label: "Support Available", color: "#dc2626" }
            ].map((stat, index) => (
              <div key={index} style={{ textAlign: "center" }}>
                <div style={{ 
                  fontSize: "clamp(2rem, 4vw, 3rem)", 
                  fontWeight: "900", 
                  color: stat.color, 
                  marginBottom: "0.5rem" 
                }}>{stat.number}</div>
                <div style={{ color: "#6b7280", fontSize: "1.1rem", fontWeight: "500" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        style={{
          width: "100%",
          minHeight: "100vh",
          padding: "5rem 2rem",
          background: "linear-gradient(135deg, #1f2937 0%, #2563eb 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          boxSizing: "border-box"
        }}
      >
        <div style={{ maxWidth: "1200px", width: "100%" }}>
          <h2 style={{ 
            fontSize: "clamp(2rem, 4vw, 2.5rem)", 
            fontWeight: "800", 
            marginBottom: "1rem", 
            textAlign: "center" 
          }}>Get In Touch</h2>
          <p style={{ 
            fontSize: "clamp(1rem, 2.5vw, 1.125rem)", 
            color: "#e5e7eb", 
            marginBottom: "4rem", 
            textAlign: "center", 
            maxWidth: "600px", 
            margin: "0 auto 4rem",
            lineHeight: "1.6"
          }}>
            Ready to modernize your elections? Contact us to learn how SecureVote can help your organization
          </p>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", 
            gap: "4rem",
            alignItems: "start"
          }}>
            {/* Contact Information */}
            <div>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "2rem" }}>Contact Information</h3>
              <div style={{ marginBottom: "2rem" }}>
                <h4 style={{ fontWeight: "600", marginBottom: "0.5rem", fontSize: "1.1rem" }}>📞 Phone Support</h4>
                <p style={{ color: "#e5e7eb", margin: "0 0 0.25rem 0", fontSize: "1.1rem" }}>+1 (555) 123-VOTE</p>
                <p style={{ color: "#9ca3af", fontSize: "0.9rem", margin: 0 }}>24/7 Technical Support</p>
              </div>
              <div style={{ marginBottom: "2rem" }}>
                <h4 style={{ fontWeight: "600", marginBottom: "0.5rem", fontSize: "1.1rem" }}>✉️ Email</h4>
                <p style={{ color: "#e5e7eb", margin: "0 0 0.25rem 0", fontSize: "1.1rem" }}>support@securevote.com</p>
                <p style={{ color: "#9ca3af", fontSize: "0.9rem", margin: 0 }}>We'll respond within 24 hours</p>
              </div>
              <div>
                <h4 style={{ fontWeight: "600", marginBottom: "0.5rem", fontSize: "1.1rem" }}>📍 Office</h4>
                <p style={{ color: "#e5e7eb", margin: "0 0 0.25rem 0", fontSize: "1.1rem" }}>123 Democracy Street</p>
                <p style={{ color: "#e5e7eb", margin: 0, fontSize: "1.1rem" }}>Tech City, TC 12345</p>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ 
              background: "rgba(255, 255, 255, 0.1)", 
              backdropFilter: "blur(20px)",
              padding: "2.5rem", 
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.2)"
            }}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "2rem" }}>Send Us a Message</h3>
              <div style={{ display: "grid", gap: "1.5rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "500", marginBottom: "0.5rem" }}>First Name</label>
                    <input 
                      type="text" 
                      style={{
                        width: "100%",
                        padding: "0.875rem",
                        background: "rgba(255, 255, 255, 0.1)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        borderRadius: "10px",
                        color: "white",
                        fontSize: "1rem",
                        boxSizing: "border-box",
                        backdropFilter: "blur(10px)"
                      }}
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "500", marginBottom: "0.5rem" }}>Last Name</label>
                    <input 
                      type="text" 
                      style={{
                        width: "100%",
                        padding: "0.875rem",
                        background: "rgba(255, 255, 255, 0.1)",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        borderRadius: "10px",
                        color: "white",
                        fontSize: "1rem",
                        boxSizing: "border-box",
                        backdropFilter: "blur(10px)"
                      }}
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "500", marginBottom: "0.5rem" }}>Email</label>
                  <input 
                    type="email" 
                    style={{
                      width: "100%",
                      padding: "0.875rem",
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "1rem",
                      boxSizing: "border-box",
                      backdropFilter: "blur(10px)"
                    }}
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "500", marginBottom: "0.5rem" }}>Organization</label>
                  <input 
                    type="text" 
                    style={{
                      width: "100%",
                      padding: "0.875rem",
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "1rem",
                      boxSizing: "border-box",
                      backdropFilter: "blur(10px)"
                    }}
                    placeholder="Your organization name"
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.9rem", fontWeight: "500", marginBottom: "0.5rem" }}>Message</label>
                  <textarea 
                    rows="4"
                    style={{
                      width: "100%",
                      padding: "0.875rem",
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      borderRadius: "10px",
                      color: "white",
                      fontSize: "1rem",
                      resize: "vertical",
                      boxSizing: "border-box",
                      minHeight: "120px",
                      backdropFilter: "blur(10px)"
                    }}
                    placeholder="Tell us about your voting needs..."
                  ></textarea>
                </div>

                <button 
                  style={{
                    width: "100%",
                    padding: "1rem",
                    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                    border: "none",
                    borderRadius: "10px",
                    color: "white",
                    fontSize: "1rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
                  }}
                  onClick={() => alert('Message sent! We will get back to you soon.')}
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        width: "100%",
        padding: "4rem 2rem 2rem",
        backgroundColor: "#111827",
        color: "white",
        boxSizing: "border-box"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
            gap: "3rem", 
            marginBottom: "3rem" 
          }}>
            <div>
              <div style={{ fontSize: "1.5rem", fontWeight: "800", marginBottom: "1rem" }}>SecureVote</div>
              <p style={{ color: "#9ca3af", fontSize: "0.95rem", lineHeight: "1.6" }}>
                Democratizing democracy through secure, transparent, and accessible online voting solutions.
              </p>
            </div>
            
            <div>
              <h4 style={{ fontWeight: "600", marginBottom: "1rem", fontSize: "1.1rem" }}>Services</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af" }}>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Secure Elections</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Online Polls</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Ballot Counting</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Audit Services</a></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontWeight: "600", marginBottom: "1rem", fontSize: "1.1rem" }}>Company</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af" }}>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>About Us</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Privacy Policy</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Terms of Service</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Security</a></li>
              </ul>
            </div>
            
            <div>
              <h4 style={{ fontWeight: "600", marginBottom: "1rem", fontSize: "1.1rem" }}>Connect</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af" }}>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Support Center</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Documentation</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>API Reference</a></li>
                <li style={{ marginBottom: "0.75rem" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", transition: "color 0.3s" }}>Status Page</a></li>
              </ul>
            </div>
          </div>
          
          <div style={{ 
            borderTop: "1px solid #374151", 
            paddingTop: "2rem", 
            textAlign: "center", 
            color: "#9ca3af" 
          }}>
            <p style={{ margin: 0, fontSize: "0.95rem" }}>
              &copy; 2025 SecureVote. All rights reserved. Securing democracy, one vote at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage