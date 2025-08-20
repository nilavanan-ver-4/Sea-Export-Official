import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ icon: Icon, title, description }) => {
  const handleClick = () => {
    console.log('Card clicked:', title);
    // Implement showing more information here, e.g., opening a modal
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-xl p-8 flex flex-col items-center text-center cursor-pointer"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={handleClick}
    >
      {/* Placeholder for Icon */}
      <div className="text-6xl text-secondary-purple mb-4">
        {Icon ? <Icon /> : '[Icon]'}
      </div>
      <h3 className="text-2xl font-semibold mb-2 text-primary-blue">{title}</h3>
      <p className="text-gray-700 text-base leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default Card;
