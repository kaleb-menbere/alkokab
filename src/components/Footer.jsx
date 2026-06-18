import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      position: 'relative',
      zIndex: 10,
      background: 'rgba(0,0,0,0.95)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      paddingTop: '48px',
      paddingBottom: '48px'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              <span style={{ color: '#FFD700' }}>ALkokab</span>
              <span style={{ color: '#fff' }}> Tech</span>
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', maxWidth: '24rem' }}>
              Empowering businesses with innovative technology solutions.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: '500', marginBottom: '16px' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', listStyle: 'none', padding: 0 }}>
              <li><Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.875rem' }}>Home</Link></li>
              <li><Link to="/features" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.875rem' }}>Features</Link></li>
              <li><Link to="/about" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.875rem' }}>About</Link></li>
              <li><Link to="/contact" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.875rem' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontWeight: '500', marginBottom: '16px' }}>Contact</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none', padding: 0 }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
                <Mail size={16} style={{ color: '#FFD700' }} />
                <a href="mailto:info@alkokab.tech" style={{ color: 'inherit', textDecoration: 'none' }}>info@alkokab.tech</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
                <Phone size={16} style={{ color: '#FFD700' }} />
                <a href="tel:+971501234567" style={{ color: 'inherit', textDecoration: 'none' }}>+971 50 123 4567</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
                <MapPin size={16} style={{ color: '#FFD700' }} />
                <span>Dubai, UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          marginTop: '32px',
          paddingTop: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem' }}>
            © {new Date().getFullYear()} ALkokab Tech FZE LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}