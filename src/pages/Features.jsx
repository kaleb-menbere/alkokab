"use client";

import { motion } from "framer-motion";
import { 
  Wifi, 
  ShoppingBag, 
  Share2, 
  Code, 
  Download, 
  Shield, 
  Briefcase, 
  Truck, 
  Megaphone 
} from "lucide-react";
import { useState, useEffect } from "react";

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

const services = [
  {
    icon: Wifi,
    title: "Telecommunications Equipment Trading",
    description: "High-quality telecom equipment and solutions for modern communication needs.",
    bg: 'linear-gradient(135deg, rgba(0,85,164,0.2), rgba(0,85,164,0.1))',
    iconColor: '#1E6DB5',
    glow: '0 0 30px rgba(0,85,164,0.1)'
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    description: "Complete e-commerce solutions to help you sell products and services online.",
    bg: 'linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,165,0,0.1))',
    iconColor: '#FFD700',
    glow: '0 0 30px rgba(255,215,0,0.1)'
  },
  {
    icon: Share2,
    title: "E-Commerce Through Social Media",
    description: "Leverage social media platforms to boost your online sales and engagement.",
    bg: 'linear-gradient(135deg, rgba(0,200,255,0.2), rgba(0,85,164,0.1))',
    iconColor: '#00C8FF',
    glow: '0 0 30px rgba(0,200,255,0.1)'
  },
  {
    icon: Code,
    title: "Social Media Apps Development",
    description: "Custom social media application development and management services.",
    bg: 'linear-gradient(135deg, rgba(160,0,255,0.2), rgba(255,0,200,0.1))',
    iconColor: '#A000FF',
    glow: '0 0 30px rgba(160,0,255,0.1)'
  },
  {
    icon: Download,
    title: "Software Installation",
    description: "Professional software installation and configuration services.",
    bg: 'linear-gradient(135deg, rgba(0,200,100,0.2), rgba(0,100,200,0.1))',
    iconColor: '#00C864',
    glow: '0 0 30px rgba(0,200,100,0.1)'
  },
  {
    icon: Shield,
    title: "Data Management & Cyber Security",
    description: "Comprehensive data management and cybersecurity solutions to protect your business.",
    bg: 'linear-gradient(135deg, rgba(255,0,0,0.2), rgba(200,0,0,0.1))',
    iconColor: '#FF4444',
    glow: '0 0 30px rgba(255,0,0,0.1)'
  },
  {
    icon: Briefcase,
    title: "Management Consultancies",
    description: "Expert management consulting to optimize your business operations.",
    bg: 'linear-gradient(135deg, rgba(75,0,200,0.2), rgba(0,85,164,0.1))',
    iconColor: '#7B2FBE',
    glow: '0 0 30px rgba(75,0,200,0.1)'
  },
  {
    icon: Truck,
    title: "Logistics Consultancy",
    description: "Strategic logistics consulting to streamline your supply chain.",
    bg: 'linear-gradient(135deg, rgba(255,165,0,0.2), rgba(255,215,0,0.1))',
    iconColor: '#FFA500',
    glow: '0 0 30px rgba(255,165,0,0.1)'
  },
  {
    icon: Megaphone,
    title: "Advertising Agency",
    description: "Creative advertising solutions to elevate your brand presence.",
    bg: 'linear-gradient(135deg, rgba(255,0,150,0.2), rgba(200,0,100,0.1))',
    iconColor: '#FF0096',
    glow: '0 0 30px rgba(255,0,150,0.1)'
  }
];

export default function Features() {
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
              ✦ Our Services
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
            Comprehensive <span style={{ color: '#FFD700' }}>Technology</span> Solutions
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
            From telecommunications to cybersecurity, we provide end-to-end solutions tailored to your business needs.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px',
          alignItems: 'stretch'
        }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              style={{
                padding: '32px',
                borderRadius: '16px',
                background: service.bg,
                border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
              className="service-card"
            >
              {/* Glow effect on hover */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle at center, ${service.iconColor}10, transparent 70%)`,
                opacity: 0,
                transition: 'opacity 0.5s ease',
                pointerEvents: 'none',
              }} className="card-glow" />

              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                position: 'relative',
                zIndex: 1,
                boxShadow: service.glow,
              }}>
                <service.icon size={28} style={{ color: service.iconColor }} />
              </div>
              <h3 style={{ 
                fontSize: '1.1rem', 
                fontWeight: '600', 
                color: '#fff', 
                marginBottom: '8px',
                position: 'relative',
                zIndex: 1
              }}>
                {service.title}
              </h3>
              <p style={{ 
                color: 'rgba(255,255,255,0.6)', 
                fontSize: '0.875rem', 
                lineHeight: 1.7,
                position: 'relative',
                zIndex: 1
              }}>
                {service.description}
              </p>

              {/* Decorative line */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: `linear-gradient(to right, transparent, ${service.iconColor}40, transparent)`,
                transform: 'scaleX(0)',
                transition: 'transform 0.5s ease',
                transformOrigin: 'center',
              }} className="card-line" />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .service-card:hover .card-glow {
          opacity: 1 !important;
        }
        
        .service-card:hover .card-line {
          transform: scaleX(1) !important;
        }
        
        .service-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .service-card:hover {
          border-color: rgba(255,215,0,0.2) !important;
          box-shadow: 0 8px 40px rgba(0,0,0,0.4);
        }
      `}</style>
    </div>
  );
}