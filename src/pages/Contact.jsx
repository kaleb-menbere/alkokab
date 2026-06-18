import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ContactForm from "../components/ContactForm";

export default function Contact() {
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
            ✦ Get In Touch
          </span>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#fff', marginBottom: '16px' }}>
            Let's <span style={{ color: '#FFD700' }}>Connect</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '42rem', margin: '0 auto', fontSize: '1.125rem' }}>
            Have a question or want to discuss a project? Reach out to us - we'd love to hear from you!
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(255,215,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Mail size={24} style={{ color: '#FFD700' }} />
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', fontWeight: '500', marginBottom: '4px' }}>Email</h3>
                    <a href="mailto:info@alkokab.tech" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
                      info@alkokab.tech
                    </a>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(0,85,164,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Phone size={24} style={{ color: '#0055A4' }} />
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', fontWeight: '500', marginBottom: '4px' }}>Phone</h3>
                    <a href="tel:+971501234567" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>
                      +971 50 123 4567
                    </a>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(255,215,0,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <MapPin size={24} style={{ color: '#FFD700' }} />
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', fontWeight: '500', marginBottom: '4px' }}>Location</h3>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>Dubai, United Arab Emirates</p>
                  </div>
                </div>
              </div>

              <div style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'rgba(0,85,164,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Clock size={24} style={{ color: '#0055A4' }} />
                  </div>
                  <div>
                    <h3 style={{ color: '#fff', fontWeight: '500', marginBottom: '4px' }}>Working Hours</h3>
                    <p style={{ color: 'rgba(255,255,255,0.7)' }}>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}