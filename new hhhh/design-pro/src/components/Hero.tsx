import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import ShinyText from './ShinyText';

const Hero = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-sans selection:bg-white/30">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
        style={{ transform: 'translate3d(0, 0, 0)', backfaceVisibility: 'hidden', willChange: 'transform' }}
      >
        <source src="bg_video_60fps.mp4" type="video/mp4" />
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4" type="video/mp4" />
      </video>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col">
        <Navbar />

        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-24 pb-12">
          
          {/* Top Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16 sm:mb-24">
            <p className="text-white/80 text-sm md:text-base max-w-xl leading-relaxed">
              HP, Dell aur top brands ke refurbished laptops best price par. Sath hi Etah mein 100% reliable hardware aur software repairing service. Naye jaisi performance, aapke budget mein!
            </p>
            <div className="lg:text-right">
              <p className="text-white/80 text-sm md:text-base font-mono">
                12+ Years Serving Etah !
              </p>
            </div>
          </div>

          {/* Center Title Section */}
          <div className="flex flex-col items-center text-center space-y-6">
            <p className="text-white/80 text-xs md:text-sm uppercase tracking-[0.2em] font-mono">
              YOUR TRUSTED TECH PARTNER IN ETAH
            </p>
            
            <h1 className="flex flex-col items-center leading-[0.85] tracking-tighter">
              <span className="text-white font-medium text-5xl sm:text-7xl md:text-8xl xl:text-9xl mb-2 sm:mb-4">
                Classic
              </span>
              <span className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-semibold">
                <ShinyText text="Computers." />
              </span>
            </h1>

            <p className="text-[#64CEFB] text-lg sm:text-xl font-medium tracking-wide">
              Your Trusted Tech Hub.
            </p>

            <div className="pt-8 sm:pt-12 flex gap-4 flex-wrap justify-center">
              <Link to="/inventory" className="group relative flex items-center gap-3 bg-black hover:bg-gray-900 text-white rounded-full px-6 md:px-8 py-3 md:py-4 transition-all duration-300 overflow-hidden border border-white/10 hover:border-white/20 shadow-xl hover:shadow-2xl cursor-pointer">
                <span className="relative z-10 font-medium text-sm sm:text-base">Explore Laptops</span>
                <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link to="/contact" className="group relative flex items-center gap-3 bg-white hover:bg-gray-100 text-black rounded-full px-6 md:px-8 py-3 md:py-4 transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer">
                <span className="relative z-10 font-semibold text-sm sm:text-base">Book a Repair</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
