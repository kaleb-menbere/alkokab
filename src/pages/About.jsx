"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { 
  Rocket, 
  Eye, 
  Heart, 
  Target, 
  Users, 
  ShieldCheck,
  Award,
  TrendingUp 
} from "lucide-react";

// Cybercore Background Component
function CybercoreBackground({ beamCount = 50 }) {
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

      {/* Light Beams Container */}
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
              animation: 'riseAndFadeLoop 6s ease-in-out infinite',
              ...beam.style,
            }}
            className="light-beam"
          />
        ))}
      </div>

      {/* Horizontal Grid Lines */}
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

      {/* Vertical Grid Lines */}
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

export default function About() {
  const values = [
    {
      icon: Rocket,
      title: "Innovation & Excellence",
      description: "We continuously push boundaries to deliver cutting-edge solutions.",
      color: "#FFD700"
    },
    {
      icon: Users,
      title: "Customer-Centric Approach",
      description: "Your success is our priority. We put our clients at the heart of everything we do.",
      color: "#00C8FF"
    },
    {
      icon: ShieldCheck,
      title: "Integrity & Transparency",
      description: "We operate with honesty, ethics, and complete transparency.",
      color: "#00C864"
    },
    {
      icon: TrendingUp,
      title: "Continuous Learning & Growth",
      description: "We embrace change and continuously evolve to stay ahead.",
      color: "#A000FF"
    }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden', background: '#000' }}>
      {/* Cybercore Background */}
      <CybercoreBackground beamCount={50} />

      {/* Gradient overlay */}
      <div style={{ 
        position: 'absolute', 
        inset: 0, 
        background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.03), transparent 70%)',
        zIndex: 1 
      }} />

      {/* Content */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        maxWidth: '1280px', 
        margin: '0 auto', 
        padding: '128px 1.5rem 80px'
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'inline-block',
              padding: '8px 20px',
              borderRadius: '50px',
              background: 'rgba(255,215,0,0.1)',
              border: '1px solid rgba(255,215,0,0.2)',
              marginBottom: '24px',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span style={{ color: '#FFD700', fontSize: '0.875rem', fontWeight: '500' }}>
              ✦ About Us
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ 
              fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
              fontWeight: 'bold', 
              color: '#fff', 
              marginBottom: '16px' 
            }}
          >
            Who <span style={{ color: '#FFD700' }}>We Are</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{ 
              color: 'rgba(255,255,255,0.6)', 
              maxWidth: '42rem', 
              margin: '0 auto', 
              fontSize: 'clamp(1rem, 1.5vw, 1.125rem)',
              lineHeight: 1.8
            }}
          >
            ALkokab Tech is a leading technology solutions provider based in Dubai, UAE, 
            committed to delivering excellence and innovation.
          </motion.p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px',
          marginBottom: '48px'
        }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -8 }}
            style={{
              padding: '32px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,215,0,0.03))',
              border: '1px solid rgba(255,215,0,0.1)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease',
            }}
            className="mission-card"
          >
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '12px',
              background: 'rgba(255,215,0,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}>
              <Target size={28} style={{ color: '#FFD700' }} />
            </div>
            <h2 style={{ fontSize: '1.5rem', color: '#FFD700', marginBottom: '12px' }}>Our Mission</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
              To empower businesses with innovative technology solutions that drive growth, 
              efficiency, and success in the digital age.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -8 }}
            style={{
              padding: '32px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(0,85,164,0.1), rgba(0,85,164,0.03))',
              border: '1px solid rgba(0,85,164,0.1)',
              backdropFilter: 'blur(10px)',
              transition: 'all 0.3s ease',
            }}
            className="vision-card"
          >
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '12px',
              background: 'rgba(0,85,164,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}>
              <Eye size={28} style={{ color: '#1E6DB5' }} />
            </div>
            <h2 style={{ fontSize: '1.5rem', color: '#1E6DB5', marginBottom: '12px' }}>Our Vision</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
              To be the preferred technology partner for businesses across the Middle East, 
              delivering excellence and innovation.
            </p>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            padding: '48px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px' }}>
              Our <span style={{ color: '#FFD700' }}>Values</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
              The principles that guide everything we do
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '24px'
          }}>
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  padding: '24px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'all 0.3s ease',
                  textAlign: 'center',
                }}
                className="value-card"
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: `rgba(255,215,0,0.05)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px',
                  border: `1px solid ${value.color}20`,
                }}>
                  <value.icon size={24} style={{ color: value.color }} />
                </div>
                <h3 style={{ 
                  fontSize: '1rem', 
                  fontWeight: '600', 
                  color: '#fff', 
                  marginBottom: '8px' 
                }}>
                  {value.title}
                </h3>
                <p style={{ 
                  color: 'rgba(255,255,255,0.5)', 
                  fontSize: '0.875rem', 
                  lineHeight: 1.6 
                }}>
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          style={{
            marginTop: '48px',
            padding: '32px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(255,215,0,0.05), rgba(0,85,164,0.05))',
            border: '1px solid rgba(255,215,0,0.05)',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Award size={32} style={{ color: '#FFD700' }} />
            <span style={{ color: '#FFD700', fontSize: '1.25rem', fontWeight: '600' }}>
              Trusted by Businesses Across the Middle East
            </span>
          </div>
          <p style={{ 
            color: 'rgba(255,255,255,0.4)', 
            fontSize: '0.875rem', 
            marginTop: '8px' 
          }}>
            Join our growing community of satisfied clients
          </p>
        </motion.div>
      </div>

      <style>{`
        .mission-card:hover {
          border-color: rgba(255,215,0,0.3) !important;
          box-shadow: 0 8px 40px rgba(255,215,0,0.05);
        }
        
        .vision-card:hover {
          border-color: rgba(0,85,164,0.3) !important;
          box-shadow: 0 8px 40px rgba(0,85,164,0.05);
        }
        
        .value-card:hover {
          border-color: rgba(255,215,0,0.15) !important;
          background: rgba(255,255,255,0.05) !important;
        }
      `}</style>
    </div>
  );
}