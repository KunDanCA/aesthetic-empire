import { Link } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex items-center gap-6">
            <button className="text-white hover:text-gray-300 md:hidden">
              <Menu size={24} />
            </button>
            <div className="hidden md:flex gap-8">
              <Link to="/shop" className="text-sm uppercase tracking-widest hover:text-gray-400 transition-colors">Shop</Link>
              <Link to="/custom" className="text-sm uppercase tracking-widest hover:text-gray-400 transition-colors">Custom</Link>
            </div>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center">
            <Link to="/" className="text-2xl font-bold tracking-[0.2em] text-white">
              AESTHETIC EMPIRE
            </Link>
          </div>

          <div className="flex items-center gap-6">
            <button className="text-white hover:text-gray-400 transition-colors">
              <Search size={20} />
            </button>
            <Link to="/account" className="text-white hover:text-gray-400 transition-colors hidden sm:block">
              <User size={20} />
            </Link>
            <button onClick={() => setIsCartOpen(true)} className="text-white hover:text-gray-400 transition-colors relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          
        </div>
      </div>
    </nav>
  );
}
