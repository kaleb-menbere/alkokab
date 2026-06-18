"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [focused, setFocused] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputVariants = {
    focus: {
      borderColor: '#FFD700',
      boxShadow: '0 0 20px rgba(255,215,0,0.1)',
      transition: { duration: 0.3 }
    },
    blur: {
      borderColor: 'rgba(255,255,255,0.1)',
      boxShadow: 'none',
      transition: { duration: 0.3 }
    }
  };

  const formFields = [
    { id: "name", label: "Name *", type: "text", placeholder: "Your name", required: true },
    { id: "email", label: "Email *", type: "email", placeholder: "your@email.com", required: true },
    { id: "subject", label: "Subject", type: "text", placeholder: "What's this about?", required: false },
    { id: "message", label: "Message *", type: "textarea", placeholder: "Tell us about your project...", required: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        padding: '24px',
        borderRadius: '16px',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative gradient background */}
      <div style={{
        position: 'absolute',
        top: -100,
        right: -100,
        width: 300,
        height: 300,
        background: 'radial-gradient(circle, rgba(255,215,0,0.05), transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: -100,
        left: -100,
        width: 300,
        height: 300,
        background: 'radial-gradient(circle, rgba(0,85,164,0.05), transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <motion.h2 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          color: '#fff', 
          marginBottom: '24px',
          position: 'relative',
          zIndex: 1
        }}
      >
        Send Us a <span style={{ color: '#FFD700' }}>Message</span>
      </motion.h2>

      {/* Success Message */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(0,200,100,0.15)',
              border: '1px solid rgba(0,200,100,0.3)',
              color: '#00C864',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <CheckCircle size={20} />
            <span>Message sent successfully! We'll get back to you soon.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              padding: '16px',
              borderRadius: '8px',
              background: 'rgba(255,0,0,0.15)',
              border: '1px solid rgba(255,0,0,0.3)',
              color: '#FF4444',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <AlertCircle size={20} />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', zIndex: 1 }}>
        {formFields.map((field, index) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <label 
              htmlFor={field.id} 
              style={{ 
                display: 'block', 
                fontSize: '0.875rem', 
                fontWeight: '500', 
                color: focused === field.id ? '#FFD700' : 'rgba(255,255,255,0.8)',
                marginBottom: '4px',
                transition: 'color 0.3s ease'
              }}
            >
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <motion.textarea
                id={field.id}
                name={field.id}
                value={formData[field.id]}
                onChange={handleChange}
                onFocus={() => setFocused(field.id)}
                onBlur={() => setFocused("")}
                required={field.required}
                rows={5}
                variants={inputVariants}
                animate={focused === field.id ? "focus" : "blur"}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  outline: 'none',
                  resize: 'none',
                  fontFamily: 'inherit',
                  transition: 'all 0.3s ease',
                }}
                placeholder={field.placeholder}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              />
            ) : (
              <motion.input
                type={field.type}
                id={field.id}
                name={field.id}
                value={formData[field.id]}
                onChange={handleChange}
                onFocus={() => setFocused(field.id)}
                onBlur={() => setFocused("")}
                required={field.required}
                variants={inputVariants}
                animate={focused === field.id ? "focus" : "blur"}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  outline: 'none',
                  transition: 'all 0.3s ease',
                }}
                placeholder={field.placeholder}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              />
            )}
          </motion.div>
        ))}

        <motion.button
          type="submit"
          disabled={isSubmitting}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ 
            scale: 1.02,
            boxShadow: '0 0 40px rgba(255,215,0,0.3)'
          }}
          whileTap={{ scale: 0.98 }}
          style={{
            width: '100%',
            padding: '14px 24px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #FFD700, #F0C000)',
            color: '#000',
            fontWeight: '600',
            border: 'none',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            position: 'relative',
            overflow: 'hidden',
            opacity: isSubmitting ? 0.7 : 1,
            transition: 'all 0.3s ease',
          }}
        >
          {/* Button shine effect */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent)',
            transform: 'rotate(45deg)',
            transition: 'all 0.5s ease',
            pointerEvents: 'none',
          }} className="button-shine" />
          
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 size={20} />
              </motion.div>
              Sending...
            </>
          ) : (
            <>
              Send Message
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Send size={16} />
              </motion.span>
            </>
          )}
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ 
            color: 'rgba(255,255,255,0.4)', 
            fontSize: '0.75rem', 
            textAlign: 'center', 
            marginTop: '16px' 
          }}
        >
          We'll get back to you within 24 hours.
        </motion.p>
      </form>

      <style>{`
        .button-shine {
          animation: shine 3s ease-in-out infinite;
        }
        
        @keyframes shine {
          0% {
            transform: translateX(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) rotate(45deg);
          }
        }
        
        input:focus, textarea:focus {
          border-color: #FFD700 !important;
          box-shadow: 0 0 20px rgba(255,215,0,0.1) !important;
        }
        
        input:hover, textarea:hover {
          border-color: rgba(255,215,0,0.3) !important;
        }
      `}</style>
    </motion.div>
  );
}