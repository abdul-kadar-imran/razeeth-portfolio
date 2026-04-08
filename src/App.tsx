import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Download,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Award,
  Users,
  Briefcase,
  Globe,
  ChevronRight,
  GraduationCap,
  Cpu,
  Layers,
  Smartphone,
  Menu,
  X,
  Code2,
  Coffee,
  Rocket,
  Shield,
  Building2,
  Package,
  Activity,
  AppWindow
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Abthul_Razeeth_A.pdf';
    link.download = 'Abthul_Razeeth_A.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const navLinks = [
    { name: "Experience", href: "#experience" },
    { name: "Expertise", href: "#expertise" },
    { name: "Impact", href: "#impact" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen grid-lines relative selection:bg-accent/30 overflow-x-hidden">
      <div className="noise-overlay" />
      <div className="ambient-light-top" />
      <div className="ambient-light-bottom" />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        <div className={`max-w-7xl mx-auto flex justify-between items-center glass px-6 md:px-8 py-3 rounded-full transition-all ${scrolled ? "bg-background/90" : "bg-background/40"}`}>
          <a href="#" className="text-xl font-bold tracking-tighter text-accent">ABTHUL RAZEETH A</a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10 text-sm font-medium text-white/70">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-accent transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleDownloadResume}
              className="hidden sm:block text-sm font-semibold text-accent border border-accent/30 px-5 py-1.5 rounded-full btn-glow"
            >
              Executive Profile
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-white p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-4 right-4 md:hidden glass rounded-3xl p-6 z-50"
            >
              <div className="flex flex-col gap-6 text-center">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium hover:text-accent transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <button
                  onClick={() => {
                    handleDownloadResume();
                    setIsMenuOpen(false);
                  }}
                  className="text-accent border border-accent/30 px-5 py-3 rounded-2xl hover:bg-accent/10 transition-all"
                >
                  Download Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeIn} className="space-y-2">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none">
                ABTHUL <br />
                <span className="text-accent">RAZEETH A</span>
              </h1>
              <p className="text-xl md:text-2xl font-medium text-white/90">
                Principal Software Engineer
              </p>
              <p className="text-base md:text-lg text-white/50 font-medium tracking-widest uppercase">
                Mobile Architecture • Android Framework • IoT Leadership
              </p>
            </motion.div>

            <motion.div variants={fadeIn} className="grid grid-cols-2 gap-4">
              {[
                { label: "Experience", value: "18+ Years", icon: Briefcase },
                { label: "Team Led", value: "45+ Engineers", icon: Users },
                { label: "Major Companies", value: "4+", icon: Globe },
                { label: "Product Delivery", value: "Global", icon: Award },
              ].map((stat, i) => (
                <div key={i} className="stat-card p-6 rounded-2xl space-y-2">
                  <stat.icon className="w-5 h-5 text-accent" />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row flex-wrap gap-4 w-full max-w-md lg:max-w-none mx-auto lg:mx-0">
              <button
                onClick={handleDownloadResume}
                className="glass px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 glow-blue btn-glow w-full sm:w-auto"
              >
                <Download className="w-5 h-5" /> Download Resume
              </button>
              <div className="flex gap-4 w-full sm:w-auto">
                <a href="https://www.linkedin.com/in/abthulrazeeth/" target="_blank" rel="noopener noreferrer" className="glass p-4 rounded-xl btn-glow flex items-center justify-center shrink-0">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#contact" className="glass px-8 py-4 rounded-xl font-bold btn-glow flex-1 sm:flex-none flex items-center justify-center">
                  Contact
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden photo-frame relative z-10 bg-surface">
              <img
                src="public/image.png"
                alt="Abthul Razeeth A"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            {/* Current Role Card - Responsive positioning */}
            <div className="relative lg:absolute lg:bottom-8 lg:left-8 lg:right-8 mt-6 lg:mt-0 p-6 glass rounded-2xl z-20 border border-white/5 lg:border-none">
              <p className="text-sm font-medium text-white/60 uppercase tracking-widest mb-1">Current Role</p>
              <p className="text-xl font-bold">Principal Software Engineer at Logitech</p>
            </div>
            {/* Background decorative elements */}
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-accent/12 rounded-full blur-[80px] -z-10" />
            <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-accent/8 rounded-full blur-[80px] -z-10" />
            <div className="absolute top-1/2 right-0 w-40 h-96 bg-accent/6 rounded-full blur-[60px] -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Credibility Strip */}
      <section className="py-12 border-y border-white/5 section-divider">
        <div className="max-w-7xl mx-auto px-10 md:px-16">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12">
            {[
              { name: "LOGITECH", src: "/logitech.png" },
              { name: "SAMSUNG", src: "/samsung.png" },
              { name: "WIPRO", src: "/wipro.png" },
              { name: "SMARTRON", src: "/smartron.png" },
            ].map((company) => (
              <img key={company.name} src={company.src} alt={company.name} className="h-10 md:h-14 w-auto object-contain" />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional Journey</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>

          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-[120px] bottom-0 w-px -translate-x-1/2 hidden md:block" style={{ background: 'linear-gradient(to bottom, rgba(59,130,246,0.4), rgba(59,130,246,0.05)' }} />
          <div className="absolute left-10 top-[120px] bottom-0 w-px md:hidden" style={{ background: 'linear-gradient(to bottom, rgba(59,130,246,0.4), rgba(59,130,246,0.05)' }} />

          <div className="relative space-y-12 md:space-y-0">
            {[
              {
                company: "Logitech",
                role: "Principal Software Engineer",
                period: "2019 – Present",
                bullets: [
                  "Jaybird application commercialization",
                  "OTA and protocol testing framework",
                  "Qualcomm GAIA earbud product testing",
                  "CREW communication software",
                  "Core design and implementation"
                ]
              },
              {
                company: "Smartron",
                role: "Senior Staff Software Engineer II",
                period: "2016 – 2018",
                bullets: [
                  "Android framework roadmap",
                  "Mobility applications",
                  "IoT companion applications",
                  "Team leadership",
                  "Product commercialization"
                ]
              },
              {
                company: "Samsung Research",
                role: "Principal Engineer",
                period: "2010 – 2016",
                bullets: [
                  "Android framework solutions",
                  "DRM commercialization",
                  "Flagship Galaxy device support",
                  "Content recommendation framework",
                  "YouTube live integration",
                  "20+ team leadership"
                ]
              },
              {
                company: "Wipro",
                role: "Technical Lead / Project Engineer",
                period: "2004 – 2010",
                bullets: [
                  "IPTV Android multi-window support",
                  "WebKit enhancements",
                  "Telecom applications",
                  "Symbian development",
                  "BREW platform widgets"
                ]
              }
            ].map((exp, i) => (
              <div key={i} className={`flex flex-col md:flex-row items-start w-full mb-8 md:mb-24 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                {/* Spacer for desktop */}
                <div className="hidden md:block md:w-[calc(50%-12px)]" />

                {/* Timeline Node - flex child at center */}
                <div className="hidden md:flex w-6 shrink-0 justify-center pt-10 z-10">
                  <div className="w-5 h-5 rounded-full bg-accent timeline-node" />
                </div>
                {/* Mobile Timeline Node */}
                <div className="absolute top-8 left-10 w-4 h-4 rounded-full bg-accent timeline-node -translate-x-1/2 z-10 md:hidden" />

                {/* Card Container */}
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={`w-full md:w-[calc(50%-12px)] pl-16 md:pl-0 ${i % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}
                >
                  <div className="timeline-card p-6 md:p-10 rounded-[2rem] relative overflow-hidden group backdrop-blur-xl">
                    <div className={`flex flex-col ${i % 2 === 0 ? "md:items-end md:text-right" : "items-start text-left"}`}>
                      <span className="text-accent font-bold text-sm uppercase tracking-[0.2em] mb-3 block">{exp.period}</span>
                      <h3 className="text-2xl md:text-3xl font-black mb-1 tracking-tight leading-tight">{exp.company}</h3>
                      <p className="text-white/80 font-semibold text-lg mb-6 leading-snug">{exp.role}</p>
                    </div>
                    <ul className={`space-y-4 text-sm md:text-base text-white/50 ${i % 2 === 0 ? "md:text-right" : "text-left"}`}>
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} className={`flex items-start gap-3 ${i % 2 === 0 ? "md:justify-start md:flex-row-reverse" : "justify-start flex-row"}`}>
                          <div className="mt-2 shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          </div>
                          <span className="leading-relaxed break-words">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 px-6 bg-surface/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8 text-center md:text-left">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Core Expertise</h2>
              <p className="text-white/50 text-lg">
                Deep technical proficiency across the mobile ecosystem, from low-level framework architecture to high-level product commercialization.
              </p>
            </div>
            <div className="flex gap-4 justify-center md:justify-end">
              <div className="glass p-4 rounded-2xl">
                <Smartphone className="w-8 h-8 text-accent" />
              </div>
              <div className="glass p-4 rounded-2xl">
                <Cpu className="w-8 h-8 text-accent" />
              </div>
              <div className="glass p-4 rounded-2xl">
                <Layers className="w-8 h-8 text-accent" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { name: "Android", icon: Smartphone },
              { name: "Kotlin", icon: Code2 },
              { name: "Java", icon: Coffee },
              { name: "Jetpack", icon: Rocket },
              { name: "Android Framework", icon: Layers },
              { name: "DRM", icon: Shield },
              { name: "Architecture Design", icon: Building2 },
              { name: "Team Leadership", icon: Users },
              { name: "Package Manager", icon: Package },
              { name: "Activity Manager", icon: Activity },
              { name: "Window Manager", icon: AppWindow },
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="expertise-chip p-5 rounded-2xl flex flex-col items-center gap-3 md:flex-row md:items-center md:gap-4 group cursor-default backdrop-blur-xl"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/40 transition-all">
                  <skill.icon className="w-5 h-5 text-accent" />
                </div>
                <span className="font-bold tracking-tight text-sm leading-snug text-center md:text-left">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section id="impact" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { label: "Years Experience", value: "18+", desc: "Engineering Excellence", icon: Briefcase },
              { label: "Engineers Managed", value: "45+", desc: "Leadership & Mentorship", icon: Users },
              { label: "Product Launches", value: "Global", desc: "Market Impact", icon: Globe },
              { label: "Product Ecosystems", value: "Enterprise", desc: "Scalable Solutions", icon: Layers },
            ].map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[2rem] relative overflow-hidden group glow-blue-hover transition-all duration-500 impact-card"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <metric.icon className="w-16 h-16 text-accent" />
                </div>
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-1 bg-accent rounded-full" />
                  <p className="text-5xl font-black tracking-tighter text-white">{metric.value}</p>
                  <div>
                    <p className="text-xl font-bold text-accent">{metric.label}</p>
                    <p className="text-sm text-white/40 uppercase tracking-widest font-medium">{metric.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-32 px-6 bg-surface/30">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-6 mb-12">
            <div className="glass p-4 rounded-2xl">
              <GraduationCap className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-4xl font-bold">Academic Foundation</h2>
          </div>

          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl border-l-4 border-l-accent">
              <h3 className="text-2xl font-bold mb-2">Master’s Degree in Computer Science Engineering</h3>
              <p className="text-white/60 text-lg">Syed Ammal Engineering College</p>
              <p className="text-accent font-medium">Madurai Kamaraj University</p>
            </div>
            <div className="glass p-8 rounded-3xl border-l-4 border-l-white/10">
              <h3 className="text-2xl font-bold mb-2">Bachelor’s Degree in Computer Science Engineering</h3>
              <p className="text-white/60 text-lg">Engineering Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass p-8 md:p-20 rounded-[2.5rem] md:rounded-[3rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10" />

            <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="space-y-6 md:space-y-8">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                  Let's Build the <br />
                  <span className="text-accent">Next Frontier.</span>
                </h2>
                <p className="text-white/50 text-lg md:text-xl max-w-md">
                  Available for strategic leadership roles, architectural consulting, and high-impact engineering projects.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="mailto:shengai.abthul@gmail.com?subject=Executive%20Inquiry%20-%20Abthul%20Razeeth%20N&body=Hi%20Abthul,%20I%20would%20like%20to%20connect%20regarding..."
                    className="glass p-6 md:p-8 rounded-3xl contact-card group border border-white/5 hover:border-accent/30 flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all bg-accent/5 border border-accent/20 shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                      <Mail className="w-8 h-8 text-accent" />
                    </div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Email Me</p>
                    <p className="text-sm md:text-base font-bold break-all text-white/90">shengai.abthul@gmail.com </p>
                  </a>

                  <a
                    href="tel:+919900214515"
                    className="glass p-6 md:p-8 rounded-3xl contact-card group border border-white/5 hover:border-accent/30 flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all bg-accent/5 border border-accent/20 shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                      <Phone className="w-8 h-8 text-accent" />
                    </div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Call Me</p>
                    <p className="text-sm md:text-base font-bold text-white/90">+91 9900 214 515</p>
                  </a>
                </div>
              </div>

              <div className="space-y-6">
                <div className="glass p-8 md:p-10 rounded-[2.5rem] space-y-8">
                  <p className="text-xl font-bold text-center">Professional Networks</p>
                  <div className="flex flex-col gap-4">
                    <a
                      href="https://www.linkedin.com/in/abthulrazeeth/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass p-6 md:p-8 rounded-3xl contact-card group border border-white/5 hover:border-accent/30 flex flex-col items-center text-center"
                    >
                      <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all bg-accent/5 border border-accent/20 shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                        <Linkedin className="w-8 h-8 text-accent" />
                      </div>
                      <p className="text-xs text-white/40 uppercase tracking-widest mb-2">LinkedIn</p>
                      <p className="text-lg font-bold text-white/90">Abthul Razeeth A</p>
                      <div className="mt-4 flex items-center gap-2 text-accent/60 text-sm font-medium group-hover:text-accent transition-colors">
                        <span>View Profile</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </a>
                  </div>
                </div>
                <p className="text-center text-white/20 text-xs md:text-sm">
                  © 2026 ABTHUL RAZEETH A. All rights reserved. <br />
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
