export interface InventoryItem {
  id: string | number;
  name: string;
  price: string;
  category: string;
  specs: string[];
  badge: string;
  img: string;
  image?: string;
  description: string;
  features: string[];
  oldPrice?: string;
}

export const defaultInventoryData: InventoryItem[] = [
  {
    id: 'flagship-1',
    name: 'HP EliteBook 840 G5',
    price: '₹23,500',
    oldPrice: '₹25,500',
    category: 'Business Laptops',
    specs: ['Intel Core i5 (8th Gen)', '8GB RAM', '256GB SSD', 'Ultra Slim Metal Body'],
    badge: 'Premium Refurbished',
    img: 'images/hp_elitebook_840_g5_1.jpg',
    image: 'images/hp_elitebook_840_g5_1.jpg',
    description: 'The HP EliteBook 840 G5 is designed for modern professionals who demand high performance and premium design. This beautifully crafted, highly secure, and manageable PC offers powerful collaboration tools, keeping you productive on the go or at the office.',
    features: [
      'Crystal-clear Full HD display with anti-glare technology',
      'Advanced enterprise security features including HP Sure Start',
      'Premium aluminum chassis that withstands rigorous MIL-STD 810G testing',
      'Bang & Olufsen tuned audio for exceptional conference calls'
    ]
  },
  {
    id: 'prod-dell-5420',
    name: 'Dell Latitude 5420',
    price: '₹24,000',
    oldPrice: '₹27,000',
    category: 'Business Laptops',
    specs: ['Intel Core i5 (11th Gen)', '8GB RAM', '256GB SSD', 'Solid Silver Body'],
    badge: 'Neat & Clean',
    img: 'images/dell_latitude_5420_1.jpg',
    image: 'images/dell_latitude_5420_1.jpg',
    description: 'Classic Computers par available hai Dell Latitude 5420, jo ek solid aur premium silver body ke sath aata hai. Agar aapko fast processing, smooth multitasking aur reliable battery backup chahiye, toh ye latest 11th Generation laptop aapke liye ek perfect aur budget-friendly choice hai.',
    features: [
      'Intel Core i5 (11th Gen) processor',
      '8GB RAM and 256GB SSD storage',
      'Solid silver premium metal body design',
      'Reliable battery backup and fast processing speed'
    ]
  },
  {
    id: 'prod-1',
    name: 'VALKYRIE-G9',
    price: '$2,499.00',
    category: 'Gaming Laptops',
    specs: ['RTX 4090', '32GB RAM', 'i9-13980HX Processor', '17.3" 240Hz QHD Display'],
    badge: 'In Stock',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjHjqceMPipfyVjbO8aFlMtiULv0jxfDy2pyWxs24TQfR4IVD4xtSxy8FaHG_lbqEuTt83QMOVXIwh6TOf1Dl__wS7KqYNd7yyjI8G6LQnk09TSjPhrnv8XXz13Qjl5LyPiZXPoyNSa7gosNd_ukoTZorx2KU4Gkv6itjkcM4DsZyl6tJxsYvF4Emi4DhyscSQALFJe3zj0nQsHkx2F6wKVXqMeo50kUYuu-0Wrtlw3RnDlrDUKVpZz0Jv8G5FyoMLrLjp3ILEihE',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjHjqceMPipfyVjbO8aFlMtiULv0jxfDy2pyWxs24TQfR4IVD4xtSxy8FaHG_lbqEuTt83QMOVXIwh6TOf1Dl__wS7KqYNd7yyjI8G6LQnk09TSjPhrnv8XXz13Qjl5LyPiZXPoyNSa7gosNd_ukoTZorx2KU4Gkv6itjkcM4DsZyl6tJxsYvF4Emi4DhyscSQALFJe3zj0nQsHkx2F6wKVXqMeo50kUYuu-0Wrtlw3RnDlrDUKVpZz0Jv8G5FyoMLrLjp3ILEihE',
    description: 'Unleash absolute gaming dominance with the VALKYRIE-G9. Engineered with desktop-grade silicon in a portable chassis, this machine shreds through the most demanding AAA titles at maximum settings without breaking a sweat. Perfect for hardcore gamers and creative professionals alike.',
    features: [
      'NVIDIA GeForce RTX 4090 with vapor chamber cooling',
      '17.3-inch QHD 240Hz panel with 3ms response time',
      'Per-key RGB mechanical keyboard',
      'Dual PCIe Gen4 NVMe SSD slots for unlimited storage expansion'
    ]
  },
  {
    id: 'prod-2',
    name: 'ZENITH X1',
    price: '$1,850.00',
    category: 'Business Laptops',
    specs: ['Enterprise Security Suite', '22 Hour Runtime', '1.1kg Carbon Chassis'],
    badge: 'Enterprise',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAa_mGSNZv4WQ8E9vUQnoSzWSnNtiniOqSivU3jex6RfGxqHFI9RdEZFafzHVJmdy2WxRwffeRmBPKN9JEcQXzxd-uH5VDAmN2GxsI0cVsu-jBszxsOFDqQjnmigDyyEWm1V3Gm0NopQoQ6GK2P7QdpaeFHbHoatnzxXcYZxN8dgYV_ZpPbEuDUSHJHLSFgUUA1O7X723vcVkENSE1wRzdbO_8oxfCKkYffni5F8uFqm-lxFOUA4uxzhn2r2jUnG-vQT5b9eR-od1E',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAa_mGSNZv4WQ8E9vUQnoSzWSnNtiniOqSivU3jex6RfGxqHFI9RdEZFafzHVJmdy2WxRwffeRmBPKN9JEcQXzxd-uH5VDAmN2GxsI0cVsu-jBszxsOFDqQjnmigDyyEWm1V3Gm0NopQoQ6GK2P7QdpaeFHbHoatnzxXcYZxN8dgYV_ZpPbEuDUSHJHLSFgUUA1O7X723vcVkENSE1wRzdbO_8oxfCKkYffni5F8uFqm-lxFOUA4uxzhn2r2jUnG-vQT5b9eR-od1E',
    description: 'The ZENITH X1 redefines corporate mobility. Weighing just 1.1kg thanks to its aerospace-grade carbon fiber construction, it delivers an unprecedented 22 hours of battery life. Equipped with a proprietary hardware security module, your corporate data remains impenetrable.',
    features: [
      'Aerospace-grade carbon fiber construction (1.1kg)',
      'Up to 22 hours of continuous battery life',
      'Integrated privacy screen and physical webcam shutter',
      'Proprietary hardware encryption module for maximum data security'
    ]
  },
  {
    id: 'prod-3',
    name: 'NEXUS BOOK',
    price: '$999.00',
    category: 'Student Laptops',
    specs: ['Silent Mechanical Keys', '1TB Cloud Integration', 'High-Efficiency Chip'],
    badge: 'Education',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJxKx4bgxV17NJHfW7wAUtUYfXI2UjmvWKyJ7sv17wCui-_Rzvb6lXcPGc1Jv3vjZf2TS4PlrDm_U-sYVfETlIVMnKY2UUc5iGk0p8A_m82MZjQlvDKHhk8HDe-UNFt63Y5MfuTJQ9c3WmpHNfMf88oZt5rZ6ogTwErAmonU4dfmURBubVLLWcbowv1IiaiAq1Y9OugjIaM7iT_3RGjDu0JhyK3WBit9R90_gw-52GUOtuzMjAQlNMFGtZ2yjGx4M3JGvGbPb7lQ0',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJxKx4bgxV17NJHfW7wAUtUYfXI2UjmvWKyJ7sv17wCui-_Rzvb6lXcPGc1Jv3vjZf2TS4PlrDm_U-sYVfETlIVMnKY2UUc5iGk0p8A_m82MZjQlvDKHhk8HDe-UNFt63Y5MfuTJQ9c3WmpHNfMf88oZt5rZ6ogTwErAmonU4dfmURBubVLLWcbowv1IiaiAq1Y9OugjIaM7iT_3RGjDu0JhyK3WBit9R90_gw-52GUOtuzMjAQlNMFGtZ2yjGx4M3JGvGbPb7lQ0',
    description: 'A modern, minimalist student laptop with a clean white and silver design shown in a bright, modern learning environment. Perfectly tuned for research, essay writing, and cloud collaboration.',
    features: [
      'Silent Mechanical Keys for quiet typing',
      '1TB Cloud Integration for seamless storage',
      'High-Efficiency Chip for long battery life',
      'Elegant, light construction'
    ]
  },
  {
    id: 'prod-4',
    name: 'APEX CORE MK.1',
    price: '$199.00',
    category: 'Accessories',
    specs: ['0.1ms Response Time', 'ARGB Custom Sync', 'Optical Switches'],
    badge: 'Accessory',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVdK5V_hF0JlRgockgzpeX4gngwFDFg3nsWiqPyVmw35XRDfLI0UEDPGchM38L4lopAAGI9lI7vSf1gqnoCPxq3szTyWQZbAZ9nzNhWHF72zqGqAAFXhz91fWUEWRUvpkcdXoQqHODcroqBDEDPSnwbyob0bipV-zRqnd3T-CX4RjWDsLB1JgsS30XhX-F6AeyajnkjT89jDhTICd8lNpwej6aoktv0gMSMBWn7OFELPcCC2XO_FUBQXfSOJnWlhKk4m3pQnge5Us',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVdK5V_hF0JlRgockgzpeX4gngwFDFg3nsWiqPyVmw35XRDfLI0UEDPGchM38L4lopAAGI9lI7vSf1gqnoCPxq3szTyWQZbAZ9nzNhWHF72zqGqAAFXhz91fWUEWRUvpkcdXoQqHODcroqBDEDPSnwbyob0bipV-zRqnd3T-CX4RjWDsLB1JgsS30XhX-F6AeyajnkjT89jDhTICd8lNpwej6aoktv0gMSMBWn7OFELPcCC2XO_FUBQXfSOJnWlhKk4m3pQnge5Us',
    description: 'A macro shot of a high-performance mechanical gaming keyboard with semi-transparent keycaps. Engineered with aerospace-grade aluminum plate and custom hot-swappable linear switches.',
    features: [
      '0.1ms response speed for precision gaming',
      'ARGB lighting with synchronizable software options',
      'Optical switch layout for robust keystroke lifetimes'
    ]
  },
  {
    id: 'prod-5',
    name: 'TITAN PRO 16',
    price: '$3,200.00',
    category: 'Creative Laptops',
    specs: ['8K Video Encode Ready', '64GB DDR5 Memory', 'RT Core Optimized'],
    badge: 'Workstation',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGuQFKcygLZvQNeKmtHgwyEr0hj6RX0VNjnz0bpDj5AnVwVbCyZGRjgKLkIqJdE9zE6IGimJrGLEX9R2k4DDzu-XKCkrU_h2sgZ9fHWkm1UoV34Qw8Phr3yMXt6fPXSvesDGaTC4teGTOAStaDkOq3wa9I0VC8H7oa6PZvRbdI_SnJmcYO4uRjoWVtsqAAhRNkpcRT7qgz5_BnzfDK3GzAs49AZp9Jun4nMWTn8cmm5GtBxT-pxKcy8vt1S2BtjJZy7VpY-7SHq6Y',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGuQFKcygLZvQNeKmtHgwyEr0hj6RX0VNjnz0bpDj5AnVwVbCyZGRjgKLkIqJdE9zE6IGimJrGLEX9R2k4DDzu-XKCkrU_h2sgZ9fHWkm1UoV34Qw8Phr3yMXt6fPXSvesDGaTC4teGTOAStaDkOq3wa9I0VC8H7oa6PZvRbdI_SnJmcYO4uRjoWVtsqAAhRNkpcRT7qgz5_BnzfDK3GzAs49AZp9Jun4nMWTn8cmm5GtBxT-pxKcy8vt1S2BtjJZy7VpY-7SHq6Y',
    description: 'A powerful creative workstation laptop featured in a dark, high-tech design studio. Uncompromising desktop replacement built for professional 3D rendering, CAD, and 8K video editing.',
    features: [
      '8K hardware video rendering layout',
      '64GB DDR5 enterprise grade memory',
      'RT Core optimization for professional design software'
    ]
  },
  {
    id: 'prod-6',
    name: 'HORIZON ULTRA',
    price: '$749.00',
    category: 'Accessories',
    specs: ['49" OLED Curved Panel', '0.03ms GTG Speed', '100% DCI-P3 Color'],
    badge: 'Display',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLqSHJ6Z-zy663HmbjxRVMRsP7gtbmt-5dT51k07FP_4fOas5fo7kyX0kp371EDUtB2NLnXXbgY6HdKNzzziGj6kbGT7sI160IfK5zdKNsudGt4nmtiDH_ogsdMVQ9WcuAsBEIsRxlTrpaXa0-vBex9E6TnnYNvmIenivF_LpNlHMa9DN40BXUMFZuCSewpZCUtqxvVA0lJ7WcbbZ3Sppz_xxyGYDTczK36dJGSx4hGp6UGRvvj7n1ZHVfQLLS_xlm5dGFBehL5Yc',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLqSHJ6Z-zy663HmbjxRVMRsP7gtbmt-5dT51k07FP_4fOas5fo7kyX0kp371EDUtB2NLnXXbgY6HdKNzzziGj6kbGT7sI160IfK5zdKNsudGt4nmtiDH_ogsdMVQ9WcuAsBEIsRxlTrpaXa0-vBex9E6TnnYNvmIenivF_LpNlHMa9DN40BXUMFZuCSewpZCUtqxvVA0lJ7WcbbZ3Sppz_xxyGYDTczK36dJGSx4hGp6UGRvvj7n1ZHVfQLLS_xlm5dGFBehL5Yc',
    description: 'A wide-angle shot of an ultra-wide curved monitor displaying a starfield and nebula. Immersive 32:9 aspect ratio provides seamless panoramic workspace for financial analysts and simulation enthusiasts.',
    features: [
      'Huge 49 inch curved panoramic OLED panel',
      'Fluid 0.03ms response rate',
      'Wide gamut color with 100% DCI-P3 tuning'
    ]
  },
  {
    id: 'prod-hp-840g5-optane',
    name: 'HP EliteBook 840 G5 (Optane Edition)',
    price: '₹1,08,999',
    category: 'Business Laptops',
    specs: ['Intel Core i5 (8th Gen)', '8GB DDR4 RAM', '32GB Optane + 256GB SSD', 'Bang & Olufsen Premium Audio'],
    badge: 'New Retail Box',
    img: 'images/hp_elitebook_optane_1.png',
    image: 'images/hp_elitebook_optane_1.png',
    description: 'The HP EliteBook 840 G5 featuring Intel Optane Memory combines the speed of SSD storage with smart cache acceleration. Crafted with a premium aluminum chassis and collaboration-focused features, it is the ultimate productivity driver for modern business terminals.',
    features: [
      'High-speed 32GB Intel Optane Memory + 256GB PCIe NVMe SSD cache configuration',
      'HP Premium Collaboration Keyboard with dedicated call management controls',
      'Bang & Olufsen tuned stereo audio for professional conferencing',
      '14-inch Full HD (1920x1080) IPS anti-glare display',
      'Ultraslim aluminum design engineered to pass MIL-STD 810G military-grade tests'
    ]
  }
];

const STORAGE_KEY = 'classic_computers_inventory';

export const getInventory = (): InventoryItem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  let parsed: any[] = [];
  if (stored) {
    try {
      parsed = JSON.parse(stored);
    } catch (e) {
      console.error('Error parsing localStorage inventory:', e);
      parsed = [];
    }
  }

  // If localStorage is empty, seed it with defaultInventoryData
  if (!stored || parsed.length === 0) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultInventoryData));
    return defaultInventoryData;
  }

  // Normalize all items retrieved from localStorage to prevent UI crashes due to mixed database schema
  const normalized = parsed.map((item: any) => {
    // 1. Resolve img and image paths
    const finalImg = item.img || item.image || 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop';
    
    // 2. Resolve specs string/array format
    let specsArr: string[] = [];
    if (Array.isArray(item.specs)) {
      specsArr = item.specs;
    } else if (typeof item.specs === 'string') {
      specsArr = item.specs.split('/').map((s: string) => s.trim()).filter((s: string) => s.length > 0);
    }

    // 3. Resolve features string/array format
    let featuresArr: string[] = [];
    if (Array.isArray(item.features)) {
      featuresArr = item.features;
    } else if (typeof item.features === 'string') {
      featuresArr = [item.features];
    } else {
      featuresArr = specsArr;
    }

    return {
      ...item,
      id: item.id,
      name: item.name || '',
      price: item.price || '',
      category: item.category || '',
      specs: specsArr,
      badge: item.badge || '',
      img: finalImg,
      image: finalImg,
      description: item.description || '',
      features: featuresArr
    } as InventoryItem;
  });

  return normalized;
};

export const saveInventory = (data: InventoryItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
