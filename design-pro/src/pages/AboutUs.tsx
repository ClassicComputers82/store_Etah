import { motion } from 'framer-motion';
import { Award, Compass, ShieldCheck, Cpu } from 'lucide-react';

const AboutUs = () => {
  const stats = [
    { label: 'HAPPY CUSTOMERS', value: '1000+' },
    { label: 'QUALITY CHECKED', value: '100%' },
    { label: 'GRADE LAPTOPS', value: 'A+' },
    { label: 'FAST SUPPORT', value: '24/7' }
  ];

  const values = [
    {
      icon: Cpu,
      title: "Strict Quality Check",
      desc: "Sale se pehle har refurbished laptop ke hardware, battery aur software ki deep testing hoti hai taaki aapko mile bilkul naye jaisi performance."
    },
    {
      icon: Compass,
      title: "Expert Repair Services",
      desc: "Motherboard chip-level repairing, broken screen replacement se lekar dead laptop fix karne tak, humare experts aapko fast aur reliable solution dete hain."
    },
    {
      icon: ShieldCheck,
      title: "Unbeatable Prices",
      desc: "Top brands ki premium machines ab aapke budget mein. Hum best price guarantee dete hain jisse aap bina soche apne laptop ko upgrade kar sakein."
    },
    {
      icon: Award,
      title: "Visit Our Store",
      desc: "Address: Mobile Market, Near Bus Stand, Etah. Helpline: 9412182786. Call karein ya seedha store par aakar apne aakhon se quality check karein."
    }
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10">
      {/* Intro section */}
      <motion.div 
        className="mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block border border-white/20 text-[#64CEFB] px-3.5 py-1 text-xs font-semibold tracking-widest uppercase mb-6 rounded-full bg-white/5 font-mono">
          COMPANY_PROFILE_v1.0
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold mb-6 tracking-tight">About Classic Computers</h1>
        <p className="text-white/60 max-w-2xl leading-relaxed text-sm sm:text-base">
          Hum aapko premium quality refurbished laptops aur expert repairing services provide karte hain. Humara maksad aapko HP, Dell aur Lenovo jaise top brands ek affordable price par dena hai, bina quality se samjhauta kiye. Upgrade your tech, not your budget!
        </p>
      </motion.div>

      {/* Stats Section */}
      <motion.div 
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center backdrop-blur-sm shadow-xl"
          >
            <h3 className="text-3xl sm:text-4xl font-semibold text-[#64CEFB] mb-2">{stat.value}</h3>
            <p className="text-white/40 text-xs sm:text-sm tracking-wider uppercase font-mono">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Core Values grid */}
      <div className="mb-20">
        <motion.h2 
          className="text-2xl sm:text-3xl font-semibold mb-10 tracking-tight text-center animate-pulse"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Why Choose Classic Computers
        </motion.h2>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.12 } }
          }}
        >
          {values.map((val, index) => (
            <motion.div 
              key={index}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm flex flex-col group hover:border-[#64CEFB]/40 shadow-[0_0_20px_rgba(255,255,255,0.02)]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:bg-[#64CEFB]/10 group-hover:border-[#64CEFB]/30 transition-colors">
                <val.icon className="w-5 h-5 text-[#64CEFB]" />
              </div>
              <h3 className="text-lg font-semibold mb-3 tracking-tight group-hover:text-[#64CEFB] transition-colors">{val.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;
