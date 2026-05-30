import { useCart } from '../context/CartContext';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }} 
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#0a0a0c] border-l border-white/10 z-[70] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-xl font-bold tracking-widest uppercase flex items-center gap-2">
                <ShoppingBag size={20}/> Your Cart
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.cartId} className="flex gap-4 bg-[#121212] p-4 rounded-sm border border-white/5">
                    <img src={item.img} alt={item.title} className="w-20 h-28 object-cover bg-accent" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-white font-medium pr-4 leading-tight">{item.title}</h3>
                          <button onClick={() => removeFromCart(item.cartId)} className="text-gray-500 hover:text-white">
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-gray-400 text-sm mt-1">Size: {item.size}</p>
                        <p className="text-white font-bold mt-2">₹{item.price.toLocaleString('en-IN')}</p>
                      </div>
                      
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center border border-white/20 rounded-sm">
                          <button onClick={() => updateQuantity(item.cartId, -1)} className="p-1 px-2 text-gray-400 hover:text-white"><Minus size={14}/></button>
                          <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.cartId, 1)} className="p-1 px-2 text-gray-400 hover:text-white"><Plus size={14}/></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-[#0a0a0c]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-400 uppercase tracking-widest text-sm">Subtotal</span>
                  <span className="text-2xl font-bold">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <button className="w-full bg-white text-black py-4 font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
