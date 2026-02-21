import "@/App.css";
import { BrowserRouter, Routes, Route, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import axios from "axios";
import { 
  Fingerprint, 
  Shield, 
  Bell, 
  Smartphone, 
  Clock, 
  Users, 
  Building2, 
  Heart, 
  Check, 
  ChevronRight,
  Menu,
  X,
  Pill,
  Lock,
  AlertTriangle,
  Zap,
  Activity,
  ChevronDown,
  Loader2,
  CheckCircle,
  XCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Navigation Component
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#pricing", label: "Pricing" },
    { href: "#impact", label: "Impact" },
    { href: "/order", label: "Order", isRoute: true },
    { href: "/premium", label: "Premium", isRoute: true }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "nav-blur shadow-soft border-b border-slate-100" : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" data-testid="logo">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">PillLock</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
                  data-testid={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-600 hover:text-teal-600 font-medium transition-colors"
                  data-testid={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
                >
                  {link.label}
                </a>
              )
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-6 py-2 font-semibold btn-primary"
              data-testid="nav-cta-btn"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-slate-100"
            data-testid="mobile-menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-3 text-slate-600 hover:text-teal-600 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full">
              Get Started
            </Button>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12 overflow-hidden" data-testid="hero-section">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Biometric Security Meets Healthcare
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6"
            >
              The Right Medication.
              <br />
              <span className="gradient-text">The Right Time.</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-slate-600 mb-8 max-w-lg"
            >
              PillLock is a biometric, tamper-resistant medication dispenser that ensures the right person accesses the right medication—instantly and securely.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Button 
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-6 text-lg font-semibold btn-primary shadow-lg"
                data-testid="hero-cta-btn"
                onClick={() => window.location.href = '/order'}
              >
                Pre-Order Now
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="rounded-full px-8 py-6 text-lg font-medium border-slate-200 hover:border-teal-300 hover:bg-teal-50"
                data-testid="hero-demo-btn"
              >
                Watch Demo
              </Button>
            </motion.div>
            
            {/* Stats */}
            <motion.div 
              variants={fadeInUp}
              className="flex gap-12 mt-12 pt-8 border-t border-slate-100"
            >
              <div>
                <div className="text-3xl font-bold text-slate-900">&lt;0.5s</div>
                <div className="text-slate-500 text-sm">Unlock Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">99%+</div>
                <div className="text-slate-500 text-sm">Accuracy Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">24/7</div>
                <div className="text-slate-500 text-sm">Monitoring</div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Content - Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1733811210700-1976e924074f?w=800&q=80"
                alt="PillLock Smart Dispenser"
                className="w-full rounded-3xl shadow-floating hero-image-mask"
                data-testid="hero-product-image"
              />
              
              {/* Floating Glass Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-1/4 glass-card rounded-2xl p-4 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Next Dose</div>
                    <div className="text-lg font-bold text-slate-900">8:00 AM</div>
                  </div>
                </div>
              </motion.div>
              
              {/* Verified Badge */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -left-4 bottom-1/4 glass-card rounded-2xl p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm font-semibold text-slate-800">Verified</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
      >
        <span className="text-sm">Scroll to explore</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};

// Problem Section
const ProblemSection = () => {
  const problems = [
    { icon: AlertTriangle, text: "Missed doses leading to health complications", stat: "50%" },
    { icon: Pill, text: "Wrong medication or double dosing", stat: "30%" },
    { icon: Users, text: "Unauthorized access to controlled substances", stat: "25%" },
    { icon: Activity, text: "Preventable hospitalizations yearly", stat: "125K+" }
  ];

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-slate-50 noise-overlay" data-testid="problem-section">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-teal-600 font-semibold text-sm uppercase tracking-wide">
            The Problem
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4">
            Medication Non-Adherence is a{" "}
            <span className="text-orange-500">$528 Billion</span> Problem
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            Traditional pill organizers rely entirely on memory. Smart dispensers are slow, bulky, and lack security. There's a safety gap.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 shadow-soft bento-item border border-slate-100"
            >
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <problem.icon className="w-7 h-7 text-orange-500" />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-2">{problem.stat}</div>
              <p className="text-slate-600">{problem.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Features Section (Bento Grid)
const FeaturesSection = () => {
  const features = [
    {
      icon: Fingerprint,
      title: "Biometric Security",
      description: "Instant fingerprint or facial recognition authentication in under 0.5 seconds. No PINs to forget.",
      size: "large",
      image: "https://images.unsplash.com/photo-1585079374502-415f8516dcc3?w=600&q=80"
    },
    {
      icon: Shield,
      title: "Tamper Detection",
      description: "Advanced sensors detect any attempt to force open or move the device, triggering instant alerts.",
      size: "medium"
    },
    {
      icon: Bell,
      title: "Real-Time Alerts",
      description: "Caregivers receive instant notifications for missed doses, unauthorized access, or device tampering.",
      size: "medium"
    },
    {
      icon: Smartphone,
      title: "Companion App",
      description: "Track adherence, set schedules, view history, and receive reminders—all from your smartphone.",
      size: "tall",
      image: "https://images.unsplash.com/photo-1758691031979-6128d4029604?w=600&q=80"
    },
    {
      icon: Zap,
      title: "Instant Access",
      description: "Emergency override ensures critical medications are never delayed.",
      size: "small"
    },
    {
      icon: Lock,
      title: "99%+ Accuracy",
      description: "Industry-leading true approval rate with virtually zero false rejections.",
      size: "small"
    }
  ];

  return (
    <section id="features" className="py-24 md:py-32 px-6 md:px-12" data-testid="features-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-teal-600 font-semibold text-sm uppercase tracking-wide">
            Features
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4">
            Security Meets <span className="gradient-text">Simplicity</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            PillLock combines four things competitors fail to integrate: speed, security, monitoring, and tamper prevention.
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px]"
        >
          {/* Large Feature - Biometric */}
          <motion.div
            variants={fadeInUp}
            className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-2xl bento-item group"
          >
            <img 
              src={features[0].image} 
              alt={features[0].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="w-14 h-14 bg-teal-500/20 backdrop-blur rounded-xl flex items-center justify-center mb-4 border border-teal-400/30">
                <Fingerprint className="w-7 h-7 text-teal-300" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{features[0].title}</h3>
              <p className="text-slate-300">{features[0].description}</p>
            </div>
          </motion.div>

          {/* Medium Features */}
          {features.slice(1, 3).map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft bento-item flex flex-col"
            >
              <div className="w-12 h-12 feature-icon rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600 text-sm flex-grow">{feature.description}</p>
            </motion.div>
          ))}

          {/* Tall Feature - App */}
          <motion.div
            variants={fadeInUp}
            className="row-span-2 relative overflow-hidden rounded-2xl bento-item group"
          >
            <img 
              src={features[3].image} 
              alt={features[3].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="w-12 h-12 bg-teal-500/20 backdrop-blur rounded-xl flex items-center justify-center mb-3 border border-teal-400/30">
                <Smartphone className="w-6 h-6 text-teal-300" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{features[3].title}</h3>
              <p className="text-slate-300 text-sm">{features[3].description}</p>
            </div>
          </motion.div>

          {/* Small Features */}
          {features.slice(4).map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-soft bento-item"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 feature-icon rounded-lg flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      title: "Load Medications",
      description: "Simply fill the compartments with your prescribed medications. Each slot is clearly labeled for easy organization."
    },
    {
      number: "02",
      title: "Set Your Schedule",
      description: "Use the companion app to set personalized medication schedules with custom reminders and caregiver notifications."
    },
    {
      number: "03",
      title: "Verify Your Identity",
      description: "Place your finger on the biometric sensor. Authentication completes in under 0.5 seconds with 99%+ accuracy."
    },
    {
      number: "04",
      title: "Dispense & Track",
      description: "The correct compartment unlocks, medication is dispensed, and your adherence is automatically logged."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 px-6 md:px-12 bg-slate-900" data-testid="how-it-works-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-teal-400 font-semibold text-sm uppercase tracking-wide">
            How It Works
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4">
            Simple. Secure. <span className="text-teal-400">Seamless.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="relative"
        >
          {/* Timeline line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-teal-400 to-transparent" />
          
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`lg:flex items-center gap-12 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:text-left lg:pl-16"}`}>
                  <div className={`bg-slate-800 rounded-2xl p-8 border border-slate-700 ${index % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"} max-w-md`}>
                    <span className="text-5xl font-bold text-teal-500/30">{step.number}</span>
                    <h3 className="text-xl font-bold text-white mt-2 mb-3">{step.title}</h3>
                    <p className="text-slate-400">{step.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="hidden lg:flex items-center justify-center relative z-10">
                  <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-teal-500/30">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </div>
                
                {/* Spacer */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Target Market Section
const TargetMarketSection = () => {
  const markets = [
    {
      icon: Heart,
      title: "Seniors & Chronic Patients",
      description: "Managing multiple prescriptions with confidence and independence.",
      color: "bg-rose-100 text-rose-600"
    },
    {
      icon: Users,
      title: "Caregivers & Families",
      description: "Peace of mind with real-time monitoring and instant alerts.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Building2,
      title: "Healthcare Facilities",
      description: "Senior living, rehab centers, and mental health facilities.",
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <section className="py-24 md:py-32 px-6 md:px-12" data-testid="target-market-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span variants={fadeInUp} className="text-teal-600 font-semibold text-sm uppercase tracking-wide">
              Who We Serve
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4 mb-6">
              Built for Those Who <span className="gradient-text">Need It Most</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-8">
              PillLock serves patients, caregivers, and healthcare providers with a unified solution that bridges the gap between convenience and security.
            </motion.p>
            
            <div className="space-y-4">
              {markets.map((market, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className={`w-12 h-12 ${market.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <market.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{market.title}</h3>
                    <p className="text-slate-600">{market.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=800&q=80"
              alt="Doctor with patient"
              className="rounded-3xl shadow-floating"
              data-testid="trust-image"
            />
            <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-6 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-teal-600" />
                </div>
                <span className="font-bold text-slate-900">Trusted by Professionals</span>
              </div>
              <p className="text-sm text-slate-600">Healthcare providers trust PillLock for secure medication management.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const plans = [
    {
      name: "PillLock Device",
      price: "$79.99",
      period: "one-time",
      description: "The complete biometric medication dispenser",
      features: [
        "Biometric fingerprint sensor",
        "7-day compartment organization",
        "Tamper detection sensors",
        "Basic companion app access",
        "1-year warranty"
      ],
      highlighted: false,
      link: "/order",
      buttonText: "Buy Now"
    },
    {
      name: "Premium Subscription",
      price: "$4.99",
      period: "/month",
      description: "Enhanced monitoring and analytics",
      features: [
        "Advanced adherence analytics",
        "Multi-user caregiver dashboard",
        "Extended data storage (2 years)",
        "Priority support",
        "SMS & email alerts"
      ],
      highlighted: true,
      link: "/premium",
      buttonText: "Subscribe Now"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For healthcare facilities",
      features: [
        "Volume discounts",
        "Integration support",
        "Dedicated account manager",
        "Custom branding options",
        "Staff training included"
      ],
      highlighted: false,
      link: "/contact-sales",
      buttonText: "Contact Sales"
    }
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 px-6 md:px-12 bg-slate-50 noise-overlay" data-testid="pricing-section">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-teal-600 font-semibold text-sm uppercase tracking-wide">
            Pricing
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4">
            Invest in <span className="gradient-text">Peace of Mind</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            Simple, transparent pricing. No hidden fees. 60% gross margin means quality you can afford.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className={`relative ${plan.highlighted ? "md:-mt-4 md:mb-4" : ""}`}
            >
              <Card className={`h-full ${plan.highlighted ? "pricing-highlight border-2 border-teal-500 shadow-floating" : "border border-slate-200 shadow-soft"}`}>
                <CardContent className="p-8">
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                    <span className="text-slate-500">{plan.period}</span>
                  </div>
                  <p className="text-slate-600 mb-6">{plan.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-teal-600" />
                        </div>
                        <span className="text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full rounded-full py-6 font-semibold ${
                      plan.highlighted 
                        ? "bg-teal-600 hover:bg-teal-700 text-white btn-primary" 
                        : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                    }`}
                    data-testid={`pricing-btn-${index}`}
                    onClick={() => plan.link && (window.location.href = plan.link)}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Impact Section
const ImpactSection = () => {
  const impacts = [
    { number: "125K+", label: "Hospitalizations prevented annually" },
    { number: "20%", label: "Reduction in medication errors" },
    { number: "$528B", label: "Healthcare costs addressed" },
    { number: "∞", label: "Peace of mind for families" }
  ];

  return (
    <section id="impact" className="py-24 md:py-32 px-6 md:px-12" data-testid="impact-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="text-teal-600 font-semibold text-sm uppercase tracking-wide">
            Social Impact
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-4">
            Making Healthcare <span className="gradient-text">Safer</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
            If even 20% of high-risk patients used secure biometric dispensing, thousands of medication-related emergencies could be prevented.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="text-5xl font-bold gradient-text mb-2">{impact.number}</div>
              <p className="text-slate-600">{impact.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden" data-testid="cta-section">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1758686253692-2d6921de12dd?w=1600&q=80"
          alt="Happy senior couple"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/80" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2 
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Ready to Transform Medication Management?
          </motion.h2>
          <motion.p 
            variants={fadeInUp}
            className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto"
          >
            Join thousands of families who trust PillLock for secure, accountable medication dispensing. Pre-order today and be among the first to experience the future of healthcare safety.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
            <Button 
              size="lg"
              className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-10 py-6 text-lg font-semibold btn-primary shadow-lg shadow-teal-500/30"
              data-testid="cta-preorder-btn"
              onClick={() => window.location.href = '/order'}
            >
              Pre-Order Now
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="rounded-full px-10 py-6 text-lg font-medium border-white/30 text-white hover:bg-white/10"
              data-testid="cta-contact-btn"
              onClick={() => window.location.href = '/contact-sales'}
            >
              Contact Sales
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-16 px-6 md:px-12" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">PillLock</span>
            </div>
            <p className="text-slate-400 max-w-md mb-6">
              The biometric, tamper-resistant medication dispenser that ensures the right person accesses the right medication at the right time.
            </p>
            <p className="text-slate-500 text-sm">
              Medication errors should be preventable. PillLock makes that possible.
            </p>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-slate-400 hover:text-teal-400 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="text-slate-400 hover:text-teal-400 transition-colors">How It Works</a></li>
              <li><a href="#pricing" className="text-slate-400 hover:text-teal-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#impact" className="text-slate-400 hover:text-teal-400 transition-colors">Impact</a></li>
              <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 PillLock. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-400 text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-slate-400 text-sm">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-slate-400 text-sm">FDA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Premium Subscription Page Component
const PremiumPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubscribe = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API}/payments/checkout`, {
        product_id: "premium_monthly",
        origin_url: window.location.origin,
        metadata: {
          source: "web_premium_page"
        }
      });
      
      // Redirect to Stripe Checkout
      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError("Failed to initiate subscription. Please try again.");
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: Activity,
      title: "Advanced Adherence Analytics",
      description: "Detailed reports on medication patterns, streaks, missed doses, and trends over time. Understand your health journey better."
    },
    {
      icon: Users,
      title: "Multi-User Caregiver Dashboard",
      description: "Connect multiple family members and caregivers to monitor a single device. Everyone stays informed in real-time."
    },
    {
      icon: Clock,
      title: "Extended Data Storage",
      description: "Access up to 2 years of medication history. Perfect for doctor visits, insurance claims, and long-term health tracking."
    },
    {
      icon: Bell,
      title: "SMS & Email Alerts",
      description: "Receive instant notifications via text message and email when doses are missed or suspicious activity is detected."
    },
    {
      icon: Shield,
      title: "Priority Support",
      description: "Get faster response times and dedicated support channels for any questions or technical issues."
    },
    {
      icon: Zap,
      title: "Smart Insights",
      description: "AI-powered recommendations to optimize medication schedules based on your adherence patterns."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur shadow-soft border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">PillLock</span>
            </a>
            <a href="/" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">
              ← Back to Home
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 md:px-12 bg-gradient-to-b from-teal-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Zap className="w-4 h-4" />
              Premium Subscription
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4"
            >
              Unlock the Full Power of PillLock
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto"
            >
              Enhanced monitoring, advanced analytics, and premium support to keep you and your loved ones safe and informed.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-8">
              <span className="text-5xl font-bold text-slate-900">$4.99</span>
              <span className="text-slate-500 text-xl">/month</span>
            </motion.div>

            <motion.div variants={fadeInUp}>
              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-4 inline-flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  {error}
                </div>
              )}
              <Button 
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-10 py-6 text-lg font-semibold btn-primary shadow-lg"
                onClick={handleSubscribe}
                disabled={isLoading}
                data-testid="subscribe-btn"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Subscribe Now
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
              <p className="text-sm text-slate-500 mt-3">Cancel anytime. Secure payment via Stripe.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-slate-900 text-center mb-12">
              Everything Included in Premium
            </motion.h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-soft hover:shadow-floating transition-shadow"
                >
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 px-6 md:px-12 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl font-bold text-slate-900 text-center mb-12">
              Free vs Premium
            </motion.h2>
            
            <motion.div variants={fadeInUp} className="bg-white rounded-2xl overflow-hidden shadow-soft">
              <div className="grid grid-cols-3 bg-slate-100 p-4 font-semibold text-slate-700">
                <div>Feature</div>
                <div className="text-center">Free</div>
                <div className="text-center text-teal-600">Premium</div>
              </div>
              {[
                { feature: "Basic App Access", free: true, premium: true },
                { feature: "Dose Reminders", free: true, premium: true },
                { feature: "7-Day History", free: true, premium: true },
                { feature: "Advanced Analytics", free: false, premium: true },
                { feature: "Multi-User Dashboard", free: false, premium: true },
                { feature: "2-Year Data Storage", free: false, premium: true },
                { feature: "SMS & Email Alerts", free: false, premium: true },
                { feature: "Priority Support", free: false, premium: true },
                { feature: "Smart Insights", free: false, premium: true }
              ].map((item, index) => (
                <div key={index} className="grid grid-cols-3 p-4 border-t border-slate-100">
                  <div className="text-slate-700">{item.feature}</div>
                  <div className="text-center">
                    {item.free ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-slate-300 mx-auto" />
                    )}
                  </div>
                  <div className="text-center">
                    <Check className="w-5 h-5 text-teal-600 mx-auto" />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12 bg-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Go Premium?
          </h2>
          <p className="text-teal-100 text-lg mb-8">
            Join thousands of families who trust PillLock Premium for complete peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-teal-700 hover:bg-teal-50 rounded-full px-10 py-6 text-lg font-semibold"
              onClick={handleSubscribe}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Subscribe for $4.99/month"}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 rounded-full px-10 py-6 text-lg font-medium"
              onClick={() => window.location.href = '/'}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_pilllock/artifacts/50hujfoj_image_2026-02-21_114720136.png" 
              alt="PillLock Logo" 
              className="h-8 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-slate-500 text-sm">© 2026 PillLock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// Order Page Component
const OrderPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePreOrder = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await axios.post(`${API}/payments/checkout`, {
        product_id: "pilllock_device",
        origin_url: window.location.origin,
        metadata: {
          source: "web_order_page"
        }
      });
      
      // Redirect to Stripe Checkout
      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError("Failed to initiate payment. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur shadow-soft border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">PillLock</span>
            </a>
            <a href="/" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">
              ← Back to Home
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-6 md:px-12 min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product Image - Question Mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-slate-100 rounded-3xl aspect-square flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-slate-100" />
                <div className="relative z-10 text-center">
                  <div className="text-[180px] md:text-[220px] font-bold text-teal-600/30 select-none leading-none">?</div>
                </div>
                {/* Floating badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-6 right-6 glass-card rounded-xl px-4 py-2"
                >
                  <div className="flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-teal-600" />
                    <span className="text-sm font-medium text-slate-700">Biometric</span>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-6 left-6 glass-card rounded-xl px-4 py-2"
                >
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-teal-600" />
                    <span className="text-sm font-medium text-slate-700">Secure</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Pre-Order Badge */}
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Zap className="w-4 h-4" />
                Pre-Order Available
              </motion.div>
              
              <motion.h1 
                variants={fadeInUp}
                className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4"
              >
                PillLock Smart Dispenser
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-3xl text-teal-600 font-bold mb-6">
                $79.99
              </motion.p>
              
              <motion.p 
                variants={fadeInUp}
                className="text-lg text-slate-600 mb-6 leading-relaxed"
              >
                The world's first biometric, tamper-resistant medication dispenser. PillLock ensures the right person accesses the right medication at the right time—every time.
              </motion.p>

              <motion.p 
                variants={fadeInUp}
                className="text-slate-600 mb-8 leading-relaxed"
              >
                Featuring instant fingerprint authentication (under 0.5 seconds), tamper detection sensors, real-time caregiver alerts, and a companion mobile app for complete medication management. Perfect for seniors, chronic illness patients, and healthcare facilities.
              </motion.p>

              {/* Pre-Order Button */}
              <motion.div variants={fadeInUp} className="mb-8">
                {error && (
                  <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-4 flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    {error}
                  </div>
                )}
                <Button 
                  size="lg"
                  className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-10 py-6 text-lg font-semibold btn-primary shadow-lg w-full sm:w-auto"
                  onClick={handlePreOrder}
                  disabled={isLoading}
                  data-testid="preorder-btn"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Pre-Order Now
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
                <p className="text-sm text-slate-500 mt-3">
                  Secure payment powered by Stripe. Ships when available.
                </p>
              </motion.div>

              {/* Quick Stats */}
              <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">&lt;0.5s</div>
                  <div className="text-sm text-slate-500">Unlock Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">99%+</div>
                  <div className="text-sm text-slate-500">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">24/7</div>
                  <div className="text-sm text-slate-500">Monitoring</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-slate-900 text-white py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_pilllock/artifacts/50hujfoj_image_2026-02-21_114720136.png" 
              alt="PillLock Logo" 
              className="h-8 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-slate-500 text-sm">© 2026 PillLock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// Payment Success Page
const PaymentSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("loading");
  const [paymentDetails, setPaymentDetails] = useState(null);
  const sessionId = searchParams.get("session_id");

  useEffect(() => {
    const checkPaymentStatus = async () => {
      if (!sessionId) {
        setStatus("error");
        return;
      }

      let attempts = 0;
      const maxAttempts = 5;
      const pollInterval = 2000;

      const poll = async () => {
        try {
          const response = await axios.get(`${API}/payments/status/${sessionId}`);
          
          if (response.data.payment_status === "paid") {
            setStatus("success");
            setPaymentDetails(response.data);
            return;
          } else if (response.data.status === "expired") {
            setStatus("expired");
            return;
          }

          attempts++;
          if (attempts < maxAttempts) {
            setTimeout(poll, pollInterval);
          } else {
            setStatus("pending");
          }
        } catch (err) {
          console.error("Error checking payment:", err);
          setStatus("error");
        }
      };

      poll();
    };

    checkPaymentStatus();
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        {status === "loading" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Loader2 className="w-16 h-16 text-teal-600 mx-auto animate-spin mb-6" />
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Processing Payment...</h1>
            <p className="text-slate-600">Please wait while we confirm your payment.</p>
          </motion.div>
        )}

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Successful!</h1>
            <p className="text-slate-600 mb-6">
              Thank you for your purchase. {paymentDetails?.product_name && `You've ordered: ${paymentDetails.product_name}`}
            </p>
            {paymentDetails?.amount && (
              <p className="text-2xl font-bold text-teal-600 mb-6">
                ${paymentDetails.amount.toFixed(2)} {paymentDetails.currency?.toUpperCase()}
              </p>
            )}
            <Button
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4"
              onClick={() => window.location.href = "/"}
            >
              Back to Home
            </Button>
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Error</h1>
            <p className="text-slate-600 mb-6">
              We couldn't verify your payment. Please contact support if you were charged.
            </p>
            <Button
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4"
              onClick={() => window.location.href = "/"}
            >
              Back to Home
            </Button>
          </motion.div>
        )}

        {status === "expired" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10 text-orange-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Session Expired</h1>
            <p className="text-slate-600 mb-6">
              Your payment session has expired. Please try again.
            </p>
            <Button
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4"
              onClick={() => window.location.href = "/order"}
            >
              Try Again
            </Button>
          </motion.div>
        )}

        {status === "pending" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10 text-yellow-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Pending</h1>
            <p className="text-slate-600 mb-6">
              Your payment is still being processed. You'll receive a confirmation email shortly.
            </p>
            <Button
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4"
              onClick={() => window.location.href = "/"}
            >
              Back to Home
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// Payment Cancelled Page
// Contact Sales Page
const ContactSalesPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    facility_type: "",
    num_devices: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post(`${API}/contact`, formData);
      setSubmitStatus({ type: "success", message: response.data.message });
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        facility_type: "",
        num_devices: "",
        message: ""
      });
    } catch (err) {
      console.error("Contact form error:", err);
      setSubmitStatus({ 
        type: "error", 
        message: "Failed to submit. Please try again or email us directly." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur shadow-soft border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">PillLock</span>
            </a>
            <a href="/" className="text-slate-600 hover:text-teal-600 font-medium transition-colors">
              ← Back to Home
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Building2 className="w-4 h-4" />
                Enterprise Solutions
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                Contact Our Sales Team
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Looking to deploy PillLock across your healthcare facility? Fill out the form below and our enterprise team will get back to you within 24-48 hours.
              </p>
            </motion.div>

            {submitStatus?.type === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h2>
                <p className="text-slate-600 mb-6">{submitStatus.message}</p>
                <Button
                  className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4"
                  onClick={() => window.location.href = "/"}
                >
                  Back to Home
                </Button>
              </motion.div>
            ) : (
              <motion.form
                variants={fadeInUp}
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-2xl p-8 shadow-soft"
              >
                {submitStatus?.type === "error" && (
                  <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-6 flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    {submitStatus.message}
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="John Smith"
                      data-testid="contact-name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="john@company.com"
                      data-testid="contact-email"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="ABC Healthcare"
                      data-testid="contact-company"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                      placeholder="+1 (555) 123-4567"
                      data-testid="contact-phone"
                    />
                  </div>

                  {/* Facility Type */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Facility Type
                    </label>
                    <select
                      name="facility_type"
                      value={formData.facility_type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white"
                      data-testid="contact-facility"
                    >
                      <option value="">Select facility type</option>
                      <option value="senior_living">Senior Living Facility</option>
                      <option value="nursing_home">Nursing Home</option>
                      <option value="hospital">Hospital</option>
                      <option value="rehab_center">Rehabilitation Center</option>
                      <option value="mental_health">Mental Health Facility</option>
                      <option value="home_healthcare">Home Healthcare Provider</option>
                      <option value="pharmacy">Pharmacy</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Number of Devices */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Estimated Number of Devices
                    </label>
                    <select
                      name="num_devices"
                      value={formData.num_devices}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white"
                      data-testid="contact-devices"
                    >
                      <option value="">Select range</option>
                      <option value="10-50">10-50 devices</option>
                      <option value="51-100">51-100 devices</option>
                      <option value="101-250">101-250 devices</option>
                      <option value="251-500">251-500 devices</option>
                      <option value="500+">500+ devices</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="mt-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Your Message / Questions *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                    placeholder="Tell us about your needs, questions about volume pricing, integration requirements, or anything else..."
                    data-testid="contact-message"
                  />
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-full py-6 text-lg font-semibold btn-primary"
                    disabled={isSubmitting}
                    data-testid="contact-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </div>

                <p className="text-sm text-slate-500 text-center mt-4">
                  We typically respond within 24-48 business hours.
                </p>
              </motion.form>
            )}

            {/* Contact Info */}
            <motion.div variants={fadeInUp} className="mt-12 text-center">
              <p className="text-slate-600">
                Prefer to reach out directly? Email us at{" "}
                <a href="mailto:eshwarsg2000@gmail.com" className="text-teal-600 font-semibold hover:underline">
                  eshwarsg2000@gmail.com
                </a>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_pilllock/artifacts/50hujfoj_image_2026-02-21_114720136.png" 
              alt="PillLock Logo" 
              className="h-8 w-auto brightness-0 invert"
            />
          </div>
          <p className="text-slate-500 text-sm">© 2026 PillLock. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const PaymentCancelledPage = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <X className="w-10 h-10 text-slate-600" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Cancelled</h1>
        <p className="text-slate-600 mb-6">
          Your payment was cancelled. No charges were made to your account.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-4"
            onClick={() => window.location.href = "/order"}
          >
            Try Again
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-8 py-4"
            onClick={() => window.location.href = "/"}
          >
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

// Main Landing Page
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TargetMarketSection />
      <PricingSection />
      <ImpactSection />
      <CTASection />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/premium" element={<PremiumPage />} />
        <Route path="/contact-sales" element={<ContactSalesPage />} />
        <Route path="/payment-success" element={<PaymentSuccessPage />} />
        <Route path="/payment-cancelled" element={<PaymentCancelledPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
