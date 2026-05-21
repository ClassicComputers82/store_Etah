import { motion } from 'framer-motion';

interface ShinyTextProps {
  text: string;
}

const ShinyText = ({ text }: ShinyTextProps) => {
  return (
    <motion.div
      className="inline-block relative overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(100deg, #64CEFB 0%, #ffffff 50%, #64CEFB 100%)',
        backgroundSize: '200% auto',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
      }}
      animate={{
        backgroundPosition: ['200% center', '-200% center'],
      }}
      transition={{
        duration: 3,
        ease: 'linear',
        repeat: Infinity,
      }}
    >
      {text}
    </motion.div>
  );
};

export default ShinyText;
