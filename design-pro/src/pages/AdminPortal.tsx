import { useState, useEffect } from 'react';
import { Lock, Unlock, LayoutDashboard, Package, Users, DollarSign, Plus, Edit2, Trash2, LogOut, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getInventory, saveInventory } from '../data/inventory';
import type { InventoryItem } from '../data/inventory';

const AdminPortal = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<Partial<InventoryItem>>({});

  useEffect(() => {
    setInventory(getInventory());
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'classic') {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPassword('');
    }
  };

  const handleDelete = (id: string | number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const updated = inventory.filter(item => String(item.id) !== String(id));
      setInventory(updated);
      saveInventory(updated);
    }
  };

  const openModal = (item: InventoryItem | null = null) => {
    setEditingItem(item);
    if (item) {
      setFormData(item);
    } else {
      setFormData({
        name: '',
        price: '',
        oldPrice: '',
        category: '',
        specs: [],
        badge: '',
        img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop',
        description: '',
        features: []
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let updatedInventory;
    
    // Ensure both img and image paths are updated together
    const finalImg = formData.img || formData.image || '';
    const finalSpecs = Array.isArray(formData.specs) 
      ? formData.specs 
      : typeof formData.specs === 'string' 
        ? (formData.specs as string).split('/').map(s => s.trim()).filter(Boolean)
        : [];
        
    const parsedFeatures = Array.isArray(formData.features)
      ? formData.features
      : typeof formData.features === 'string'
        ? (formData.features as string).split('/').map(s => s.trim()).filter(Boolean)
        : [];
        
    const finalFeatures = parsedFeatures.length > 0 ? parsedFeatures : finalSpecs;

    const updatedFormData = {
      ...formData,
      img: finalImg,
      image: finalImg,
      specs: finalSpecs,
      features: finalFeatures
    } as InventoryItem;
    
    if (editingItem) {
      updatedInventory = inventory.map(item => 
        String(item.id) === String(editingItem.id) ? { ...item, ...updatedFormData } : item
      );
    } else {
      // Generate ID matching static portal format (prod-currentTime)
      const newId = 'prod-' + Date.now();
      const newItem = { 
        ...updatedFormData, 
        id: newId
      } as InventoryItem;
      updatedInventory = [...inventory, newItem];
    }
    
    setInventory(updatedInventory);
    saveInventory(updatedInventory);
    setIsModalOpen(false);
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10">
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div 
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex items-center justify-center min-h-[60vh]"
          >
            <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-[#64CEFB]/50 blur-md"></div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#64CEFB]/10 blur-3xl rounded-full"></div>

              <div className="flex justify-center mb-8">
                <div className="w-16 h-16 rounded-full bg-black/50 border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(100,206,251,0.2)]">
                  <Lock className="w-8 h-8 text-[#64CEFB]" />
                </div>
              </div>
              
              <h1 className="text-3xl font-semibold text-center mb-2 tracking-tight">Admin Gateway</h1>
              <p className="text-white/40 text-center text-xs mb-8 uppercase tracking-widest font-mono">Restricted Access</p>
              
              <form onSubmit={handleLogin} className="space-y-6 relative z-10">
                <div>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Authorization Code" 
                    className={`w-full bg-black/50 border ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500' : 'border-white/20 focus:border-[#64CEFB] focus:ring-1 focus:ring-[#64CEFB]'} rounded-xl px-4 py-4 text-center text-white placeholder-white/30 focus:outline-none transition-all duration-300 tracking-widest text-sm sm:text-base`} 
                    autoFocus
                  />
                  {error && <p className="text-red-400 text-xs text-center mt-3 tracking-widest uppercase font-mono">Access Denied</p>}
                </div>
                <button type="submit" className="w-full bg-white hover:bg-gray-200 text-black font-semibold rounded-xl px-4 py-4 transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] cursor-pointer text-sm sm:text-base">
                  <Unlock className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  AUTHENTICATE
                </button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <LayoutDashboard className="w-6 h-6 text-[#64CEFB]" />
                  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight font-sans">Command Center</h1>
                </div>
                <p className="text-white/60 tracking-wider text-xs uppercase font-mono">Admin Operations Dashboard</p>
              </div>
              <button 
                onClick={() => setIsAuthenticated(false)}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg transition-colors text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Terminate Session
              </button>
            </div>

            {/* Statistics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                { label: 'Total Inventory', value: inventory.length.toString(), icon: Package, color: 'text-blue-400' },
                { label: 'Active Partners', value: '342', icon: Users, color: 'text-green-400' },
                { label: 'Monthly Revenue', value: '$845.2K', icon: DollarSign, color: 'text-purple-400' },
                { label: 'Pending Orders', value: '18', icon: LayoutDashboard, color: 'text-orange-400' },
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <p className="text-white/40 text-xs tracking-wider uppercase mb-1 font-mono">{stat.label}</p>
                  <h3 className="text-3xl font-semibold">{stat.value}</h3>
                </div>
              ))}
            </div>

            {/* Database Container */}
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm shadow-xl">
              <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/2">
                <h2 className="text-xl font-medium flex items-center gap-2">
                  <Package className="w-5 h-5 text-[#64CEFB]" /> Inventory Database
                </h2>
                <button 
                  onClick={() => openModal(null)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-[#64CEFB] hover:bg-white text-black font-semibold rounded-lg transition-colors text-xs uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Product
                </button>
              </div>
              
              {/* Desktop view: Spreadsheet Table */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-black/40 text-white/40 text-xs uppercase tracking-widest border-b border-white/10">
                      <th className="px-6 py-4 font-medium font-mono">ID</th>
                      <th className="px-6 py-4 font-medium">Product Name</th>
                      <th className="px-6 py-4 font-medium">Category</th>
                      <th className="px-6 py-4 font-medium">Price</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {inventory.map((item) => (
                      <tr key={item.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-white/40 font-mono text-sm">#{item.id ? item.id.toString() : ''}</td>
                        <td className="px-6 py-4 font-medium flex items-center gap-3">
                          <img src={item.img || item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-black" />
                          {item.name}
                        </td>
                        <td className="px-6 py-4 text-white/70 text-sm">{item.category}</td>
                        <td className="px-6 py-4 font-mono text-[#64CEFB]">
                          <div>{item.price}</div>
                          {item.oldPrice && <div className="text-xs text-white/40 line-through">{item.oldPrice}</div>}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs font-medium tracking-wide">
                            {item.badge}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button 
                              onClick={() => openModal(item)}
                              className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors cursor-pointer"
                              title="Edit Item"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDelete(item.id)}
                              className="p-2 hover:bg-red-500/10 rounded-lg text-white/60 hover:text-red-400 transition-colors cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile View: Dynamic Card List */}
              <div className="block sm:hidden divide-y divide-white/5">
                {inventory.map((item) => (
                  <div key={item.id} className="p-5 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={item.img || item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-black shadow-inner" />
                      <div className="flex-1 min-w-0">
                        <span className="text-white/40 font-mono text-xs block">#{item.id ? item.id.toString() : ''}</span>
                        <h4 className="font-semibold text-white truncate text-sm sm:text-base">{item.name}</h4>
                        <span className="text-xs text-white/50">{item.category}</span>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center bg-black/25 p-3 rounded-xl border border-white/5">
                      <div>
                        <span className="text-[10px] text-white/30 block font-mono">PRICE</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[#64CEFB] font-semibold text-sm">{item.price}</span>
                          {item.oldPrice && <span className="text-xs text-white/40 line-through font-mono">{item.oldPrice}</span>}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] text-white/30 block font-mono text-right">STATUS</span>
                        <span className="px-2.5 py-0.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-xs font-medium tracking-wide">
                          {item.badge}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-end gap-3 mt-1 pt-3 border-t border-white/5">
                      <button 
                        onClick={() => openModal(item)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-semibold border border-white/10 transition-colors cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-[#64CEFB]" />
                        EDIT
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-red-500/5 hover:bg-red-500/10 text-red-400 rounded-xl text-xs font-semibold border border-red-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        DELETE
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
            <div className="p-5 sm:p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h2 className="text-xl font-medium">{editingItem ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-white/40 hover:text-white transition-colors cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-5 sm:p-6 overflow-y-auto flex-1">
              <form id="productForm" onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Product Name</label>
                    <input required type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Category</label>
                    <input required type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Price</label>
                    <input required type="text" value={formData.price || ''} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Old Price (Optional)</label>
                    <input type="text" value={formData.oldPrice || ''} onChange={e => setFormData({...formData, oldPrice: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" placeholder="e.g. ₹25,500" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Badge Status</label>
                    <input required type="text" value={formData.badge || ''} onChange={e => setFormData({...formData, badge: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Image URL</label>
                  <input required type="text" value={formData.img || ''} onChange={e => setFormData({...formData, img: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Key Specs (separated by /)</label>
                  <input 
                    type="text" 
                    value={Array.isArray(formData.specs) ? formData.specs.join(' / ') : formData.specs || ''} 
                    onChange={e => setFormData({...formData, specs: e.target.value.split('/').map(s => s.trim()).filter(Boolean)})} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" 
                    placeholder="e.g. i5 / 8GB / 256GB"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Key Features (separated by /)</label>
                  <input 
                    type="text" 
                    value={Array.isArray(formData.features) ? formData.features.join(' / ') : formData.features || ''} 
                    onChange={e => setFormData({...formData, features: e.target.value.split('/').map(s => s.trim()).filter(Boolean)})} 
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]" 
                    placeholder="e.g. Full HD IPS Display / Backlit Keyboard"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-white/40 mb-2 font-mono">Description</label>
                  <textarea required rows={3} value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm sm:text-base focus:outline-none focus:border-[#64CEFB]"></textarea>
                </div>
              </form>
            </div>

            <div className="p-5 sm:p-6 border-t border-white/10 bg-white/5 flex justify-end gap-4">
              <button onClick={() => setIsModalOpen(false)} className="px-5 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-colors font-semibold text-xs tracking-wide uppercase cursor-pointer">
                Cancel
              </button>
              <button type="submit" form="productForm" className="px-5 py-3 rounded-xl bg-[#64CEFB] text-black hover:bg-white transition-colors font-semibold text-xs tracking-wide uppercase shadow-[0_0_15px_rgba(100,206,251,0.2)] cursor-pointer">
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPortal;
