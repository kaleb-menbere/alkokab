"use client";

import React from "react";
import { Link } from "react-router-dom";
import { 
  FiTwitter, 
  FiMail, 
  FiPhone, 
  FiMapPin 
} from "react-icons/fi";
import { 
  FaLinkedinIn, 
  FaGithub 
} from "react-icons/fa";

export default function Footer({
  brandName = "ALkokab Tech",
  brandDescription = "Empowering businesses with innovative technology solutions.",
  className,
}) {
  // Social links
  const socialLinks = [
    {
      icon: <FaLinkedinIn size={20} />,
      href: "https://linkedin.com/company/alkokab-tech",
      label: "LinkedIn",
    },
    {
      icon: <FiMail size={20} />,
      href: "mailto:info@alkokab.tech",
      label: "Email",
    },
    {
      icon: <FiTwitter size={20} />,
      href: "https://twitter.com/alkokabtech",
      label: "Twitter",
    },
    {
      icon: <FaGithub size={20} />,
      href: "https://github.com/alkokab-tech",
      label: "GitHub",
    },
  ];

  // Navigation links
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/features" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  // Contact info
  const contactInfo = [
    { icon: <FiPhone size={16} />, text: "+971 50 123 4567", href: "tel:+971501234567" },
    { icon: <FiMail size={16} />, text: "info@alkokab.tech", href: "mailto:info@alkokab.tech" },
    { icon: <FiMapPin size={16} />, text: "Dubai, UAE", href: null },
  ];

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      marginTop: 0,
      overflow: 'hidden',
    }}>
      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(0,0,0,0.95)',
        marginTop: '80px',
        position: 'relative',
      }}>
        <div style={{
          maxWidth: '1280px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          margin: '0 auto',
          minHeight: '30rem',
          position: 'relative',
          padding: '40px 1.5rem 40px',
        }}>
          {/* Main Content */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            marginBottom: '48px',
            width: '100%',
          }}>
            <div style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}>
              {/* Brand Name & Description with Logo */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1,
                gap: '12px',
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                }}>
                  <span style={{
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                    color: '#fff',
                  }}>
                    <span style={{ color: '#FFD700' }}>ALkokab</span>
                    <span style={{ color: '#fff' }}> Tech</span>
                  </span>
                </div>
                <p style={{
                  color: 'rgba(255,255,255,0.6)',
                  fontWeight: '500',
                  textAlign: 'center',
                  maxWidth: '384px',
                  fontSize: '0.875rem',
                }}>
                  {brandDescription}
                </p>
              </div>

              {/* Social Links */}
              <div style={{
                display: 'flex',
                gap: '16px',
                marginTop: '12px',
                marginBottom: '32px',
              }}>
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    style={{
                      color: 'rgba(255,255,255,0.4)',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.05)',
                    }}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.icon}
                    <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>
                      {link.label}
                    </span>
                  </a>
                ))}
              </div>

              {/* Navigation Links */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '24px',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: 'rgba(255,255,255,0.5)',
                maxWidth: '100%',
                padding: '0 1rem',
              }}>
                {navLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    style={{
                      color: 'rgba(255,255,255,0.5)',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                    }}
                    className="nav-link-footer"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Contact Info */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '16px 32px',
                marginTop: '24px',
                padding: '16px 24px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}>
                {contactInfo.map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'rgba(255,255,255,0.6)',
                    fontSize: '0.875rem',
                  }}>
                    <span style={{ color: '#FFD700' }}>{item.icon}</span>
                    {item.href ? (
                      <a href={item.href} style={{ color: 'inherit', textDecoration: 'none' }}>
                        {item.text}
                      </a>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div style={{
            marginTop: '80px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 1rem',
          }}>
            <p style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.4)',
              textAlign: 'center',
            }}>
              ©{new Date().getFullYear()} {brandName}. All rights reserved.
            </p>
            <nav style={{
              display: 'flex',
              gap: '16px',
            }}>
              <a
                href="#"
                style={{
                  fontSize: '0.875rem',
                  color: 'rgba(255,255,255,0.4)',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
                className="creator-link"
              >
                Crafted with ❤️ in Dubai
              </a>
            </nav>
          </div>
        </div>

        {/* Large Background Text */}
        <div style={{
          background: 'linear-gradient(to bottom, rgba(255,215,0,0.08), rgba(255,215,0,0.03), transparent)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: 1,
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          bottom: '160px',
          fontWeight: '800',
          letterSpacing: '-0.02em',
          pointerEvents: 'none',
          userSelect: 'none',
          textAlign: 'center',
          padding: '0 1rem',
          fontSize: 'clamp(3rem, 12vw, 10rem)',
          maxWidth: '95vw',
          whiteSpace: 'nowrap',
        }}>
          {brandName.toUpperCase()}
        </div>

        {/* Bottom Logo - No background, bigger */}
        <div style={{
          position: 'absolute',
          bottom: '0px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            width: '300px',
            height: '300px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img 
              src="/images/logo.png" 
              alt="ALkokab Tech" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                parent.style.background = 'linear-gradient(135deg, #FFD700, #F0C000)';
                parent.style.borderRadius = '20px';
                parent.style.width = '100px';
                parent.style.height = '100px';
                parent.innerHTML = `
                  <span style="
                    font-size: 3rem; 
                    font-weight: bold; 
                    color: #000;
                  ">A</span>
                `;
              }}
            />
          </div>
        </div>

        {/* Bottom Line */}
        <div style={{
          position: 'absolute',
          bottom: '128px',
          height: '2px',
          background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.1), transparent)',
          width: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
        }} />

        {/* Bottom Shadow */}
        <div style={{
          position: 'absolute',
          bottom: '112px',
          width: '100%',
          height: '96px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.4), transparent)',
          filter: 'blur(16px)',
        }} />
      </footer>

      <style>{`
        .social-link:hover {
          color: #FFD700 !important;
          border-color: rgba(255,215,0,0.3) !important;
          background: rgba(255,215,0,0.1) !important;
          transform: translateY(-2px);
        }

        .nav-link-footer:hover {
          color: #FFD700 !important;
        }

        .creator-link:hover {
          color: #FFD700 !important;
        }
      `}</style>
    </section>
  );
}