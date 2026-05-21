import { ArrowRight, ShieldCheck, Zap, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ShinyText from '../components/ShinyText';

const Showroom = () => {
  return (
    <div className="relative w-full h-auto min-h-screen overflow-x-hidden">
      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col">
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-32 pb-12">
          
          {/* Top Section */}
          <motion.div 
            className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16 sm:mb-24"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-white/80 text-sm md:text-base max-w-xl leading-relaxed">
              HP, Dell aur top brands ke refurbished laptops best price par. Sath hi Etah mein 100% reliable hardware aur software repairing service. Naye jaisi performance, aapke budget mein!
            </p>
            <div className="lg:text-right">
              <p className="text-white/80 text-sm md:text-base font-mono">
                12+ Years Serving Etah !
              </p>
            </div>
          </motion.div>

          {/* Center Title Section */}
          <div className="flex flex-col items-center text-center space-y-6">
            <motion.p 
              className="text-white/80 text-xs md:text-sm uppercase tracking-[0.2em] font-mono"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              YOUR TRUSTED TECH PARTNER IN ETAH
            </motion.p>
            
            <motion.h1 
              className="flex flex-col items-center leading-[0.85] tracking-tighter"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, type: "spring", stiffness: 50 }}
            >
              <span className="text-white font-medium text-5xl sm:text-7xl md:text-8xl xl:text-9xl mb-2 sm:mb-4">
                Classic
              </span>
              <span className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-semibold">
                <ShinyText text="Computers." />
              </span>
            </motion.h1>

            <motion.p 
              className="text-[#64CEFB] text-lg sm:text-xl font-medium tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              Your Trusted Tech Hub.
            </motion.p>

            <motion.div 
              className="pt-8 sm:pt-12 flex gap-4 flex-wrap justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Link to="/inventory" className="group relative flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full px-6 md:px-8 py-3 md:py-4 transition-all duration-300 overflow-hidden border border-white/20 hover:border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                <span className="relative z-10 font-medium text-sm sm:text-base">Explore Laptops</span>
                <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link to="/contact" className="group relative flex items-center gap-3 bg-white text-black rounded-full px-6 md:px-8 py-3 md:py-4 transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer">
                <span className="relative z-10 font-semibold text-sm sm:text-base">Book a Repair</span>
              </Link>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Feature Grid with Scroll Reveal */}
      <div className="relative z-10 bg-black/40 backdrop-blur-2xl border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.2 } }
            }}
          >
            {[
              { icon: ShieldCheck, title: "PREMIUM REFURBISHED", desc: "Har laptop rigorous quality check aur testing se gujarta hai, taki aapko mile bilkul naye jaisi performance, wo bhi aapke budget mein." },
              { icon: Zap, title: "EXPERT REPAIRING", desc: "Hardware se lekar software tak, humare experienced technicians aapke laptop ki har problem ka fast aur 100% reliable solution dete hain." },
              { icon: Server, title: "VISIT OUR STORE", desc: "Best deals aur live demo ke liye humare showroom aayen. Address: Mobile Market, Near Bus Stand, Etah. Humari priority aapki satisfaction hai." }
            ].map((feature, index) => (
              <motion.div 
                key={index} 
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300 group"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-[#64CEFB]" />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default Showroom;
