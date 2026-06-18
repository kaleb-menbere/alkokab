"use client";

import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

function NavHeader() {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto scroll to top when route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [location.pathname]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/features", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "12px 0",
        transition: "all 0.4s ease",
        background: scrolled 
          ? "rgba(10, 10, 10, 0.92)" 
          : "rgba(10, 10, 10, 0.3)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
        borderBottom: scrolled 
          ? "1px solid rgba(255, 215, 0, 0.08)" 
          : "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "70px",
                height: "70px",
                borderRadius: "10px",
                overflow: "hidden",
                padding: "4px",
              }}
            >
              <img
                src="/images/logo.png"
                alt="ALkokab Tech"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
            <span
              style={{
                fontSize: "1.1rem",
                fontWeight: "700",
                letterSpacing: "-0.5px",
              }}
            >
              <span style={{ color: "#FFD700" }}>ALkokab</span>
              <span style={{ color: "#fff" }}> Tech</span>
            </span>
          </Link>

          {/* Desktop Navigation - 21.dev Style */}
          <ul
            className="desktop-nav"
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              borderRadius: "50px",
              border: "1px solid rgba(255, 215, 0, 0.15)",
              background: "rgba(255, 255, 255, 0.05)",
              padding: "4px",
              margin: 0,
              listStyle: "none",
            }}
            onMouseLeave={() => setPosition((pv) => ({ ...pv, opacity: 0 }))}
          >
            {navLinks.map((link) => (
              <Tab
                key={link.href}
                setPosition={setPosition}
                href={link.href}
                isActive={location.pathname === link.href}
              >
                {link.label}
              </Tab>
            ))}
            <Tab
              setPosition={setPosition}
              href="/contact"
              isActive={location.pathname === "/contact"}
              isCTA={true}
            >
              Get Started
            </Tab>
            <Cursor position={position} />
          </ul>

          {/* Mobile Menu Button */}
          <button
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
              fontSize: "1.5rem",
              padding: "8px",
              borderRadius: "8px",
              transition: "all 0.3s ease",
              width: "40px",
              height: "40px",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={{ rotate: isOpen ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? "✕" : "☰"}
            </motion.div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              overflow: "hidden",
              borderTop: "1px solid rgba(255, 255, 255, 0.06)",
              marginTop: "12px",
              paddingTop: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                paddingBottom: "12px",
              }}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  style={{
                    color: location.pathname === link.href ? "#FFD700" : "rgba(255, 255, 255, 0.8)",
                    textDecoration: "none",
                    fontSize: "1rem",
                    fontWeight: "500",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    transition: "all 0.3s ease",
                    background: location.pathname === link.href ? "rgba(255, 215, 0, 0.1)" : "rgba(255, 255, 255, 0.03)",
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                style={{
                  padding: "14px 24px",
                  borderRadius: "50px",
                  background: "linear-gradient(135deg, #FFD700, #F0C000)",
                  color: "#000",
                  fontWeight: "600",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  textAlign: "center",
                  marginTop: "8px",
                  transition: "all 0.3s ease",
                }}
              >
                Get Started →
              </Link>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        .desktop-nav {
          display: flex;
        }

        .mobile-menu-btn {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}

// Tab component - plain JavaScript, no TypeScript
const Tab = ({ 
  children, 
  setPosition, 
  href, 
  isActive,
  isCTA 
}) => {
  const ref = useRef(null);

  return (
    <li
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = ref.current.getBoundingClientRect();
        setPosition({
          width,
          opacity: 1,
          left: ref.current.offsetLeft,
        });
      }}
      style={{
        position: "relative",
        zIndex: 10,
        display: "block",
        cursor: "pointer",
        padding: isCTA ? "6px 20px" : "6px 16px",
        borderRadius: "50px",
        fontSize: isCTA ? "0.8rem" : "0.8rem",
        fontWeight: "500",
        color: isCTA ? "#000" : isActive ? "#FFD700" : "rgba(255,255,255,0.7)",
        background: isCTA ? "linear-gradient(135deg, #FFD700, #F0C000)" : "transparent",
        transition: "all 0.3s ease",
        textTransform: "none",
        letterSpacing: "0.3px",
        border: "none",
        listStyle: "none",
        whiteSpace: "nowrap",
      }}
      className="tab-item"
    >
      <Link
        to={href}
        style={{
          color: "inherit",
          textDecoration: "none",
          display: "block",
        }}
      >
        {children}
      </Link>
    </li>
  );
};

// Cursor component - plain JavaScript
const Cursor = ({ position }) => {
  return (
    <motion.li
      animate={position}
      style={{
        position: "absolute",
        zIndex: 0,
        height: "80%",
        borderRadius: "50px",
        background: "rgba(255, 215, 0, 0.15)",
        border: "1px solid rgba(255, 215, 0, 0.2)",
        backdropFilter: "blur(4px)",
        listStyle: "none",
      }}
    />
  );
};

export default NavHeader;