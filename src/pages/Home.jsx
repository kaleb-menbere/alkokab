"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

// Cybercore Background Component
function CybercoreBackground({ beamCount = 70 }) {
  const [beams, setBeams] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: beamCount }).map((_, i) => {
      const riseDur = Math.random() * 3 + 5;
      const type = Math.random() < 0.15 ? 'secondary' : 'primary';
      return {
        id: i,
        type,
        style: {
          left: `${Math.random() * 100}%`,
          width: `${Math.floor(Math.random() * 2) + 1}px`,
          animationDelay: `${Math.random() * 6}s`,
          animationDuration: `${riseDur}s, ${riseDur}s`,
        },
      };
    });
    setBeams(generated);
  }, [beamCount]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: '#000',
      }}
      role="img"
      aria-label="Animated cybercore grid background"
    >
      {/* Floor / Grid Effect */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60%',
          background: `
            linear-gradient(to top, 
              rgba(255,215,0,0.03) 0%, 
              rgba(255,215,0,0.01) 40%,
              transparent 100%
            )
          `,
          zIndex: 1,
        }}
      />
      
      {/* Main Column / Glow Effect */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: '40%',
          height: '80%',
          background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.05), transparent 70%)',
          filter: 'blur(60px)',
          zIndex: 1,
        }}
      />

      {/* Light Beams Container - Now with infinite loop */}
      <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 2 }}>
        {beams.map((beam) => (
          <div
            key={beam.id}
            style={{
              position: 'absolute',
              bottom: '-20%',
              height: '120%',
              background: beam.type === 'secondary' 
                ? 'linear-gradient(to top, rgba(255,215,0,0.2), rgba(255,215,0,0))'
                : 'linear-gradient(to top, rgba(255,215,0,0.6), rgba(255,215,0,0))',
              transform: 'skewX(-45deg)',
              transformOrigin: 'bottom',
              opacity: 0,
              animation: 'riseAndFadeLoop 5s ease-in-out infinite',
              ...beam.style,
            }}
            className="light-beam"
          />
        ))}
      </div>

      {/* Horizontal Grid Lines - Always visible with pulse */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <div
            key={`h-${i}`}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${(i + 1) * 10}%`,
              height: '1px',
              background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.3), transparent)',
              opacity: 0.15,
              animation: 'pulse 4s ease-in-out infinite',
              animationDelay: `${i * 0.4}s`,
            }}
            className="grid-line"
          />
        ))}
      </div>

      {/* Vertical Grid Lines - Always visible with pulse */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <div
            key={`v-${i}`}
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${(i + 1) * 10}%`,
              width: '1px',
              background: 'linear-gradient(to bottom, transparent, rgba(255,215,0,0.3), transparent)',
              opacity: 0.15,
              animation: 'pulse 4s ease-in-out infinite',
              animationDelay: `${i * 0.4 + 2}s`,
            }}
            className="grid-line"
          />
        ))}
      </div>

      {/* Cybercore Animation Styles */}
      <style>{`
        @keyframes riseAndFadeLoop {
          0% {
            opacity: 0;
            transform: skewX(-45deg) translateY(100%) scaleY(0.5);
          }
          10% {
            opacity: 1;
            transform: skewX(-45deg) translateY(0%) scaleY(1);
          }
          90% {
            opacity: 1;
            transform: skewX(-45deg) translateY(0%) scaleY(1);
          }
          100% {
            opacity: 0;
            transform: skewX(-45deg) translateY(-100%) scaleY(0.5);
          }
        }

        .light-beam {
          animation: riseAndFadeLoop 6s ease-in-out infinite;
        }

        /* Staggered delays for beams */
        .light-beam:nth-child(5n+1) {
          animation-delay: 0s;
        }
        .light-beam:nth-child(5n+2) {
          animation-delay: 1.2s;
        }
        .light-beam:nth-child(5n+3) {
          animation-delay: 2.4s;
        }
        .light-beam:nth-child(5n+4) {
          animation-delay: 3.6s;
        }
        .light-beam:nth-child(5n+5) {
          animation-delay: 4.8s;
        }

        @keyframes pulse {
          0%, 100% { 
            opacity: 0.1;
          }
          50% { 
            opacity: 0.25;
          }
        }

        .grid-line {
          animation: pulse 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

// Main Hero Component
export default function Hero() {
  const title = "ALkokab Tech";
  const words = title.split(" ");

  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: '#000',
    }}>
      {/* Cybercore Background */}
      <CybercoreBackground beamCount={70} />

      {/* Subtle gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.03), transparent 70%)',
        zIndex: 3,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 1.5rem',
        textAlign: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          style={{ maxWidth: '56rem', margin: '0 auto' }}
        >
          {/* Small badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              borderRadius: '50px',
              background: 'rgba(255, 215, 0, 0.1)',
              border: '1px solid rgba(255, 215, 0, 0.2)',
              marginBottom: '24px',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span style={{ color: '#FFD700', fontSize: '0.875rem', fontWeight: '500' }}>
              ✦ Innovation & Excellence
            </span>
          </motion.div>

          {/* Animated Title */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 10vw, 6rem)',
            fontWeight: 'bold',
            marginBottom: '24px',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            {words.map((word, wordIndex) => (
              <span
                key={wordIndex}
                style={{
                  display: 'inline-block',
                  marginRight: '16px',
                }}
              >
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    style={{
                      display: 'inline-block',
                      background: wordIndex === 0 
                        ? 'linear-gradient(135deg, #FFD700, #F0C000)'
                        : 'linear-gradient(135deg, #ffffff, #cccccc)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      textShadow: '0 0 40px rgba(255,215,0,0.1)',
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              maxWidth: '42rem',
              margin: '0 auto 40px',
              lineHeight: 1.8,
            }}
          >
            Empowering businesses with cutting-edge technology solutions. 
            From telecommunications to cybersecurity, we deliver excellence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div style={{
              display: 'inline-block',
              position: 'relative',
              background: 'linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,215,0,0.05))',
              padding: '2px',
              borderRadius: '50px',
              backdropFilter: 'blur(10px)',
              overflow: 'hidden',
              boxShadow: '0 0 60px rgba(255,215,0,0.1)',
            }}>
              <Link
                to="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '16px 40px',
                  borderRadius: '50px',
                  background: 'linear-gradient(135deg, #FFD700, #F0C000)',
                  color: '#000',
                  fontWeight: '600',
                  fontSize: '1rem',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(255, 215, 0, 0.2)',
                }}
                className="hero-cta"
              >
                <span>Get Started</span>
                <ArrowRight size={20} style={{ transition: 'transform 0.3s ease' }} className="arrow-icon" />
              </Link>
            </div>

            <Link
              to="/features"
              style={{
                color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none',
                fontSize: '0.875rem',
                transition: 'color 0.3s ease',
              }}
              className="secondary-link"
            >
              Explore our services →
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '48px',
              marginTop: '64px',
              paddingTop: '32px',
              borderTop: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <div>
              <p style={{ color: '#FFD700', fontSize: '1.875rem', fontWeight: 'bold' }}>9+</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>Services</p>
            </div>
            <div>
              <p style={{ color: '#FFD700', fontSize: '1.875rem', fontWeight: 'bold' }}>100%</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>Satisfaction</p>
            </div>
            <div>
              <p style={{ color: '#FFD700', fontSize: '1.875rem', fontWeight: 'bold' }}>24/7</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>Support</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 40px rgba(255, 215, 0, 0.3);
        }
        
        .hero-cta:hover .arrow-icon {
          transform: translateX(4px);
        }
        
        .secondary-link:hover {
          color: #FFD700 !important;
        }
      `}</style>
    </div>
  );
}