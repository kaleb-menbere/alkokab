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

const services = [
  {
    icon: Wifi,
    title: "Telecommunications Equipment Trading",
    description: "High-quality telecom equipment and solutions for modern communication needs.",
    bg: 'linear-gradient(135deg, rgba(0,85,164,0.2), rgba(0,85,164,0.1))',
    iconColor: '#1E6DB5'
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    description: "Complete e-commerce solutions to help you sell products and services online.",
    bg: 'linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,165,0,0.1))',
    iconColor: '#FFD700'
  },
  {
    icon: Share2,
    title: "E-Commerce Through Social Media",
    description: "Leverage social media platforms to boost your online sales and engagement.",
    bg: 'linear-gradient(135deg, rgba(0,200,255,0.2), rgba(0,85,164,0.1))',
    iconColor: '#00C8FF'
  },
  {
    icon: Code,
    title: "Social Media Apps Development",
    description: "Custom social media application development and management services.",
    bg: 'linear-gradient(135deg, rgba(160,0,255,0.2), rgba(255,0,200,0.1))',
    iconColor: '#A000FF'
  },
  {
    icon: Download,
    title: "Software Installation",
    description: "Professional software installation and configuration services.",
    bg: 'linear-gradient(135deg, rgba(0,200,100,0.2), rgba(0,100,200,0.1))',
    iconColor: '#00C864'
  },
  {
    icon: Shield,
    title: "Data Management & Cyber Security",
    description: "Comprehensive data management and cybersecurity solutions to protect your business.",
    bg: 'linear-gradient(135deg, rgba(255,0,0,0.2), rgba(200,0,0,0.1))',
    iconColor: '#FF0000'
  },
  {
    icon: Briefcase,
    title: "Management Consultancies",
    description: "Expert management consulting to optimize your business operations.",
    bg: 'linear-gradient(135deg, rgba(75,0,200,0.2), rgba(0,85,164,0.1))',
    iconColor: '#4B00C8'
  },
  {
    icon: Truck,
    title: "Logistics Consultancy",
    description: "Strategic logistics consulting to streamline your supply chain.",
    bg: 'linear-gradient(135deg, rgba(255,165,0,0.2), rgba(255,215,0,0.1))',
    iconColor: '#FFA500'
  },
  {
    icon: Megaphone,
    title: "Advertising Agency",
    description: "Creative advertising solutions to elevate your brand presence.",
    bg: 'linear-gradient(135deg, rgba(255,0,150,0.2), rgba(200,0,100,0.1))',
    iconColor: '#FF0096'
  }
];

export default function Features() {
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
            ✦ Our Services
          </span>
          <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#fff', marginBottom: '16px' }}>
            Comprehensive <span style={{ color: '#FFD700' }}>Technology</span> Solutions
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '42rem', margin: '0 auto', fontSize: '1.125rem' }}>
            From telecommunications to cybersecurity, we provide end-to-end solutions tailored to your business needs.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              style={{
                padding: '32px',
                borderRadius: '16px',
                background: service.bg,
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}>
                <service.icon size={28} style={{ color: service.iconColor }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#fff', marginBottom: '8px' }}>{service.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.625 }}>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}