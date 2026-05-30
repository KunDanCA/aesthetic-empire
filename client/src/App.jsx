import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import CartSidebar from './components/CartSidebar';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            {/* Other routes will be implemented soon */}
            <Route path="*" element={<div className="text-center py-20 text-xl text-gray-400">Page under construction</div>} />
          </Routes>
        </main>
        <Footer />
        <CartSidebar />
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;
