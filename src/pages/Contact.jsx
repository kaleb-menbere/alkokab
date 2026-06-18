"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import ContactForm from "../components/ContactForm";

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

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "info@alkokab.tech",
      href: "mailto:info@alkokab.tech",
      bg: 'rgba(255,215,0,0.2)',
      color: '#FFD700',
      delay: 0.3
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+971 50 123 4567",
      href: "tel:+971501234567",
      bg: 'rgba(0,85,164,0.2)',
      color: '#1E6DB5',
      delay: 0.4
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Dubai, United Arab Emirates",
      href: null,
      bg: 'rgba(255,215,0,0.2)',
      color: '#FFD700',
      delay: 0.5
    },
    {
      icon: Clock,
      title: "Working Hours",
      value: "Monday - Friday: 9:00 AM - 6:00 PM",
      href: null,
      bg: 'rgba(0,85,164,0.2)',
      color: '#1E6DB5',
      delay: 0.6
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
              ✦ Get In Touch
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
            Let's <span style={{ color: '#FFD700' }}>Connect</span>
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
            Have a question or want to discuss a project? Reach out to us - we'd love to hear from you!
          </motion.p>
        </motion.div>

        {/* Contact Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px',
          marginBottom: '48px'
        }}>
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: info.delay }}
              whileHover={{ y: -4 }}
              style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                cursor: info.href ? 'pointer' : 'default',
              }}
              className="contact-card"
              onClick={() => info.href && window.location.assign(info.href)}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: info.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                }}>
                  <info.icon size={24} style={{ color: info.color }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#fff', fontWeight: '500', marginBottom: '4px', fontSize: '0.875rem' }}>
                    {info.title}
                  </h3>
                  {info.href ? (
                    <a 
                      href={info.href} 
                      style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        transition: 'color 0.3s ease',
                      }}
                      className="contact-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem' }}>
                      {info.value}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Form Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          style={{
            padding: '24px',
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(255,215,0,0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
            }}>
              <MessageCircle size={24} style={{ color: '#FFD700' }} />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', marginBottom: '8px' }}>
              Send Us a <span style={{ color: '#FFD700' }}>Message</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>
              We'll get back to you within 24 hours
            </p>
          </div>
          <ContactForm />
        </motion.div>
      </div>

      <style>{`
        .contact-card:hover {
          border-color: rgba(255,215,0,0.2) !important;
          background: rgba(255,255,255,0.05) !important;
          box-shadow: 0 8px 40px rgba(0,0,0,0.3);
        }
        
        .contact-card:hover .contact-link {
          color: #FFD700 !important;
        }
        
        .contact-link:hover {
          color: #FFD700 !important;
        }
      `}</style>
    </div>
  );
}