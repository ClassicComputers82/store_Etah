import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import CustomCursor from './CustomCursor';

const Layout = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="relative min-h-screen bg-black text-white font-sans selection:bg-white/30 overflow-x-hidden">
      <CustomCursor />
      {/* Global Video Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className={`w-full h-full object-cover transition-opacity duration-1000 ${isHome ? 'opacity-70' : 'opacity-30'}`}
          style={{ transform: 'translate3d(0, 0, 0)', backfaceVisibility: 'hidden', willChange: 'transform' }}
        >
          <source src="bg_video_60fps.mp4" type="video/mp4" />
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4" type="video/mp4" />
        </video>
        {/* Gradient overlay to ensure text readability on sub-pages */}
        {!isHome && <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>}
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
