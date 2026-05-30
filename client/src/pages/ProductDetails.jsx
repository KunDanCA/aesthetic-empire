import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // Dummy product data for now
  const product = {
    id: parseInt(id) || 1,
    title: "Tokyo Nights (Cyberpunk)",
    description: "Immerse yourself in the neon glow of futuristic Tokyo. This cyberpunk-inspired piece captures the essence of a city that never sleeps, with rain-slicked streets reflecting vibrant hues of pink and blue.",
    basePrice: 3499,
    img: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=800&q=80',
    cat: 'anime',
    rating: 4.8,
    reviews: 124
  };

  const sizes = [
    { label: 'A6 (10x15 cm)', multiplier: 0.5 },
    { label: 'A5 (15x21 cm)', multiplier: 0.75 },
    { label: 'A4 (21x30 cm)', multiplier: 1 },
    { label: 'A3 (30x42 cm)', multiplier: 1.5 }
  ];

  const [selectedSize, setSelectedSize] = useState(sizes[2]); // Default A4
  const currentPrice = product.basePrice * selectedSize.multiplier;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 uppercase tracking-widest">
        <Link to="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
        <ChevronRight size={14} />
        <span className="text-white">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-accent aspect-[3/4] relative"
        >
          <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-2 flex items-center gap-2 text-yellow-500">
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" className="opacity-50" />
            <span className="text-gray-400 text-sm ml-2">({product.reviews} reviews)</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">{product.title}</h1>
          <p className="text-2xl text-white mb-8">₹{currentPrice.toLocaleString('en-IN')}</p>
          
          <p className="text-gray-400 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4">Select Size</h3>
            <div className="grid grid-cols-2 gap-4">
              {sizes.map(size => (
                <button
                  key={size.label}
                  onClick={() => setSelectedSize(size)}
                  className={`border py-3 px-4 text-sm font-medium transition-colors ${
                    selectedSize.label === size.label 
                      ? 'border-white bg-white text-black' 
                      : 'border-white/20 text-gray-300 hover:border-white'
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => addToCart(product, selectedSize.label.split(' ')[0], currentPrice)}
            className="w-full bg-white text-black py-4 font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors mb-4"
          >
            Add To Cart
          </button>
          
          <div className="text-sm text-gray-500 space-y-2 mt-4">
            <p>✓ Premium 300GSM Matte Paper</p>
            <p>✓ Printed on demand</p>
            <p>✓ Ships within 24-48 hours</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
