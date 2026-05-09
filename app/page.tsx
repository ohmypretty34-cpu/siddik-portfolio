"use client";
import React, { useState, useEffect, useRef } from 'react';

// --- ৬০টি প্রজেক্টের ডাটাবেজ ---
const projects = [
  ...Array.from({ length: 40 }).map((_, i) => ({
    cat: "SMM & DIGITAL PROMOTION",
    title: `Viral Growth Campaign #${i + 1}`,
    desc: "Achieved massive organic reach through algorithmic optimization.",
    m1: "100% Organic", m2: "Viral", col: "purple", ic: "📈"
  })),
  ...Array.from({ length: 10 }).map((_, i) => ({
    cat: "APP DEVELOPMENT",
    title: `Next-Gen App #${i + 1}`,
    desc: "Precision-engineered mobile solution with zero-crash architecture.",
    m1: "Stable", m2: "0.1s Load", col: "blue", ic: "📱"
  })),
  ...Array.from({ length: 10 }).map((_, i) => ({
    cat: "WEB DEVELOPMENT",
    title: `Enterprise Web #${i + 1}`,
    desc: "Conversion-optimized Next.js platform built for scaling.",
    m1: "SEO Ready", m2: "Fast", col: "emerald", ic: "💻"
  }))
];

const reviews = [
  { name: "Alex Ross", role: "CEO, TechUSA", text: "Abu Siddik's logical approach to digital growth is unmatched. A total pro." },
  { name: "Mariah K.", role: "Global Artist", text: "My Spotify streams skyrocketed. He truly understands the music algorithms." },
  { name: "John Wick", role: "Founder, Starship", text: "The app he built is flawless. 100% precision in every line of code." },
  { name: "Sarah J.", role: "Marketing Lead", text: "2.5M viral views in 2 weeks! The best SMM expert I've ever hired." },
  { name: "Robert D.", role: "E-com Director", text: "Our store sales grew by 300%. His web architecture is high-converting." }
];

const bgSlides = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2076&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1533750516457-d7f3ace63074?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=2071&auto=format&fit=crop"
];

const skills = ["React & Next.js ⚡", "App Architecture 📱", "Spotify Growth 🎵", "Meta & Google Ads 🎯", "TikTok Viral 🎬", "UI/UX Precision 🎨", "API Integration 🔗", "Analytics 📊"];

const paymentInfo = {
  ach: "🇺🇸 USA Domestic (ACH):\nName: MD ABU SIDDIK\nA/C: 30000001254185\nRouting: 028000024\nBank: JP Morgan Chase NA",
  swift: "🌍 International (SWIFT):\nName: MD ABU SIDDIK\nIBAN: GB12CLRB04281232714348\nSWIFT: CLRBGB22XXX\nBank: Clear Bank (UK)",
  bd: "🇧🇩 Remitly / Xoom / TapTap:\nBank: Dutch Bangla Bank\nA/C Name: MD ABU SIDDIK\nA/C No: 2041580128189\nRouting: 090901122\nSWIFT: DBBLBDDH",
  paypal: "💳 PayPal / Cash App / Crypto:\nPlease reply with your email, and we will send you a secure digital invoice link immediately."
};

const TiltCard = ({ children, className }: { children: React.ReactNode, className: string }) => {
  const [style, setStyle] = useState({});
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    setStyle({ transform: `perspective(1000px) rotateX(${(y - 0.5) * -15}deg) rotateY(${(x - 0.5) * 15}deg) scale3d(1.02, 1.02, 1.02)` });
  };
  return (
    <div className={className} style={{ ...style, transition: 'transform 0.2s ease-out' }} onMouseMove={handleMouseMove} onMouseLeave={() => setStyle({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)' })}>
      {children}
    </div>
  );
};

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [revIdx, setRevIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [dynamicText, setDynamicText] = useState("Digital Ecosystems");
  const words = ["Digital Ecosystems", "Viral Campaigns", "SaaS Platforms", "Mobile Apps"];
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [budget, setBudget] = useState(500);

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [chatStep, setChatStep] = useState(0); 
  const [messages, setMessages] = useState([{ sender: 'ai', text: "Hello! I am Siddik-AI. How can I help you explore MD Abu Siddik's portfolio or verify his fit for your project?" }]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 2200);
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((totalScroll / windowHeight) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);

    const rTimer = setInterval(() => setRevIdx(p => (p + 1) % reviews.length), 4000);
    const sTimer = setInterval(() => setSlideIdx(p => (p + 1) % bgSlides.length), 3500);
    let wordIdx = 0;
    const wordTimer = setInterval(() => { wordIdx = (wordIdx + 1) % words.length; setDynamicText(words[wordIdx]); }, 2500);

    return () => { clearInterval(rTimer); clearInterval(sTimer); clearInterval(wordTimer); window.removeEventListener('scroll', handleScroll); window.removeEventListener('mousemove', handleMouseMove); };
  }, []);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, isTyping]);

  const initiateOrder = (pkgName: string) => {
    setIsChatOpen(true);
    const userMsg = `I want to Order Now: ${pkgName}`;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatStep(1);
    setIsTyping(true);
    
    setTimeout(() => {
      const aiResponse = "Awesome! To process your secure order, please select your preferred payment method:\n\n1. USA Domestic (ACH)\n2. International (SWIFT)\n3. Remittance to BD (Remitly/Xoom)\n4. PayPal / Cash App / Crypto\n\nPlease type your preferred option (e.g., '1' or 'ACH').";
      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      const lowerText = userMsg.toLowerCase();
      let aiResponse = "";

      if (chatStep === 0) {
        if (lowerText.includes("order") || lowerText.includes("package") || lowerText.includes("buy")) {
          aiResponse = "Awesome! To process your secure order, please select your preferred payment method:\n\n1. USA Domestic (ACH)\n2. International (SWIFT)\n3. Remittance to BD (Remitly/Xoom)\n4. PayPal / Cash App / Crypto\n\nPlease type your preferred option (e.g., '1' or 'ACH').";
          setChatStep(1);
        } else if (lowerText.includes("contact") || lowerText.includes("number") || lowerText.includes("social") || lowerText.includes("linkedin") || lowerText.includes("fiverr") || lowerText.includes("upwork")) {
          aiResponse = "Yes! You can find all my links by clicking the 'Contact Info' button on the site. However, here are the direct details:\n📞 WhatsApp: +88 01798 722777\n✉️ Email: mdabusiddikbd@gmail.com\nAlso, my Upwork, Fiverr, LinkedIn, and Facebook buttons are actively available in the Direct Collaborations section below!";
        } else if (lowerText.includes("price") || lowerText.includes("cost") || lowerText.includes("rate") || lowerText.includes("hourly")) {
          aiResponse = "Abu Siddik offers premium quality at highly reasonable rates! His hourly rate is just $14.99/hr on Upwork. For fixed projects, Starter SMM begins at $150. Would you like to Order Now?";
        } else if (lowerText.includes("code") || lowerText.includes("write")) {
          aiResponse = "I am Siddik's portfolio agent. I don't write code, but I can guide you through his 100% precision work ethic and past executions!";
        } else {
          aiResponse = "MD Abu Siddik specializes in Web Architecture, Mobile Apps, and Viral SMM with over 1,000 global executions. Shall I highlight a case study or help you place an order?";
        }
      } 
      else if (chatStep === 1) {
        if (lowerText.includes("1") || lowerText.includes("ach") || lowerText.includes("usa")) {
          aiResponse = `${paymentInfo.ach}\n\nPlease complete the payment and reply here with the Transaction ID or a link to the screenshot.`;
          setChatStep(2);
        } else if (lowerText.includes("2") || lowerText.includes("swift") || lowerText.includes("international")) {
          aiResponse = `${paymentInfo.swift}\n\nPlease complete the payment and reply here with the Transaction ID or a link to the screenshot.`;
          setChatStep(2);
        } else if (lowerText.includes("3") || lowerText.includes("remitly") || lowerText.includes("xoom")) {
          aiResponse = `${paymentInfo.bd}\n\nPlease complete the payment and reply here with the Transaction ID or a link to the screenshot.`;
          setChatStep(2);
        } else if (lowerText.includes("4") || lowerText.includes("paypal") || lowerText.includes("crypto")) {
          aiResponse = `${paymentInfo.paypal}\n\nOnce the payment is done, please reply here with the Transaction ID or a link to the screenshot.`;
          setChatStep(2);
        } else {
          aiResponse = "I didn't quite catch that. Please type 1, 2, 3, or 4 based on your preferred payment method.";
        }
      }
      else if (chatStep === 2) {
        aiResponse = "Thank you! I have noted your transaction details. ✅\n\nNow, to begin the execution, please provide your project requirements, target links, and any specific instructions.";
        setChatStep(3);
      }
      else if (chatStep === 3) {
        aiResponse = "Order Successfully Confirmed! 🚀\n\nA notification has been sent directly to MD Abu Siddik. He will review your requirements and begin the process shortly. Thank you for choosing Apex Digital Solutions!";
        setChatStep(0); 
        
        // --- ইমেইল নোটিফিকেশন পাঠানো (Formspree) ---
        fetch("https://formspree.io/f/mykonwjd", {
          method: "POST",
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: "🚨 NEW ORDER ALERT from AI Chatbot!",
            email: "client_bot@mdabusiddik.com",
            message: `A client just placed an order and submitted payment details.\n\nClient Input: ${userMsg}\n\nPlease check your accounts to verify payment.`
          })
        }).catch(err => console.log(err));
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  const filteredProjects = activeFilter === "ALL" ? projects : projects.filter(p => p.cat.includes(activeFilter));

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-[99999] bg-[#020617] flex flex-col items-center justify-center transition-opacity duration-500">
          <div className="relative w-24 h-24 mb-8">
            <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center"><span className="text-emerald-500 text-xs font-black tracking-widest">AI</span></div>
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-[5px] uppercase text-emerald-400 mb-2 animate-pulse">Initializing Ecosystem</h2>
          <p className="text-slate-500 text-xs tracking-widest uppercase">100% Precision Engineered</p>
        </div>
      )}

      <main className={`min-h-screen bg-[#020617] text-white font-sans selection:bg-emerald-500/30 overflow-x-hidden scroll-smooth relative ${isLoading ? 'hidden' : 'block'}`}>
        
        <div className="fixed top-0 left-0 w-full h-[36px] bg-gradient-to-r from-red-600/90 to-orange-500/90 text-white text-center z-[9999] text-[11px] md:text-sm font-bold tracking-widest uppercase backdrop-blur-md shadow-lg flex items-center justify-center gap-2">
          <span className="animate-pulse text-lg">🔥</span> 
          Limited Availability: Currently accepting only 2 new Enterprise Clients this month.
        </div>

        <div className="fixed top-[36px] left-0 h-1.5 bg-gradient-to-r from-blue-500 via-emerald-400 to-yellow-400 z-[9999] transition-all duration-150 ease-out shadow-[0_0_15px_rgba(59,130,246,0.8)]" style={{ width: `${scrollProgress}%` }}></div>

        <div className="fixed pointer-events-none z-[9998] transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out flex items-center justify-center hidden md:flex" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}>
          <div className="w-8 h-8 bg-emerald-500/30 rounded-full blur-[2px] shadow-[0_0_20px_10px_rgba(16,185,129,0.4)] absolute"></div>
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full absolute"></div>
        </div>

        <section className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden pt-36 pb-20">
          <div className="absolute inset-0 z-0">
            {bgSlides.map((slide, index) => (
              <img key={index} src={slide} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === slideIdx ? 'opacity-20' : 'opacity-0'}`} alt="Background"/>
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/90 via-[#020617]/70 to-[#020617]"></div>
          </div>

          <div className="z-10 flex flex-col items-center w-full max-w-6xl">
            <div className="relative group mb-6 mt-10">
              <div className="absolute inset-0 bg-emerald-500 rounded-full blur-[30px] opacity-20 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>
              <div className="w-36 h-36 md:w-48 md:h-48 rounded-full border-[3px] border-emerald-500/50 relative overflow-hidden shadow-2xl bg-slate-800 p-1 cursor-default">
                <img src="/profile.jpg" alt="MD ABU SIDDIK" className="w-full h-full object-cover rounded-full transform hover:scale-110 transition-transform duration-500" />
              </div>
            </div>

            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase mb-6 leading-none drop-shadow-2xl cursor-default">
              MD ABU <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-400 to-emerald-400 bg-[length:200%_auto] animate-gradient">SIDDIK</span>
            </h2>

            <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-full mb-8 shadow-2xl backdrop-blur-xl transition-all cursor-default">
              <img src="/govt-certificate.jpg" className="w-12 h-12 rounded-full border border-emerald-500/50" />
              <div className="flex flex-col text-left">
                <span className="font-bold text-emerald-400 tracking-widest uppercase text-xs md:text-sm">Government Certified Expert</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">ICT Division, Bangladesh</span>
              </div>
            </div>

            <p className="text-lg md:text-2xl font-light text-slate-300 max-w-4xl mb-12 leading-relaxed cursor-default">
              I engineer <strong className="font-bold text-white border-b border-emerald-500/50">100% Precision-Based</strong> <br className="hidden md:block"/>
              <span className="text-emerald-400 font-semibold transition-all duration-300">{dynamicText}</span>.
            </p>

            <div className="bg-gradient-to-r from-blue-900/40 to-emerald-900/40 border border-emerald-500/30 px-8 py-4 rounded-2xl mb-10 backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center gap-4 transition-all cursor-default">
              <span className="text-3xl">⏱️</span>
              <div className="text-left">
                <div className="text-emerald-400 font-black text-xl md:text-2xl">Available at $14.99/hr</div>
                <div className="text-slate-300 text-xs md:text-sm font-light">Premium Agency Quality at an incredibly flexible Freelancer Rate.</div>
              </div>
              <button onClick={() => initiateOrder("Enterprise Hourly")} className="ml-auto px-6 py-3 bg-[#14A800] text-white font-bold rounded-xl text-sm shadow-lg hover:scale-105 transition-transform uppercase tracking-widest cursor-pointer">Order Now</button>
            </div>

            {/* আপডেট হওয়া বাটন সেকশন: ৩টি বাটন */}
            <div className="flex flex-col gap-5 w-full max-w-5xl">
              <div className="flex flex-col md:flex-row justify-center gap-4 w-full">
                <a href="#projects" className="flex-1 py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl font-black text-lg transition-all shadow-[0_0_30px_rgba(37,99,235,0.3)] flex items-center justify-center gap-2 hover:-translate-y-1 cursor-pointer">⚡ Explore Work</a>
                
                {/* নতুন যুক্ত হওয়া "Contact Info" বাটন */}
                <a href="#contact" className="flex-1 py-4 px-6 bg-gradient-to-r from-purple-600 to-purple-500 rounded-2xl font-black text-lg transition-all shadow-[0_0_30px_rgba(147,51,234,0.3)] flex items-center justify-center gap-2 hover:-translate-y-1 cursor-pointer">📞 Contact Info</a>
                
                <a href="#pricing" className="flex-1 py-4 px-6 bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-2xl font-black text-lg transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 hover:-translate-y-1 cursor-pointer">💎 View Pricing</a>
              </div>
              
              <div className="flex justify-center mt-4">
                <a href="/resume.pdf" target="_blank" download="MD_Abu_Siddik_CV.pdf" className="group py-3 px-8 border border-slate-700 hover:border-emerald-500 rounded-full text-slate-300 hover:text-white transition-all flex items-center gap-3 font-bold text-xs tracking-widest uppercase hover:bg-emerald-500/10 cursor-pointer">
                  <svg className="w-5 h-5 text-emerald-500 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Download Verified Resume (PDF)
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-24 bg-white/5 border-y border-white/10 backdrop-blur-lg relative z-10">
          <div className="max-w-4xl mx-auto px-6 text-center cursor-default">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-4 tracking-tighter text-white">Interactive <span className="text-emerald-400">ROI Estimator</span></h2>
            <p className="text-slate-400 mb-12">Drag the slider to see how my precise digital strategies can scale your business.</p>
            
            <div className="bg-[#020617] p-8 md:p-12 rounded-[2rem] border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
              <div className="mb-8">
                <div className="flex justify-between text-emerald-400 font-bold mb-4 uppercase tracking-widest text-xs">
                  <span>Monthly Investment</span>
                  <span className="text-xl text-white">${budget}</span>
                </div>
                <input type="range" min="100" max="5000" step="50" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full h-2 bg-slate-800 rounded-lg appearance-none accent-emerald-500 cursor-pointer" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-slate-800">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2">Projected Organic Reach</div>
                  <div className="text-3xl md:text-4xl font-black text-blue-400">{(budget * 125).toLocaleString()}+</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-2">Estimated Conversions/Leads</div>
                  <div className="text-3xl md:text-4xl font-black text-emerald-400">{(budget * 2.5).toFixed(0)}+</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#020617] relative z-10">
          <div className="max-w-7xl mx-auto px-6 text-center cursor-default">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-16 tracking-tighter text-white">Logical <span className="text-emerald-400">Pricing</span> Models</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:border-blue-500/50 transition-all text-left">
                <h3 className="text-xl font-bold mb-2 text-white">Starter SMM</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">Perfect for initial viral pushes and organic brand building.</p>
                <div className="text-4xl font-black text-blue-400 mb-8">From $150<span className="text-sm font-normal text-slate-500">/mo</span></div>
                <ul className="text-sm text-slate-300 space-y-3 mb-8"><li>✅ Spotify & TikTok Growth</li><li>✅ Basic SEO Setup</li><li>✅ Weekly Reporting</li></ul>
                <button onClick={() => initiateOrder("Starter SMM")} className="block w-full py-4 text-center bg-white/10 hover:bg-blue-600 rounded-xl font-bold transition-all uppercase tracking-widest cursor-pointer">Order Now</button>
              </div>

              <div className="p-10 bg-slate-900 border-2 border-emerald-500 rounded-[2rem] shadow-[0_0_50px_rgba(16,185,129,0.2)] transform md:-translate-y-4 text-left relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-[#020617] px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">Most Popular</div>
                <h3 className="text-2xl font-bold mb-2 text-white">Full-Stack App/Web</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">High-converting, zero-crash architecture for serious businesses.</p>
                <div className="text-5xl font-black text-emerald-400 mb-8">From $500<span className="text-sm font-normal text-slate-500">/proj</span></div>
                <ul className="text-sm text-slate-300 space-y-3 mb-8 font-semibold"><li>✅ Next.js / App Development</li><li>✅ AI & Firebase Integration</li><li>✅ UI/UX Precision Design</li><li>✅ 1 Month Free Support</li></ul>
                <button onClick={() => initiateOrder("Full-Stack App/Web")} className="block w-full py-4 text-center bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all uppercase tracking-widest shadow-lg cursor-pointer">Order Now</button>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:border-purple-500/50 transition-all text-left">
                <h3 className="text-xl font-bold mb-2 text-white">Enterprise Hourly</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">Dedicated expert resource for ongoing complex scaling.</p>
                <div className="text-4xl font-black text-purple-400 mb-8">$14.99<span className="text-sm font-normal text-slate-500">/hr</span></div>
                <ul className="text-sm text-slate-300 space-y-3 mb-8"><li>✅ Flexible Contracts</li><li>✅ Priority Response</li><li>✅ Full Ecosystem Management</li></ul>
                <button onClick={() => initiateOrder("Enterprise Hourly")} className="block w-full py-4 text-center bg-white/10 hover:bg-purple-600 rounded-xl font-bold transition-all uppercase tracking-widest cursor-pointer">Order Now</button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-6 bg-emerald-900/20 border-y border-emerald-500/20 relative z-10 overflow-hidden flex items-center">
          <div className="w-full flex whitespace-nowrap animate-marquee">
            {[...skills, ...skills, ...skills].map((skill, idx) => (
              <div key={idx} className="mx-8 text-xl md:text-2xl font-black text-emerald-400/80 uppercase tracking-widest cursor-default">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="py-24 px-6 relative z-10 bg-[#020617] cursor-default">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 tracking-tighter">Execution <span className="text-emerald-400">Empire</span></h2>
            
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {["ALL", "SMM", "APP", "WEB"].map(filter => (
                <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-8 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all cursor-pointer border ${activeFilter === filter ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)]' : 'bg-transparent text-slate-400 border-slate-700 hover:border-emerald-500 hover:text-white'}`}>
                  {filter === "ALL" ? "All Projects" : filter}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((p, i) => (
                <TiltCard key={i} className="p-8 bg-white/5 border border-white/10 rounded-[2rem] text-left group shadow-lg hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] hover:border-emerald-500/50 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none"></div>
                  <div className="text-4xl mb-4">{p.ic}</div>
                  <div className="text-xs font-bold tracking-widest uppercase mb-3 text-emerald-500">{p.cat}</div>
                  <h3 className="text-xl font-bold mb-3 text-white relative z-10">{p.title}</h3>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed relative z-10">{p.desc}</p>
                  <div className="flex justify-between border-t border-white/10 pt-5 text-sm relative z-10">
                    <div><div className="font-bold text-white">{p.m1}</div><div className="text-[10px] text-slate-500 uppercase tracking-widest">Impact</div></div>
                    <div className="text-right"><div className="font-bold text-white">{p.m2}</div><div className="text-[10px] text-slate-500 uppercase tracking-widest">Result</div></div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* সম্পূর্ণ নতুন আপডেটেড কন্টাক্ট সেকশন (সব লোগো ও বাটনসহ) */}
        <section id="contact" className="py-24 px-6 border-t border-white/10 bg-gradient-to-b from-slate-900/50 to-[#020617] relative z-10 cursor-default">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">Direct <span className="text-emerald-400">Collaborations</span></h2>
            <p className="text-slate-400 mb-16 text-lg">Find me on global marketplaces or connect directly for priority service.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-16">
              <a href="https://www.upwork.com/freelancers/~0151fc51b3661666e5" target="_blank" className="flex items-center gap-6 p-8 bg-white/5 rounded-[2rem] border border-white/10 shadow-xl hover:border-[#14A800] transition-all group backdrop-blur-md cursor-pointer">
                <div className="w-16 h-16 bg-[#14A800]/20 rounded-full flex items-center justify-center text-[#14A800] group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M17.48 7.022c-1.848 0-3.328 1.157-3.868 2.805l-1.92-4.523H9.288v7.882c0 1.25-.972 2.268-2.221 2.268-1.25 0-2.264-1.018-2.264-2.268V5.304H2.4v7.882c0 2.57 2.052 4.654 4.624 4.654s4.668-2.084 4.668-4.654v-3.791l1.104 2.82c-.372 2.66 1.704 5.16 4.452 5.372 2.808.212 5.184-1.99 5.388-4.736.204-2.748-1.896-5.112-4.656-5.328h-.5zM17.48 15.34c-1.392 0-2.52-1.128-2.52-2.52 0-1.392 1.128-2.52 2.52-2.52 1.392 0 2.52 1.128 2.52 2.52 0 1.392-1.128 2.52-2.52 2.52z"/></svg>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-widest group-hover:text-[#14A800] transition-colors">Official Profile</div>
                  <div className="text-2xl font-black text-white group-hover:text-[#14A800] transition-colors">Hire on Upwork</div>
                </div>
              </a>

              <a href="https://www.fiverr.com/s/2KV25NX" target="_blank" className="flex items-center gap-6 p-8 bg-white/5 rounded-[2rem] border border-white/10 shadow-xl hover:border-[#1DBF73] transition-all group backdrop-blur-md cursor-pointer">
                <div className="w-16 h-16 bg-[#1DBF73]/20 rounded-full flex items-center justify-center text-[#1DBF73] group-hover:scale-110 transition-transform">
                  <span className="font-black text-3xl italic">fi</span>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-widest group-hover:text-[#1DBF73] transition-colors">Global Services</div>
                  <div className="text-2xl font-black text-white group-hover:text-[#1DBF73] transition-colors">Order on Fiverr</div>
                </div>
              </a>
              
              <a href="tel:01798722777" className="flex items-center gap-6 p-8 bg-white/5 rounded-[2rem] border border-white/10 shadow-xl hover:border-emerald-500 transition-all group backdrop-blur-md cursor-pointer">
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform text-3xl">📞</div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-widest group-hover:text-emerald-500 transition-colors">Fastest Response</div>
                  <div className="text-2xl font-black text-white group-hover:text-emerald-400 transition-colors">WhatsApp / Call</div>
                  <div className="text-emerald-400 mt-1 font-mono text-sm">+88 01798 722777</div>
                </div>
              </a>

              <a href="mailto:mdabusiddikbd@gmail.com" className="flex items-center gap-6 p-8 bg-white/5 rounded-[2rem] border border-white/10 shadow-xl hover:border-blue-500 transition-all group backdrop-blur-md cursor-pointer">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform text-3xl">✉️</div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-bold tracking-widest group-hover:text-blue-500 transition-colors">Official Queries</div>
                  <div className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors">Direct Email</div>
                  <div className="text-blue-400 mt-1 font-mono text-sm">mdabusiddikbd@gmail.com</div>
                </div>
              </a>
            </div>

            <div className="flex justify-center flex-wrap gap-8 mb-16">
              <a href="https://www.linkedin.com/in/md-abu-siddik-784422333" target="_blank" className="w-16 h-16 bg-white/5 hover:bg-[#0A66C2] rounded-full flex items-center justify-center transition-all border border-white/10 shadow-lg hover:scale-110 cursor-pointer"><svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
              <a href="https://www.facebook.com/md.abu.siddik.320798" target="_blank" className="w-16 h-16 bg-white/5 hover:bg-[#1877F2] rounded-full flex items-center justify-center transition-all border border-white/10 shadow-lg hover:scale-110 cursor-pointer"><svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg></a>
              <a href="https://www.instagram.com/mdabusiddik_pro" target="_blank" className="w-16 h-16 bg-white/5 hover:bg-[#E4405F] rounded-full flex items-center justify-center transition-all border border-white/10 shadow-lg hover:scale-110 cursor-pointer"><svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
            </div>
            <div className="opacity-30 text-[10px] tracking-widest uppercase font-bold">© 2026 MD Abu Siddik | Precision Engineered Digital Authority.</div>
          </div>
        </section>

        {/* SIDDIK-AI CHATBOT */}
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
          {isChatOpen && (
            <div className="w-[350px] h-[450px] bg-slate-900 border border-emerald-500/50 rounded-2xl shadow-[0_0_40px_rgba(16,185,129,0.2)] mb-4 flex flex-col overflow-hidden animate-fade-in cursor-default">
              <div className="bg-emerald-600 p-4 flex justify-between items-center text-white shadow-md">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">AI</div>
                  <div>
                    <div className="font-bold text-sm">Siddik-AI Agent</div>
                    <div className="text-[10px] text-emerald-100 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span> Online</div>
                  </div>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="hover:text-slate-200 cursor-pointer"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg></button>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-slate-950/50 text-sm">
                {messages.map((msg, i) => (
                  <div key={i} className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-line ${msg.sender === 'ai' ? 'bg-slate-800 text-slate-200 self-start rounded-tl-none border border-slate-700' : 'bg-emerald-600 text-white self-end rounded-tr-none shadow-md'}`}>{msg.text}</div>
                ))}
                {isTyping && (
                  <div className="bg-slate-800 text-slate-400 self-start rounded-2xl rounded-tl-none p-3 text-xs flex gap-1 border border-slate-700">
                    <span className="animate-bounce">●</span><span className="animate-bounce delay-75">●</span><span className="animate-bounce delay-150">●</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              
              <div className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
                <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Type your reply here..." className="flex-1 bg-slate-950 border border-slate-700 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 cursor-text"/>
                <button onClick={() => handleSendMessage()} className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors shadow-lg cursor-pointer"><svg className="w-4 h-4 text-white ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg></button>
              </div>
            </div>
          )}
          
          <button onClick={() => setIsChatOpen(!isChatOpen)} className={`w-16 h-16 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all transform hover:scale-110 cursor-pointer ${isChatOpen ? 'bg-slate-800 border border-emerald-500/50 text-emerald-400' : 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white'}`}>
            {isChatOpen ? <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg> : <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>}
          </button>
        </div>
      </main>

      <style jsx global>{`
        @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        .animate-gradient { animation: gradient 3s ease infinite; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 25s linear infinite; }
      `}</style>
    </>
  );
}