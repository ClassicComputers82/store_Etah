import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getInventory } from '../data/inventory';
import type { InventoryItem } from '../data/inventory';

const Inventory = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);

  useEffect(() => {
    setInventory(getInventory());
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10">
      <motion.div 
        className="mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-semibold mb-4 tracking-tight">Inventory</h1>
        <p className="text-white/60 max-w-2xl leading-relaxed">
          Explore our premium catalog of high-performance refurbished laptops. Real-time availability and technical specs.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        {inventory.map(item => (
          <motion.div 
            key={item.id} 
            className="group border border-white/10 rounded-2xl p-4 bg-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            variants={{
              hidden: { opacity: 0, y: 30, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, type: 'spring', stiffness: 100 } }
            }}
          >
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-black/50">
              <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" />
              <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/20 uppercase tracking-widest text-white/80">
                {item.badge}
              </div>
            </div>
            
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold tracking-tight">{item.name}</h3>
              <span className="text-[#64CEFB] font-medium">{item.price}</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-white/40 mb-6">{item.category}</p>
            
            <div className="space-y-3 mb-8">
              {item.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-white/60">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#64CEFB]/50"></div>
                  {spec}
                </div>
              ))}
            </div>

            <Link to={`/inventory/${item.id}`} className="w-full py-3 rounded-xl bg-white text-black font-medium text-sm hover:bg-gray-200 transition-colors flex items-center justify-center">
              VIEW DETAILS
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Inventory;
