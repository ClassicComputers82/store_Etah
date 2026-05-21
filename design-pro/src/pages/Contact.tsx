import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send, Mail, MapPin, Phone, Globe, Shield, User, Smartphone, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [terminalState, setTerminalState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const handleInitialize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email || !message) return;
    
    setTerminalState('loading');
    setLogs([]);
    
    const logsList = [
      "RESOLVING TERMINAL GATEWAY...",
      "ESTABLISHING SECURE HANDSHAKE...",
      "PACKAGING TRANSMISSION DATA...",
      "VERIFYING PARTNER PROTOCOL...",
      "ROUTING SECURE ENVELOPE TO WHATSAPP..."
    ];

    for (let i = 0; i < logsList.length; i++) {
      setLogs(prev => [...prev, logsList[i]]);
      await sleep(500);
    }
    
    await sleep(150);
    setTerminalState('success');

    let waText = `*Classic Computers Contact Inquiry*\n\n`;
    waText += `*Name:* ${name}\n`;
    waText += `*Phone:* ${phone}\n`;
    waText += `*Email:* ${email}\n\n`;
    waText += `*Message:* ${message}`;

    const waUrl = `https://wa.me/919412182786?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');
  };

  const handleDirectWhatsApp = () => {
    const formattedName = name || "Valued Client";
    const formattedPhone = phone || "Not Provided";
    const formattedEmail = email || "Not Provided";
    const formattedMsg = message || "Interested in laptop purchase/repair.";

    let waText = `*Classic Computers Direct DM*\n\n`;
    waText += `*Name:* ${formattedName}\n`;
    waText += `*Phone:* ${formattedPhone}\n`;
    waText += `*Email:* ${formattedEmail}\n\n`;
    waText += `*Message:* ${formattedMsg}`;

    const waUrl = `https://wa.me/919412182786?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');
  };

  const resetTerminal = () => {
    setTerminalState('idle');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setLogs([]);
  };

  const offices = [
    { city: "WhatsApp Support", address: "Direct chat for sales and repairs", phone: "+91 9412182786", mail: "classiccomputers@gmail.com" },
    { city: "Voice Support", address: "Direct customer support line", phone: "+91 9412182786", mail: "classiccomputers@gmail.com" },
    { city: "Main Showroom", address: "Mobile Market, Near Bus Stand, Etah, UP", phone: "+91 9412182786", mail: "classiccomputers@gmail.com" }
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10">
      
      {/* Page Header */}
      <motion.div 
        className="mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block border border-white/20 text-[#64CEFB] px-3.5 py-1 text-xs font-semibold tracking-widest uppercase mb-6 rounded-full bg-white/5 font-mono">
          COMMUNICATION_LINK_v9.2
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold mb-6 tracking-tight font-sans">Establish Link</h1>
        <p className="text-white/60 max-w-2xl leading-relaxed text-sm sm:text-base">
          Direct support channel with CLASSIC COMPUTERS. All queries, laptop custom orders, and repair tickets are processed instantly.
        </p>
      </motion.div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Terminal Login Form Column */}
        <motion.div 
          className="lg:col-span-7 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl backdrop-blur-xl relative overflow-hidden shadow-2xl"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Top border ambient glow line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#64CEFB]/40 to-transparent"></div>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-[#64CEFB]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Partner Access Point</h2>
              <p className="text-xs text-white/40 font-mono">STATUS: ONLINE // SECURED</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {terminalState === 'idle' && (
              <motion.form 
                onSubmit={handleInitialize}
                className="space-y-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">
                      Terminal User Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/30" />
                      <input 
                        required
                        type="text" 
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Full Name" 
                        className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#64CEFB] focus:ring-1 focus:ring-[#64CEFB] transition-all duration-300 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">
                      Link ID Phone
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/30" />
                      <input 
                        required
                        type="tel" 
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        placeholder="+91 9412182786" 
                        className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#64CEFB] focus:ring-1 focus:ring-[#64CEFB] transition-all duration-300 text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">
                    Uplink Encrypted Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/30" />
                    <input 
                      required
                      type="email" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="user@gmail.com" 
                      className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#64CEFB] focus:ring-1 focus:ring-[#64CEFB] transition-all duration-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">
                    Transmission Data
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-3 w-4.5 h-4.5 text-white/30" />
                    <textarea 
                      required
                      rows={4}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="Enter your inquiry hardware specifications or laptop repair details..." 
                      className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-[#64CEFB] focus:ring-1 focus:ring-[#64CEFB] transition-all duration-300 text-sm resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button 
                    type="submit"
                    className="flex-1 bg-[#64CEFB] hover:bg-white text-black font-semibold rounded-xl py-3.5 transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_25px_rgba(100,206,251,0.2)] hover:shadow-[0_0_35px_rgba(100,206,251,0.4)] cursor-pointer text-sm font-sans"
                  >
                    INITIALIZE SEND PROTOCOL
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                  <button 
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold rounded-xl py-3.5 transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_25px_rgba(37,211,102,0.2)] hover:shadow-[0_0_35px_rgba(37,211,102,0.4)] cursor-pointer text-sm font-sans"
                  >
                    🚀 DIRECT WHATSAPP DM
                  </button>
                </div>
              </motion.form>
            )}

            {terminalState === 'loading' && (
              <motion.div 
                className="font-mono bg-black/60 rounded-2xl p-6 min-h-[220px] flex flex-col justify-between border border-white/5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="space-y-2 text-xs">
                  {logs.map((log, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={index === logs.length - 1 ? "text-[#64CEFB]" : "text-white/60"}
                    >
                      &gt; {log}
                    </motion.div>
                  ))}
                </div>
                
                <div className="flex items-center gap-3 text-xs text-white/40 pt-4 border-t border-white/5 mt-4">
                  <div className="w-2 h-2 rounded-full bg-[#64CEFB] animate-ping"></div>
                  <span>LINKING TO MAIN SHOWROOM INFRASTRUCTURE...</span>
                </div>
              </motion.div>
            )}

            {terminalState === 'success' && (
              <motion.div 
                className="text-center p-8 bg-green-500/5 border border-green-500/20 rounded-2xl"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Message Routed</h3>
                <p className="text-white/60 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
                  Terminal message successfully packaged and routed for <span className="text-[#64CEFB] font-mono font-medium">{name}</span>. Click the button below if the WhatsApp redirect didn't open automatically.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={handleDirectWhatsApp}
                    className="bg-[#25D366] hover:bg-[#20ba5a] text-black font-semibold rounded-xl px-6 py-2.5 transition-colors text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Open WhatsApp Chat
                  </button>
                  <button 
                    onClick={resetTerminal}
                    className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl px-6 py-2.5 transition-colors text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Info Column */}
        <motion.div 
          className="lg:col-span-5 space-y-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {offices.map((office, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all duration-300">
              <h3 className="text-lg font-semibold mb-4 tracking-tight flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#64CEFB]" /> {office.city}
              </h3>
              
              <div className="space-y-3.5 text-sm text-white/60">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-white/30 shrink-0" />
                  <span>{office.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-white/30 shrink-0" />
                  <a href={`mailto:${office.mail}`} className="hover:text-white transition-colors">{office.mail}</a>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        
      </div>
    </div>
  );
};

export default Contact;
