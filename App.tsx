
import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Sparkles,
  ArrowUpRight,
  Code2,
  Terminal,
  Database,
  Cloud,
  Layers3,
  X,
  Send,
  Zap,
  Cpu,
  Globe,
  Monitor,
  FileText,
  MousePointer2,
  Activity,
  Phone,
  Brain,
  User,
  Briefcase,
  Rocket,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA } from './constants';
import { getAIResponse } from './services/geminiService';

const springConfig = { stiffness: 80, damping: 20, restDelta: 0.001 };

// --- Animation Variants ---

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: [0.2, 0, 0, 1] } 
  }
};

const letterReveal = {
  hidden: { y: "110%", opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.2 + (i * 0.02),
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1]
    }
  })
};

// Periodic vibration effect to draw attention
const vibrateEffect = {
  animate: {
    x: [0, -1, 1, -1, 1, 0],
    transition: {
      duration: 0.5,
      repeat: Infinity,
      repeatDelay: 8, // Shakes briefly every 8 seconds
      ease: "easeInOut"
    }
  }
};

// --- Components ---

const FloatingIcons = memo(() => {
  const icons = useMemo(() => [Code2, Database, Cloud, Terminal], []);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-50">
      {icons.map((Icon, i) => (
        <div
          key={i}
          className="absolute text-white/4"
          style={{ 
            top: `${20 + i * 15}%`, 
            left: `${10 + (i * 25) % 80}%`,
            zIndex: 0,
            opacity: 0.4
          }}
        >
          <Icon size={100} strokeWidth={0.3} />
        </div>
      ))}
    </div>
  );
});

interface MagneticWrapperProps {
  children: React.ReactNode;
  strength?: number;
}

const MagneticWrapper: React.FC<MagneticWrapperProps> = ({ children, strength = 0.15 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * strength;
    const y = (clientY - (top + height / 2)) * strength;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {children}
    </motion.div>
  );
};

const HeaderIsland = memo(({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 100], [0, 24]);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    let ticking = false;
    let lastKnownScrollPosition = 0;
    
    const handleScroll = () => {
      lastKnownScrollPosition = window.scrollY;
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['about', 'projects', 'skills', 'experience'];
          const current = sections.find(section => {
            const el = document.getElementById(section);
            if (el) {
              const rect = el.getBoundingClientRect();
              return rect.top <= 150 && rect.bottom >= 150;
            }
            return false;
          });
          setActiveSection(current || '');
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      style={{ y }}
      className="fixed top-0 left-0 w-full z-[100] flex justify-center px-4 md:px-12 pointer-events-none"
    >
      <div className="max-w-[1440px] w-full flex justify-between md:justify-start items-center pointer-events-auto mt-5 md:mt-10 gap-3 md:gap-8">
        {/* LOGO - Modern Minimal Design */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="group flex-shrink-0"
        >
          <motion.a 
            href="#" 
            className="block relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated gradient border */}
            <motion.div 
              className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl opacity-75 blur-sm group-hover:opacity-100 transition-opacity duration-300"
              animate={{
                background: [
                  'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)',
                  'linear-gradient(180deg, #a855f7, #ec4899, #6366f1)',
                  'linear-gradient(270deg, #ec4899, #6366f1, #a855f7)',
                  'linear-gradient(360deg, #6366f1, #a855f7, #ec4899)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Main logo container */}
            <div className="relative px-3 py-1.5 md:px-4 md:py-2 bg-black/80 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden">
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
              
              {/* Logo content - Horizontal layout */}
              <div className="relative flex items-center gap-2">
                {/* Animated icon */}
                <motion.div 
                  className="relative"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <div className="w-6 h-6 md:w-7 md:h-7 relative">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-lg border-2 border-indigo-500 opacity-50"></div>
                    {/* Inner diamond */}
                    <div className="absolute inset-1 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-md transform rotate-45"></div>
                    {/* Center dot */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full shadow-lg shadow-white/50"></div>
                    </div>
                  </div>
                </motion.div>
                
                {/* Text - Single line */}
                <div className="flex items-baseline gap-1">
                  <span className="text-lg md:text-xl font-black bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">KK</span>
                  <span className="text-[9px] md:text-[10px] font-bold text-slate-500 uppercase tracking-wider">DEV</span>
                </div>
              </div>
            </div>
          </motion.a>
        </motion.div>

        {/* MENU - Modern Sleek Design */}
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-0.5 md:gap-1.5 bg-white/5 border border-white/10 backdrop-blur-3xl rounded-2xl p-1 md:p-1.5 shadow-2xl overflow-x-auto flex-shrink scrollbar-hide"
        >
          {[
            { name: 'About', href: '#about', id: 'about', Icon: User },
            { name: 'Work', href: '#projects', id: 'projects', Icon: Briefcase },
            { name: 'Skills', href: '#skills', id: 'skills', Icon: Zap },
            { name: 'Story', href: '#experience', id: 'experience', Icon: Rocket }
          ].map((item) => (
            <a 
              key={item.name}
              href={item.href} 
                className={`relative group text-[9px] md:text-xs font-bold uppercase tracking-wide py-2 md:py-2.5 px-2 md:px-5 rounded-xl transition-all duration-300 whitespace-nowrap ${
                activeSection === item.id ? 'text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeSection === item.id && (
                <motion.div 
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-xl -z-10 shadow-lg shadow-purple-500/50"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              
              {/* Hover background for non-active items */}
              {activeSection !== item.id && (
                <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
              )}
              
              {/* Content */}
              <span className="relative flex items-center gap-1.5 md:gap-2">
                <item.Icon size={14} className="hidden md:inline" strokeWidth={2.5} />
                {item.name}
              </span>
            </a>
          ))}
          
          {/* Theme Toggle Button */}
          <motion.button
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative group text-[10px] md:text-xs font-bold uppercase tracking-wide py-2 md:py-2.5 px-2 md:px-3 rounded-xl transition-all duration-300 text-slate-400 hover:text-white flex-shrink-0"
          >
            <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
            <span className="relative flex items-center gap-1.5">
              {theme === 'dark' ? (
                <Sun size={14} strokeWidth={2.5} className="text-yellow-400" />
              ) : (
                <Moon size={14} strokeWidth={2.5} className="text-indigo-400" />
              )}
            </span>
          </motion.button>
        </motion.nav>
      </div>
    </motion.header>
  );
});

const AIChatIsland = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Neural gateway active. I'm Kunal's official AI assistant. How can I help?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;
    const msg = input;
    setInput('');
    setMessages(p => [...p, { role: 'user', text: msg }]);
    setIsLoading(true);
    try {
      const res = await getAIResponse(msg);
      setMessages(p => [...p, { role: 'bot', text: res }]);
    } catch (error) {
      setMessages(p => [...p, { role: 'bot', text: "Sorry, I'm having trouble connecting. Please try again." }]);
    }
    setIsLoading(false);
  }, [input, isLoading]);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  return (
    <motion.div 
      drag
      dragMomentum={false}
      dragElastic={0.1}
      dragConstraints={{
        top: -window.innerHeight + 200,
        left: -window.innerWidth + 200,
        right: window.innerWidth - 200,
        bottom: window.innerHeight - 200,
      }}
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[200] flex flex-col items-end cursor-move"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-72 sm:w-[380px] bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden mb-5 shadow-2xl flex flex-col backdrop-blur-3xl pointer-events-auto"
          >
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02] cursor-move">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300">Core_Engine_v5</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white cursor-pointer"><X size={18} /></button>
            </div>
            <div ref={chatRef} className="h-72 overflow-y-auto p-5 space-y-4 scroll-smooth cursor-auto">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-[12px] leading-relaxed ${
                    m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-300 border border-white/5'
                  }`}>{m.text}</div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] p-3 rounded-2xl text-[12px] bg-white/5 text-slate-300 border border-white/5 flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                    <span>Thinking...</span>
                  </div>
                </div>
              )}
            </div>
            <div className="p-3 bg-black/40 flex gap-2 border-t border-white/5 cursor-auto">
              <input 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                onKeyDown={e => e.key === 'Enter' && !isLoading && handleSend()}
                placeholder="Ask Kunal's AI anything..." 
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-indigo-500 transition-all text-white disabled:opacity-50 cursor-text"
                disabled={isLoading}
              />
              <button 
                onClick={handleSend} 
                disabled={isLoading}
                className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-slate-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)} 
        className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white rounded-2xl md:rounded-3xl shadow-2xl shadow-indigo-500/40 border-2 border-white/20 flex items-center justify-center relative hover:shadow-indigo-400/60 hover:border-white/40 transition-all duration-300 overflow-hidden group cursor-grab active:cursor-grabbing will-change-transform"
      >
        {/* Shine effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        
        {/* Icon */}
        <Brain size={28} className="md:w-9 md:h-9 relative z-10 drop-shadow-lg" />
        
        {/* Status indicator dot */}
        <div className="absolute top-2 right-2 w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
      </motion.button>
    </motion.div>
  );
});

const SectionHeader = memo(({ subtitle, title }: { subtitle: string, title: string }) => (
  <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px", amount: 0.3 }}
    variants={staggerContainer}
    className="mb-16"
  >
    <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
      <div className="h-px w-8 bg-indigo-500"></div>
      <span className="text-indigo-500 font-black text-[10px] uppercase tracking-[0.4em]">{subtitle}</span>
    </motion.div>
    <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black tracking-tighter leading-none hero-text">{title}</motion.h2>
  </motion.div>
));

export default function App() {
  const { scrollYProgress } = useScroll();
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.2], [1, 0.96]), springConfig);
  const name = PORTFOLIO_DATA.name.toUpperCase();
  const nameParts = name.split("");
  
  // Theme State Management
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });

  // Apply theme on mount and when theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
    } else {
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <div className={`relative min-h-screen z-10 transition-colors duration-300 ${theme === 'dark' ? 'bg-[#020202]' : 'bg-[#f8fafc]'}`}>
      <HeaderIsland theme={theme} toggleTheme={toggleTheme} />
      <AIChatIsland />
      <FloatingIcons />

      {/* HERO SECTION - 65vh on mobile, full on desktop */}
      <motion.section 
        style={{ scale }}
        className="h-[65vh] md:h-screen flex flex-col justify-center items-center md:items-start text-center md:text-left px-2 md:pl-16 lg:pl-24 md:pr-0 pt-8 md:pt-32 pb-1 md:pb-0 relative overflow-hidden"
      >
        {/* Profile Image - Centered on mobile, RIGHT side on desktop */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-0 left-0 md:left-auto md:right-0 w-full md:w-[60%] h-full pointer-events-none overflow-hidden"
        >
          {/* Ultra HD Clear Image - Optimized */}
          <img 
            src="/kunal portfolio.jpg.png" 
            alt=""
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-[center_15%] scale-[1.4] opacity-100 will-change-transform"
            style={{ 
              imageRendering: '-webkit-optimize-contrast',
              backfaceVisibility: 'hidden',
              transform: 'translate3d(0, 0, 0)',
              filter: 'contrast(1.05) brightness(1.05) saturate(1.1)'
            }}
          />
          
          {/* Dark fade shadow - Center and left */}
          <div 
            className="hidden md:block absolute inset-0 pointer-events-none hero-fade-left"
          ></div>
          
          {/* Center vignette for more depth */}
          <div 
            className="hidden md:block absolute inset-0 pointer-events-none hero-fade-center"
          ></div>
          
          {/* Mobile overlay - lighter for better image visibility */}
          <div className="md:hidden absolute inset-0 pointer-events-none hero-mobile-overlay"></div>
        </motion.div>

        {/* Bottom fade shadow connecting to About section */}
        <div className="absolute bottom-0 left-0 right-0 h-56 z-[5] pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(2,2,2,0.2) 25%, rgba(2,2,2,0.5) 50%, rgba(2,2,2,0.8) 75%, #020202 100%)' }}></div>

        {/* Content Container - Positioned well below face on mobile */}
        <div className="w-full md:max-w-[50%] flex flex-col items-center md:items-start z-10 mt-40 md:mt-0 relative">
        {/* Fade shadow around text content */}
        <div className="absolute inset-0 -inset-x-8 -inset-y-12 hero-content-fade pointer-events-none"></div>
        {/* Modern Technical Badge - Professional and visible */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-5 py-1 md:py-2 rounded-full border border-indigo-500/30 bg-black/40 backdrop-blur-xl text-[9px] md:text-[10px] font-bold uppercase tracking-[0.18em] md:tracking-[0.2em] text-slate-200 mb-1.5 md:mb-8 z-10 hover:border-indigo-500/50 transition-all shadow-lg"
        >
          <div className="flex items-center gap-1.5 md:gap-1.5">
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-white">AVAILABLE FOR WORK</span>
          </div>
        </motion.div>
        
        {/* Name - Subtle Animation */}
        <motion.h1
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-1.5 md:mb-6 z-10 leading-none tracking-tight relative will-change-transform hero-name"
        >
          <div className="relative">
            {'KUNAL KUMAR'.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: 60, opacity: 0 }}
                animate={{ 
                  y: 0, 
                  opacity: 1,
                  textShadow: [
                    '0 0 20px rgba(99, 102, 241, 0.4)',
                    '0 0 30px rgba(168, 85, 247, 0.6)',
                    '0 0 20px rgba(99, 102, 241, 0.4)'
                  ]
                }}
                transition={{
                  y: { duration: 0.6, delay: 0.1 + i * 0.03, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.6, delay: 0.1 + i * 0.03, ease: [0.16, 1, 0.3, 1] },
                  textShadow: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
                }}
                className="inline-block bg-gradient-to-b from-white via-indigo-100 to-white bg-clip-text text-transparent"
                style={{ 
                  display: char === ' ' ? 'inline' : 'inline-block'
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
            
            {/* Subtle light sweep effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
              animate={{
                x: ['-200%', '200%']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
                delay: 1
              }}
              style={{
                mixBlendMode: 'overlay'
              }}
            />
          </div>
        </motion.h1>

        {/* Role Title - Professional size */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-indigo-400 mb-2 md:mb-6 z-10"
        >
          Full-Stack MERN Developer
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-sm md:text-base lg:text-lg text-slate-300 max-w-xl leading-relaxed mb-2 md:mb-6 z-10 font-normal"
        >
          {PORTFOLIO_DATA.bio}
        </motion.p>

        {/* Additional Details - Only visible on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden md:flex flex-col gap-3 mb-8 z-10 max-w-xl"
        >
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
              <span className="font-semibold text-white">Location:</span>
              <span>{PORTFOLIO_DATA.location}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div>
              <span className="font-semibold text-white">Experience:</span>
              <span>2+ Years MERN Stack Development</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-pink-500 rounded-full"></div>
              <span className="font-semibold text-white">Specialization:</span>
              <span>React.js • Node.js • MongoDB • Next.js</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.4 }} 
          className="flex gap-4 md:gap-6 z-10"
        >
          {[
            { Icon: Github, href: PORTFOLIO_DATA.github, gradient: 'from-purple-500 to-pink-500', shadow: 'shadow-purple-500/30' },
            { Icon: Linkedin, href: PORTFOLIO_DATA.linkedin, gradient: 'from-blue-500 to-cyan-500', shadow: 'shadow-blue-500/30' },
            { Icon: Mail, href: `mailto:${PORTFOLIO_DATA.email}`, gradient: 'from-orange-500 to-red-500', shadow: 'shadow-orange-500/30' },
            { Icon: null, href: '/cv/Kunal_Kumar_Cv.pdf', gradient: 'from-green-500 to-emerald-500', shadow: 'shadow-green-500/30', isDownload: true, ariaLabel: 'Download Kunal Kumar CV', customText: 'CV' }
          ].map(({ Icon, href, gradient, shadow, isDownload, ariaLabel, customText }, i) => (
            <MagneticWrapper key={i} strength={0.4}>
              <motion.a 
                href={href} 
                target={isDownload ? undefined : "_blank"}
                rel={isDownload ? undefined : "noopener noreferrer"}
                download={isDownload ? "resume.pdf" : undefined}
                aria-label={ariaLabel || `Visit ${href}`}
                onClick={isDownload ? (e) => {
                  e.preventDefault();
                  const link = document.createElement('a');
                  link.href = '/cv/Kunal_Kumar_Cv.pdf';
                  link.download = 'Kunal_Kumar_Cv.pdf';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } : undefined}
                initial={{ scale: 0, opacity: 0, y: 20 }}
                animate={{ 
                  scale: 1, 
                  opacity: 1,
                  y: 0
                }}
                transition={{ 
                  delay: 0.5 + i * 0.1,
                  type: 'spring',
                  stiffness: 200,
                  damping: 15
                }}
                whileHover={{ scale: 1.15, y: -5, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="relative group block will-change-transform"
              >
                {/* Subtle pulsing glow */}
                <motion.div 
                  className={`absolute -inset-2 bg-gradient-to-br ${gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300`}
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5
                  }}
                />
                
                {/* Main icon container */}
                <motion.div 
                  className={`relative bg-gradient-to-br ${gradient} ${customText ? 'p-2.5 md:p-3.5' : 'p-3 md:p-4'} rounded-2xl border-2 border-white/20 backdrop-blur-xl overflow-hidden group-hover:border-white/50 transition-all duration-300 ${shadow} shadow-lg`}
                  animate={{
                    boxShadow: [
                      `0 10px 30px -10px rgba(99, 102, 241, 0.3)`,
                      `0 15px 40px -10px rgba(168, 85, 247, 0.4)`,
                      `0 10px 30px -10px rgba(99, 102, 241, 0.3)`
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4
                  }}
                >
                  {/* Shine effect on hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{
                      x: ['-200%', '200%']
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.8
                    }}
                  />
                  
                  {/* Icon or Text with subtle float */}
                  <motion.div
                    animate={{
                      y: [0, -3, 0]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3
                    }}
                  >
                    {customText ? (
                      <span className="text-white font-black text-sm md:text-base tracking-tight drop-shadow-lg">{customText}</span>
                    ) : (
                      <Icon size={20} className="md:w-6 md:h-6 text-white relative drop-shadow-lg" strokeWidth={2.5} />
                    )}
                  </motion.div>
                </motion.div>
              </motion.a>
            </MagneticWrapper>
          ))}
        </motion.div>
        </div>

        {/* Scroll Indicator - Bottom Center - Desktop only - New Design */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-20"
        >
          {/* Circular indicator with pulsing rings */}
          <motion.div className="relative">
            {/* Outer pulsing rings */}
            <motion.div
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 w-12 h-12 border-2 border-indigo-500 rounded-full"
            />
            <motion.div
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.7, 0, 0.7]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0 w-12 h-12 border-2 border-purple-500 rounded-full"
            />
            
            {/* Main circle with gradient */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-12 h-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/50 border border-white/20"
            >
              {/* Down chevron icon */}
              <motion.svg
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </motion.svg>
            </motion.div>
          </motion.div>
          
          {/* Vertical line with dot animation */}
          <motion.div className="relative w-[2px] h-16 bg-gradient-to-b from-indigo-500/50 to-transparent">
            <motion.div
              animate={{ 
                y: [0, 48, 0],
                opacity: [1, 0, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-lg shadow-indigo-500/50"
            />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ABOUT SECTION - Fade in on scroll */}
      <motion.section 
        id="about" 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="min-h-screen flex items-center max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 relative"
      >
        {/* Top fade effect from Hero section */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-primary)]/60 to-transparent pointer-events-none z-0"></div>
        <div className="w-full">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-8"
          >
            {/* Header with slide from left */}
            <motion.div 
              variants={{
                hidden: { opacity: 0, x: -60 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.2, 0, 0, 1] } }
              }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-12 bg-indigo-500"></div>
              <span className="text-indigo-500 font-black text-[10px] uppercase tracking-[0.4em]">Introduction</span>
            </motion.div>

            {/* Title with word reveal */}
            <motion.h2 
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0, 0, 1] } }
              }}
              className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter leading-none hero-text mb-8 md:mb-12"
            >
              ABOUT ME
            </motion.h2>

            {/* Main content grid - compact */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left: About text + Info cards */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2, ease: [0.2, 0, 0, 1] } }
                }}
                className="lg:col-span-7 space-y-6"
              >
                <p className="text-base md:text-lg text-slate-200 leading-relaxed font-light">
                  {PORTFOLIO_DATA.about}
                </p>
                
                {/* Info cards in single row */}
                <div className="grid grid-cols-3 gap-2 md:gap-4 pt-4">
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.3 } }
                    }}
                    className="px-3 md:px-5 py-3 md:py-4 bg-white/[0.03] border border-white/5 rounded-xl md:rounded-2xl hover:border-indigo-500/30 transition-all group"
                  >
                    <span className="block text-[8px] md:text-[9px] text-indigo-400 font-black uppercase tracking-widest mb-1 md:mb-2 group-hover:text-indigo-300 transition-colors">Education</span>
                    <span className="text-white font-bold text-xs md:text-sm block">BSCS • Iqra University</span>
                  </motion.div>

                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.4 } }
                    }}
                    className="px-3 md:px-5 py-3 md:py-4 bg-white/[0.03] border border-white/5 rounded-xl md:rounded-2xl hover:border-indigo-500/30 transition-all group"
                  >
                    <span className="block text-[8px] md:text-[9px] text-indigo-400 font-black uppercase tracking-widest mb-1 md:mb-2 group-hover:text-indigo-300 transition-colors">Location</span>
                    <span className="text-white font-bold text-xs md:text-sm">{PORTFOLIO_DATA.location}</span>
                  </motion.div>

                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.5 } }
                    }}
                    className="px-3 md:px-5 py-3 md:py-4 bg-white/[0.03] border border-white/5 rounded-xl md:rounded-2xl hover:border-indigo-500/30 transition-all group"
                  >
                    <span className="block text-[8px] md:text-[9px] text-indigo-400 font-black uppercase tracking-widest mb-1 md:mb-2 group-hover:text-indigo-300 transition-colors">CGPA</span>
                    <span className="text-white font-bold text-xs md:text-sm">{PORTFOLIO_DATA.education[0].details}</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right: Hire card - more compact */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: 60, rotate: 5 },
                  visible: { opacity: 1, x: 0, rotate: 0, transition: { duration: 1, delay: 0.4, ease: [0.2, 0, 0, 1] } }
                }}
                className="lg:col-span-5 bento-item p-8 flex flex-col justify-center items-center text-center space-y-5 relative overflow-hidden group"
              >
                {/* Animated background gradient */}
                <motion.div 
                  animate={{ 
                    background: [
                      'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
                      'radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)',
                      'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)'
                    ]
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-indigo-500 rounded-3xl flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-indigo-600/30 relative z-10"
                >
                  KK
                </motion.div>
                
                <h3 className="text-2xl font-black relative z-10">Available for Hire</h3>
                <p className="text-slate-300 font-medium text-sm leading-relaxed relative z-10">
                  Currently seeking Full Stack or MERN internship opportunities to grow my skills further.
                </p>

              </motion.div>

            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* ARCHIVE SECTION (PROJECTS) */}
      <section id="projects" className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 border-t border-white/5 relative">
        {/* Top fade effect */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#020202] to-transparent pointer-events-none z-0"></div>
        {/* Bottom fade effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#020202] to-transparent pointer-events-none z-0"></div>
        <SectionHeader subtitle="Portfolio Highlights" title="PROJECTS" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Large Card (Project 0) */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="lg:col-span-8 bento-item group min-h-[500px] relative overflow-hidden"
          >
            <motion.img 
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 1.5 }}
              src={PORTFOLIO_DATA.projects[0].image} 
              alt={PORTFOLIO_DATA.projects[0].title}
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover opacity-100 transition-all duration-1000"
              style={{ imageRendering: 'high-quality' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
            <div className="absolute inset-0 z-20 p-10 md:p-16 flex flex-col justify-end items-start">
              <div className="flex gap-2 mb-6">
                {PORTFOLIO_DATA.projects[0].tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-white/10 rounded-full text-[9px] font-black text-white uppercase tracking-widest backdrop-blur-md">{t}</span>
                ))}
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">{PORTFOLIO_DATA.projects[0].title}</h3>
              <p className="text-slate-200 max-w-lg text-base font-light leading-relaxed mb-8">{PORTFOLIO_DATA.projects[0].description}</p>
              <div className="flex gap-4">
                <a href={PORTFOLIO_DATA.projects[0].github} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-white text-black font-black text-[10px] rounded-xl hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest group/btn shadow-xl">
                  GitHub <ArrowUpRight size={14} className="group-hover/btn:rotate-45 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Bento Column (Project 1 & 2) - Compact mobile */}
          <div className="lg:col-span-4 grid grid-rows-2 gap-4 md:gap-6">
            {[PORTFOLIO_DATA.projects[1], PORTFOLIO_DATA.projects[2]].map((proj, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                transition={{ delay: idx * 0.2 }}
                className="bento-item p-5 md:p-10 flex flex-col justify-between group cursor-pointer"
              >
                <div className="space-y-3 md:space-y-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/[0.03] text-indigo-400 rounded-xl flex items-center justify-center border border-white/5">
                    {idx === 0 ? <Terminal size={20} className="md:w-6 md:h-6" /> : <Globe size={20} className="md:w-6 md:h-6" />}
                  </div>
                  <h3 className="text-lg md:text-2xl font-black tracking-tight">{proj.title}</h3>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed line-clamp-2 font-medium">{proj.description}</p>
                </div>
                <div className="flex justify-between items-center text-[9px] md:text-[10px] font-black uppercase tracking-widest pt-4 md:pt-8 border-t border-white/5">
                  <span className="text-slate-400">Module v0{idx + 2}</span>
                  <ArrowUpRight size={14} className="md:w-4 md:h-4 text-slate-500 group-hover:text-white transition-all" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Grid for New Projects (Project 3, 4, 5, 6) */}
          <div className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-4 md:mt-6">
            {[
              PORTFOLIO_DATA.projects[3], 
              PORTFOLIO_DATA.projects[4], 
              PORTFOLIO_DATA.projects[5],
              PORTFOLIO_DATA.projects[6] || {
                title: 'CollabHub',
                description: 'Real-time team collaboration platform with video conferencing, project management, file sharing, and integrated messaging system for distributed teams.',
                tech: ['MERN Stack', 'Socket.io', 'WebRTC'],
                github: 'https://github.com',
                image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop'
              }
            ].map((proj, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                transition={{ delay: idx * 0.1 }}
                className="bento-item p-6 md:p-8 group cursor-pointer border border-white/5 relative overflow-hidden"
              >
                 <div className="h-32 md:h-48 w-full mb-4 md:mb-8 overflow-hidden rounded-xl md:rounded-2xl border border-white/10 relative bg-white/5">
                   <motion.img 
                      whileHover={{ scale: 1.1 }}
                      src={proj.image} 
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-100 transition-all duration-700"
                      style={{ imageRendering: 'high-quality' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2))';
                      }}
                   />
                   <div className="absolute inset-0 bg-black/30 md:bg-black/40 group-hover:bg-transparent transition-all" />
                 </div>
                 <div className="space-y-4">
                    <div className="flex gap-2">
                       {proj.tech.slice(0, 2).map(t => (
                         <span key={t} className="px-2 py-1 bg-white/5 rounded-md text-[8px] font-bold text-slate-300 uppercase tracking-widest">{t}</span>
                       ))}
                    </div>
                    <h3 className="text-xl font-black text-white">{proj.title}</h3>
                    <p className="text-slate-200 text-xs leading-relaxed line-clamp-2">{proj.description}</p>
                 </div>
                 <div className="pt-6 mt-6 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Source_Verified</span>
                    <a href={proj.github} target="_blank" className="text-white hover:text-indigo-400 transition-colors">
                       <Github size={18} />
                    </a>
                 </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE STACK SECTION */}
      <section id="skills" className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 border-t border-white/5 relative">
        {/* Top fade effect */}
        <div className="absolute top-0 left-0 right-0 h-24 pointer-events-none z-0" style={{ background: 'linear-gradient(to bottom, var(--bg-primary), transparent)' }}></div>
        {/* Bottom fade effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none z-0" style={{ background: 'linear-gradient(to top, var(--bg-primary), transparent)' }}></div>
        <SectionHeader subtitle="System Ecosystem" title="CORE STACK" />
        
        {/* Modern Mobile-First Grid Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-12">
          {[
            { title: 'Frontend', icon: <Code2 size={18} />, cat: 'Frontend' as const, gradient: 'from-blue-500 to-cyan-500', bg: 'from-blue-500/10 to-cyan-500/10' },
            { title: 'Backend', icon: <Terminal size={18} />, cat: 'Backend' as const, gradient: 'from-purple-500 to-pink-500', bg: 'from-purple-500/10 to-pink-500/10' },
            { title: 'Database', icon: <Database size={18} />, cat: 'Database' as const, gradient: 'from-green-500 to-emerald-500', bg: 'from-green-500/10 to-emerald-500/10' },
            { title: 'DevOps', icon: <Cloud size={18} />, cat: 'DevOps' as const, gradient: 'from-orange-500 to-red-500', bg: 'from-orange-500/10 to-red-500/10' }
          ].map((section, idx) => {
            const filteredSkills = PORTFOLIO_DATA.skills.filter(s => s.category === section.cat);
            
            return (
              <motion.div 
                key={section.title}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
                className="group"
              >
                {/* Modern Compact Card */}
                <motion.div 
                  variants={fadeUp}
                  className="relative overflow-hidden rounded-xl border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all duration-500 shadow-lg hover:shadow-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)'
                  }}
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${section.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  {/* Header with Icon and Title */}
                  <div className={`relative px-3 py-3 md:px-4 md:py-4 border-b border-white/5 bg-gradient-to-r ${section.gradient} bg-opacity-5`}>
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 md:p-2 rounded-lg bg-gradient-to-br ${section.gradient} shadow-md`}>
                        <div className="text-white">
                          {section.icon}
                        </div>
                      </div>
                      <h3 className="text-xs md:text-sm font-extrabold text-white tracking-tight uppercase">{section.title}</h3>
                    </div>
                  </div>
                  
                  {/* Skills List - Compact and Clean */}
                  <div className="relative px-3 py-3 md:px-4 md:py-4 space-y-1.5 md:space-y-2">
                    {filteredSkills.map((skill, skillIdx) => (
                      <div 
                        key={skill.name} 
                        className="group/item flex items-center gap-1.5 md:gap-2 py-0.5 md:py-1 transition-all duration-200"
                      >
                        <div className={`w-1 h-1 rounded-full bg-gradient-to-r ${section.gradient} flex-shrink-0 group-hover/item:scale-125 transition-transform`}></div>
                        <span className="text-[11px] md:text-xs text-slate-300 group-hover/item:text-white transition-colors font-medium leading-tight">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* JOURNEY SECTION */}
      <section id="experience" className="max-w-5xl mx-auto px-4 md:px-6 py-20 md:py-32 relative">
        {/* Top fade effect */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#020202] to-transparent pointer-events-none z-0"></div>
        {/* Bottom fade effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#020202] to-transparent pointer-events-none z-0"></div>
        <SectionHeader subtitle="Engineering Roadmap" title="JOURNEY" />
        <div className="space-y-16 md:space-y-24 mt-12 md:mt-20 relative">
          <div className="absolute left-0 md:left-[24%] top-0 bottom-0 w-px bg-white/5 hidden md:block" />
          
          {PORTFOLIO_DATA.experience.map((exp, i) => (
            <motion.div 
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="flex flex-col md:flex-row gap-12 relative group"
            >
              <div className="md:w-[20%] pt-2">
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 block mb-3 group-hover:text-indigo-400 transition-colors">{exp.period}</span>
                <div className="w-4 h-4 rounded-full bg-indigo-600 absolute left-[-8px] md:left-[calc(24%-8px)] hidden md:block border-4 border-[#020202] ring-4 ring-indigo-600/10 group-hover:scale-125 transition-transform" />
              </div>
              <div className="md:w-[75%] space-y-6 md:pl-24">
                <div className="space-y-2">
                  <h3 className="text-3xl font-black text-white">
                    {exp.company}
                  </h3>
                  <p className="text-indigo-400 text-[11px] font-black uppercase tracking-[0.3em]">{exp.role}</p>
                </div>
                <div className="space-y-4">
                  {exp.description.map((d, j) => (
                    <p key={j} className="text-lg text-slate-200 leading-relaxed font-light hover:text-white transition-all cursor-default border-l border-white/10 pl-6 hover:border-indigo-500">
                      {d}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-6">
                  {exp.skills.map(s => (
                    <span key={s} className="px-4 py-1.5 bg-white/[0.03] border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-white hover:border-indigo-500 transition-all cursor-default">{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS, EDUCATION & CERTIFICATIONS - Modern Redesign */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 border-t border-white/5 relative">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <Sparkles size={14} className="text-indigo-400" />
            <span className="text-indigo-400 font-bold text-[10px] uppercase tracking-widest">Professional Profile</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight hero-text">EXPERTISE & CREDENTIALS</h2>
        </motion.div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          
          {/* Left Column - Skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="lg:col-span-2 space-y-6"
          >
            {/* Core Competencies */}
            <motion.div variants={fadeUp} className="bento-item p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Zap size={20} className="text-white" />
                </div>
                <div>
                  <span className="text-indigo-400 font-bold text-[9px] uppercase tracking-widest block">Technical</span>
                  <h3 className="text-xl md:text-2xl font-black text-white">Core Competencies</h3>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PORTFOLIO_DATA.coreCompetencies.map((competency, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 px-4 py-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group cursor-default"
                  >
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex-shrink-0" />
                    <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">{competency}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Areas of Interest */}
            <motion.div variants={fadeUp} className="bento-item p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
                  <Rocket size={20} className="text-white" />
                </div>
                <div>
                  <span className="text-pink-400 font-bold text-[9px] uppercase tracking-widest block">Interests</span>
                  <h3 className="text-xl md:text-2xl font-black text-white">Areas of Focus</h3>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.areasOfInterest.map((interest, i) => (
                  <motion.span
                    key={i}
                    variants={fadeUp}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-gradient-to-r from-pink-500/10 to-orange-500/10 border border-pink-500/20 rounded-lg text-xs font-bold text-slate-200 hover:text-white hover:border-pink-500/40 transition-all cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Certifications & Education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            {/* Certifications */}
            <motion.div variants={fadeUp} className="bento-item p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <Sparkles size={20} className="text-white" />
                </div>
                <div>
                  <span className="text-emerald-400 font-bold text-[9px] uppercase tracking-widest block">Verified</span>
                  <h3 className="text-xl md:text-2xl font-black text-white">Certifications</h3>
                </div>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_DATA.certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    whileHover={{ x: 4 }}
                    className="p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all group"
                  >
                    <h4 className="text-sm font-black text-white mb-1 group-hover:text-emerald-300 transition-colors">{cert.name}</h4>
                    <p className="text-xs text-slate-400 mb-2">{cert.issuer}</p>
                    <div className="flex items-center gap-2">
                      <div className="h-px flex-1 bg-gradient-to-r from-emerald-500/20 to-transparent" />
                      <span className="text-[10px] font-bold text-emerald-400">{cert.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education */}
            <motion.div variants={fadeUp} className="bento-item p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Brain size={20} className="text-white" />
                </div>
                <div>
                  <span className="text-blue-400 font-bold text-[9px] uppercase tracking-widest block">Academic</span>
                  <h3 className="text-xl md:text-2xl font-black text-white">Education</h3>
                </div>
              </div>

              <div className="space-y-4">
                {PORTFOLIO_DATA.education.map((edu, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    whileHover={{ x: 4 }}
                    className="p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group"
                  >
                    <h4 className="text-sm font-black text-white mb-1 group-hover:text-blue-300 transition-colors">{edu.degree}</h4>
                    <p className="text-xs text-slate-400 mb-2">{edu.institution}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-400">{edu.year}</span>
                      {edu.details && (
                        <span className="text-[10px] font-bold text-emerald-400">{edu.details}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="px-4 md:px-6 pb-12 md:pb-16 pt-20 md:pt-32 border-t border-white/5 relative overflow-hidden">
        {/* Top fade effect */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#020202] to-transparent pointer-events-none z-0"></div>
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
          className="max-w-7xl mx-auto text-center space-y-8 md:space-y-16 relative z-10"
        >
          <motion.div variants={fadeUp} className="space-y-6">
            <h2 className="text-5xl md:text-6xl lg:text-[140px] font-black tracking-tighter hero-text leading-none uppercase">INITIATE.</h2>
            <p className="text-slate-300 text-base md:text-xl font-light uppercase tracking-[0.5em]">Scalable Solutions. Proven Engineering.</p>
          </motion.div>
          
          <motion.div variants={fadeUp} className="flex flex-col items-center gap-8">
            <div className="flex flex-wrap justify-center gap-10 md:gap-14">
              {[
                { Icon: Github, href: PORTFOLIO_DATA.github, label: 'GitHub', gradient: 'from-purple-500 to-pink-500' },
                { Icon: Linkedin, href: PORTFOLIO_DATA.linkedin, label: 'LinkedIn', gradient: 'from-blue-500 to-cyan-500' },
                { Icon: Mail, href: `mailto:${PORTFOLIO_DATA.email}`, label: 'Email', gradient: 'from-orange-500 to-red-500' }
              ].map(({ Icon, href, label, gradient }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3"
                >
                  {/* Icon container - simple, no animations */}
                  <div className={`bg-gradient-to-br ${gradient} p-4 rounded-2xl border-2 border-white/10`}>
                    <Icon size={24} className="text-white" strokeWidth={2} />
                  </div>
                  
                  {/* Label */}
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{label}</span>
                </a>
              ))}
            </div>
          </motion.div>
          
          {/* Copyright Section */}
          <motion.div 
            variants={fadeUp}
            className="pt-8 md:pt-12 mt-8 md:mt-12 border-t border-white/10 relative z-50 bg-[#020202]/80 backdrop-blur-sm py-6 px-4 rounded-xl"
          >
            <p className="text-slate-300 text-sm md:text-base font-bold">
              © 2025 <span className="text-white font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Kunal Kumar</span>. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
        
        {/* Footer Glow Background */}
        <div className="absolute -bottom-96 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-indigo-600/10 blur-[200px] rounded-full opacity-40 pointer-events-none z-0" />
      </footer>
    </div>
  );
}
