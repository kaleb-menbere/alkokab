import { motion } from "framer-motion";

export default function About() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', paddingTop: '128px', paddingBottom: '80px', background: '#000' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,85,164,0.05), transparent, rgba(255,215,0,0.05))' }}></div>
      
      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span style={{
            display: 'inline-block',
            padding: '8px 16px',
            borderRadius: '9999px',
            background: 'rgba(255,215,0,0.1)',
            border: '1px solid rgba(255,215,0,0.2)',
            color: '#FFD700',
            fontSize: '0.875rem',
            fontWeight: '500',
            marginBottom: '16px'
          }}>
            ✦ About Us
          </span>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#fff', marginBottom: '16px' }}>
            Who <span style={{ color: '#FFD700' }}>We Are</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '42rem', margin: '0 auto', fontSize: '1.125rem' }}>
            ALkokab Tech is a leading technology solutions provider based in Dubai, UAE.
          </p>
        </motion.div>

        <div style={{ maxWidth: '768px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              padding: '48px',
              borderRadius: '16px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <h2 style={{ fontSize: '1.5rem', color: '#FFD700', marginBottom: '16px' }}>Our Mission</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '24px' }}>
              To empower businesses with innovative technology solutions that drive growth, efficiency, and success in the digital age.
            </p>

            <h2 style={{ fontSize: '1.5rem', color: '#FFD700', marginBottom: '16px' }}>Our Vision</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '24px' }}>
              To be the preferred technology partner for businesses across the Middle East, delivering excellence and innovation.
            </p>

            <h2 style={{ fontSize: '1.5rem', color: '#FFD700', marginBottom: '16px' }}>Our Values</h2>
            <ul style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 2, listStyle: 'none', padding: 0 }}>
              <li>✦ Innovation & Excellence</li>
              <li>✦ Customer-Centric Approach</li>
              <li>✦ Integrity & Transparency</li>
              <li>✦ Continuous Learning & Growth</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}