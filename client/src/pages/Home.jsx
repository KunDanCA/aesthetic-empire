import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { addToCart } = useCart();
  const categories = [
    { name: 'Anime', img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80' },
    { name: 'Gaming', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80' },
    { name: 'Movies', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&q=80' },
    { name: 'Cars', img: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=600&q=80' }
  ];

  const bestSellers = [
    { id: 1, title: "Tokyo Nights (Cyberpunk)", price: 3499, img: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: "Abstract Wave", price: 2999, img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: "Vintage Mustang", price: 3999, img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: "Mountain Minimal", price: 2499, img: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534135954997-e58fbf6ea45c?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6"
          >
            CURATE YOUR <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">AESTHETIC</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
          >
            Premium 300GSM posters for the modern generation. Printed on demand, crafted for your space.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to="/shop" className="bg-white text-black px-8 py-4 font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors">
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">SHOP BY VIBE</h2>
          <Link to="/shop" className="text-sm uppercase tracking-widest text-gray-400 hover:text-white border-b border-gray-600 hover:border-white pb-1 transition-all">View All</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Link to={`/shop?category=${cat.name.toLowerCase()}`} key={i} className="group relative h-96 overflow-hidden bg-accent block">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:opacity-60 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <h3 className="text-2xl font-bold text-white tracking-widest uppercase group-hover:translate-x-2 transition-transform">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Custom Poster CTA */}
      <section className="py-24 bg-[#0a0a0c] border-y border-white/5 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
           <img src="https://images.unsplash.com/photo-1542621334-a2542d773e7f?auto=format&fit=crop&w=1200&q=80" alt="Studio" className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">BRING YOUR VISION TO LIFE</h2>
            <p className="text-gray-400 text-lg mb-8">
              Upload your own designs, photography, or artwork. We'll print it on our premium 300GSM matte paper and ship it directly to your door.
            </p>
            <Link to="/custom" className="inline-block border border-white text-white px-8 py-4 font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
              Create Custom Poster
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">BEST SELLERS</h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-accent mb-4">
                <Link to={`/product/${item.id}`}>
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="absolute bottom-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform bg-black/80 backdrop-blur-sm">
                   <button 
                     onClick={() => addToCart(item, 'A4', item.price)}
                     className="w-full bg-white text-black py-3 text-sm font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors"
                   >
                     Quick Add
                   </button>
                </div>
              </div>
              <Link to={`/product/${item.id}`}>
                <h3 className="text-lg font-medium text-white mb-1 group-hover:text-gray-300 transition-colors">{item.title}</h3>
              </Link>
              <p className="text-gray-400">₹{item.price.toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
