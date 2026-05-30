import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="md:col-span-1">
            <h2 className="text-2xl font-bold tracking-[0.2em] text-white mb-4">AESTHETIC EMPIRE</h2>
            <p className="text-gray-400 text-sm mb-6">
              Premium posters for the modern generation. Elevate your space with our curated collection of aesthetic wall art.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Shop</h3>
            <ul className="space-y-3">
              <li><Link to="/shop?cat=anime" className="text-gray-400 hover:text-white transition-colors text-sm">Anime Collection</Link></li>
              <li><Link to="/shop?cat=gaming" className="text-gray-400 hover:text-white transition-colors text-sm">Gaming Setup</Link></li>
              <li><Link to="/shop?cat=movies" className="text-gray-400 hover:text-white transition-colors text-sm">Movies & Pop Culture</Link></li>
              <li><Link to="/shop?cat=cars" className="text-gray-400 hover:text-white transition-colors text-sm">Cars & Racing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/track" className="text-gray-400 hover:text-white transition-colors text-sm">Track Order</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/returns" className="text-gray-400 hover:text-white transition-colors text-sm">Returns & Refunds</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-[#121212] border border-white/20 text-white px-4 py-2 w-full focus:outline-none focus:border-white transition-colors"
              />
              <button className="bg-white text-black px-4 py-2 font-semibold hover:bg-gray-200 transition-colors">
                JOIN
              </button>
            </div>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Aesthetic Empire. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-gray-500 text-sm">100% Secure Payments by Razorpay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
