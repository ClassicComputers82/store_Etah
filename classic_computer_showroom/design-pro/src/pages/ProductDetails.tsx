import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { getInventory } from '../data/inventory';
import type { InventoryItem } from '../data/inventory';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<InventoryItem | null>(null);
  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    const inventory = getInventory();
    const found = inventory.find(item => String(item.id) === String(id));
    setProduct(found || null);
    if (found) {
      setActiveImage(found.img || found.image || '');
    }
  }, [id]);

  if (!product) {
    return (
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center relative z-10">
        <h1 className="text-3xl font-semibold mb-4 text-white">Product Not Found</h1>
        <button onClick={() => navigate('/inventory')} className="text-[#64CEFB] hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Inventory
        </button>
      </div>
    );
  }

  // Gallery images logic based on product ID
  const getGalleryImages = (item: InventoryItem): string[] => {
    const itemIdStr = String(item.id);
    if (itemIdStr === 'flagship-1') {
      return [
        'images/hp_elitebook_840_g5_1.jpg',
        'images/hp_elitebook_840_g5_2.jpg',
        'images/hp_elitebook_840_g5_3.jpg',
        'images/hp_elitebook_840_g5_4.jpg',
        'images/hp_elitebook_840_g5_5.jpg'
      ];
    }
    if (itemIdStr === 'prod-dell-5420') {
      return [
        'images/dell_latitude_5420_1.jpg',
        'images/dell_latitude_5420_2.jpg',
        'images/dell_latitude_5420_3.jpg',
        'images/dell_latitude_5420_4.jpg',
        'images/dell_latitude_5420_5.jpg'
      ];
    }
    if (itemIdStr === 'prod-hp-840g5-optane') {
      return [
        'images/hp_elitebook_optane_1.png',
        'images/hp_elitebook_optane_2.png',
        'images/hp_elitebook_optane_3.png'
      ];
    }
    return [item.img || item.image || ''];
  };

  const galleryImages = getGalleryImages(product);

  const inquireProduct = () => {
    const prodLink = `${window.location.origin}${window.location.pathname}#/inventory/${product.id}`;
    const waText = `*Classic Computers Inquiry*\n\n*Product:* ${product.name}\n*Price:* ${product.price}\n*Link:* ${prodLink}\n\nHello Classic Computers, I am interested in buying this laptop. Please share availability and delivery details.`;
    window.open(`https://wa.me/919412182786?text=${encodeURIComponent(waText)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen relative z-10">
      <Link to="/inventory" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Inventory
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image Section */}
        <div className="flex flex-col gap-4">
          <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-sm p-2">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-black/50 relative">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover opacity-90 transition-all duration-300" 
              />
              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-4 py-2 rounded-full text-xs font-medium border border-white/20 uppercase tracking-widest text-white/80">
                {product.badge}
              </div>
            </div>
          </div>

          {/* Thumbnails switcher */}
          {galleryImages.length > 1 && (
            <div className="grid grid-cols-5 gap-3">
              {galleryImages.map((imgSrc, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(imgSrc)}
                  className={`aspect-square rounded-xl overflow-hidden border bg-white/5 transition-all duration-300 hover:scale-105 ${
                    activeImage === imgSrc 
                      ? 'border-[#64CEFB] ring-2 ring-[#64CEFB]/50' 
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgSrc} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-center">
          <p className="text-[#64CEFB] text-sm uppercase tracking-widest font-medium mb-3">{product.category}</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4">
            {product.name}
          </h1>
          <p className="text-3xl font-light text-white/90 mb-8">{product.price}</p>
          
          <p className="text-white/70 leading-relaxed text-lg mb-10">
            {product.description}
          </p>

          <div className="space-y-6 mb-12">
            <h3 className="text-xl font-medium text-white border-b border-white/10 pb-2">Key Specifications</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.features && product.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70">
                  <CheckCircle2 className="w-5 h-5 text-[#64CEFB] shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button 
              onClick={inquireProduct}
              className="flex-1 bg-[#64CEFB] hover:bg-white text-black font-semibold rounded-xl px-8 py-4 transition-colors text-center shadow-[0_0_20px_rgba(100,206,251,0.2)]"
            >
              ORDER VIA WHATSAPP
            </button>
            <button 
              onClick={() => navigate('/contact', { state: { productName: product.name } })}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium rounded-xl px-8 py-4 transition-colors text-center"
            >
              CONTACT SALES
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
