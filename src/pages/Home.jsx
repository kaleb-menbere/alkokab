"use client";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function FloatingPaths({ position }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    color: `rgba(15,23,42,${0.1 + i * 0.03})`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full"
        viewBox="0 0 696 316"
        fill="none"
        style={{ color: 'rgba(255, 215, 0, 0.1)' }}
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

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
      {/* Animated Background Paths */}
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      {/* Subtle gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.05), transparent 70%)',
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