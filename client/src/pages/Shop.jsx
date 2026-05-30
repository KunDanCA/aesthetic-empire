import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Shop() {
  const { addToCart } = useCart();
  const products = [
    { id: 1, title: "Tokyo Nights", price: 3499, img: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=600&q=80', cat: 'anime' },
    { id: 2, title: "Abstract Wave", price: 2999, img: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=600&q=80', cat: 'abstract' },
    { id: 3, title: "Vintage Mustang", price: 3999, img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80', cat: 'cars' },
    { id: 4, title: "Mountain Minimal", price: 2499, img: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=600&q=80', cat: 'nature' },
    { id: 5, title: "Neon Cityscape", price: 4499, img: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=600&q=80', cat: 'gaming' },
    { id: 6, title: "Deep Ocean", price: 3199, img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600&q=80', cat: 'abstract' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter mb-2">ALL POSTERS</h1>
          <p className="text-gray-400">Showing {products.length} results</p>
        </div>
        
        <div className="flex gap-4 mt-6 md:mt-0">
          <select className="bg-transparent border border-white/20 text-white px-4 py-2 focus:outline-none">
            <option value="featured">Sort by: Featured</option>
            <option value="new">Sort by: Newest</option>
            <option value="price_asc">Sort by: Price (Low to High)</option>
            <option value="price_desc">Sort by: Price (High to Low)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden bg-accent mb-4">
              <Link to={`/product/${item.id}`}>
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 text-xs font-bold uppercase tracking-widest text-white border border-white/10 rounded-full">
                 {item.cat}
              </div>
              <div className="absolute bottom-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform bg-black/80 backdrop-blur-sm">
                 <button 
                   onClick={() => addToCart(item, 'A4', item.price)}
                   className="w-full bg-white text-black py-3 text-sm font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors"
                 >
                   Quick Add
                 </button>
              </div>
            </div>
            <div className="flex justify-between items-start">
               <div>
                 <Link to={`/product/${item.id}`}>
                   <h3 className="text-lg font-medium text-white mb-1 group-hover:text-gray-300 transition-colors">{item.title}</h3>
                 </Link>
                 <p className="text-gray-400">₹{item.price.toLocaleString('en-IN')}</p>
               </div>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
