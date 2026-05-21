import { motion } from 'framer-motion';
import { Laptop, Wrench, Cpu, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Services = () => {
  const serviceList = [
    {
      icon: Laptop,
      title: "Refurbished Laptop Sales",
      desc: "Humare paas HP, Dell, Lenovo aur Apple ke premium refurbished laptops milte hain. Har laptop 40+ points quality testing verification se gujarta hai, taaki aapko mile bilkul naye jaisi premium performance, aapke budget mein.",
      meta: "40+ Quality Checks Checked • 1-Year Service Warranty",
      features: ["Premium brands (HP, Dell, Apple, Lenovo)", "Verified hardware & screen tests", "Ready to use out-of-the-box configurations"]
    },
    {
      icon: Wrench,
      title: "Expert Laptop Repairs",
      desc: "Laptop motherboard repair, screen replacement, battery/keyboard replacement, charging jack repair, aur water damage diagnosis. Certified engineers dwara fast aur reliable repairs in Etah.",
      meta: "Chip-Level Repair • No Fix No Fee Policy",
      features: ["Motherboard micro-soldering", "Genuine replacement parts", "Quick turnaround repair times"]
    },
    {
      icon: Cpu,
      title: "Hardware Upgrades",
      desc: "RAM expansion, SSD storage upgrades (SATA & NVMe), performance optimization, thermal paste application, aur cooling system cleaning, taaki aapka laptop chale super fast.",
      meta: "Crucial & WD Parts • Same-Day Service",
      features: ["Ultra-fast SSD installation", "Memory capacity expansion", "Thermal throttling diagnosis"]
    },
    {
      icon: ShieldCheck,
      title: "Quick Diagnostics",
      desc: "Instant problem detection, hardware debugging, and software conflict resolution with direct WhatsApp updates and post-repair checkups.",
      meta: "Immediate Diagnosis • WhatsApp Updates",
      features: ["Dedicated support protocols", "System security auditing", "Detailed repair estimations"]
    }
  ];

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10">
      {/* Top Heading */}
      <motion.div 
        className="mb-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex-1">
          <span className="inline-block border border-white/20 text-[#64CEFB] px-3.5 py-1 text-xs font-semibold tracking-widest uppercase mb-6 rounded-full bg-white/5 font-mono">
            SERVICE_PROTOCOL_v4.0
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold mb-6 tracking-tight">Technical Solutions</h1>
          <p className="text-white/60 max-w-2xl leading-relaxed text-sm sm:text-base">
            Classic Computers provides professional technical lifecycle management, sales of premium refurbished laptops, and complete hardware/software laptop repairing in Etah.
          </p>
        </div>
        <div className="w-full lg:w-1/2 aspect-video bg-white/5 border border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
          <img 
            src="images/laptop_repair_about.png" 
            alt="Laptop Motherboard Repair" 
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>
      </motion.div>

      {/* Services Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={{
          visible: { transition: { staggerChildren: 0.15 } }
        }}
      >
        {serviceList.map((service, index) => (
          <motion.div 
            key={index}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex flex-col justify-between group hover:border-[#64CEFB]/40 shadow-[0_0_20px_rgba(255,255,255,0.02)]"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-[#64CEFB]/10 group-hover:border-[#64CEFB]/30 transition-colors">
                <service.icon className="w-6 h-6 text-[#64CEFB]" />
              </div>
              <h3 className="text-2xl font-semibold mb-4 tracking-tight group-hover:text-[#64CEFB] transition-colors">{service.title}</h3>
              <p className="text-white/60 leading-relaxed mb-6 text-sm">
                {service.desc}
              </p>

              {/* Sub-features list */}
              <ul className="space-y-2.5 mb-8">
                {service.features.map((feat, fi) => (
                  <li key={fi} className="flex items-center gap-3 text-xs text-white/55">
                    <CheckCircle2 className="w-4 h-4 text-[#64CEFB]/70 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="text-xs text-white/40 tracking-wider font-mono border-t border-white/10 pt-4 mt-auto">
              {service.meta}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;
