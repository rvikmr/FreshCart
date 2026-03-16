import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import Admin from './pages/Admin';
import { Product, CartItem, Order } from './types';

export default function App() {
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const placeOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50/50">
        <Navbar cartCount={cartCount} />
        <main className="min-h-[calc(100vh-64px)]">
          <Routes>
            <Route path="/" element={<Home onAddToCart={addToCart} />} />
            <Route path="/products" element={<Products onAddToCart={addToCart} />} />
            <Route
              path="/cart"
              element={
                <Cart
                  items={cartItems}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              }
            />
            <Route
              path="/checkout"
              element={<Checkout cartItems={cartItems} onPlaceOrder={placeOrder} />}
            />
            <Route path="/tracking/:orderId" element={<OrderTracking orders={orders} />} />
            <Route path="/admin" element={<Admin orders={orders} />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-gray-100 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">
                    F
                  </div>
                  <span className="text-lg font-bold text-gray-900">FreshCart</span>
                </div>
                <p className="text-sm text-gray-500">
                  Your daily dose of fresh groceries delivered right to your doorstep.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link to="/" className="hover:text-emerald-500">Home</Link></li>
                  <li><Link to="/products" className="hover:text-emerald-500">Products</Link></li>
                  <li><Link to="/cart" className="hover:text-emerald-500">Cart</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Categories</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link to="/products?category=Fruits" className="hover:text-emerald-500">Fruits</Link></li>
                  <li><Link to="/products?category=Vegetables" className="hover:text-emerald-500">Vegetables</Link></li>
                  <li><Link to="/products?category=Dairy" className="hover:text-emerald-500">Dairy</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Newsletter</h4>
                <p className="text-sm text-gray-500 mb-4">Subscribe to get special offers and updates.</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                  <button className="px-4 py-2 bg-emerald-500 text-white font-bold rounded-xl text-sm hover:bg-emerald-600 transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-gray-50 text-center text-xs text-gray-400">
              © 2026 FreshCart Grocery. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
