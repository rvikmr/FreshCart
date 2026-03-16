import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CartItem, Order } from '../types';

interface CheckoutProps {
  cartItems: CartItem[];
  onPlaceOrder: (order: Order) => void;
}

export default function Checkout({ cartItems, onPlaceOrder }: CheckoutProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    address: '',
    city: '',
    zip: '',
    payment: 'card',
    timeslot: 'morning'
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: cartItems,
      total,
      status: 'Processing',
      address: `${formData.address}, ${formData.city} ${formData.zip}`,
      timestamp: Date.now()
    };
    onPlaceOrder(newOrder);
    navigate(`/tracking/${newOrder.id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Address */}
          <section className="bg-white p-6 rounded-3xl border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                <MapPin size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Delivery Address</h2>
            </div>
            <div className="grid gap-4">
              <input
                required
                type="text"
                placeholder="Street Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
                <input
                  required
                  type="text"
                  placeholder="ZIP Code"
                  value={formData.zip}
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>
          </section>

          {/* Delivery Time */}
          <section className="bg-white p-6 rounded-3xl border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                <Clock size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Delivery Time Slot</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: 'morning', label: 'Morning', time: '8:00 AM - 12:00 PM' },
                { id: 'afternoon', label: 'Afternoon', time: '12:00 PM - 4:00 PM' },
                { id: 'evening', label: 'Evening', time: '4:00 PM - 8:00 PM' },
              ].map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, timeslot: slot.id })}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    formData.timeslot === slot.id
                      ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-white border-gray-100 hover:border-emerald-200'
                  }`}
                >
                  <div className="font-bold text-gray-900 mb-1">{slot.label}</div>
                  <div className="text-xs text-gray-500">{slot.time}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white p-6 rounded-3xl border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
                <CreditCard size={20} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
            </div>
            <div className="space-y-3">
              {[
                { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
                { id: 'cash', label: 'Cash on Delivery', icon: '💵' },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, payment: method.id })}
                  className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all ${
                    formData.payment === method.id
                      ? 'bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500'
                      : 'bg-white border-gray-100 hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{method.icon}</span>
                    <span className="font-bold text-gray-900">{method.label}</span>
                  </div>
                  {formData.payment === method.id && <CheckCircle2 className="text-emerald-500" size={20} />}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.name} <span className="text-gray-400">x{item.quantity}</span>
                  </span>
                  <span className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="font-semibold text-gray-900">
                  {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-emerald-600">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-6 flex items-center justify-center px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-200 group"
            >
              Place Order
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
