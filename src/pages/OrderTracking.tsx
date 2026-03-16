import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle2, MapPin, Calendar, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { Order } from '../types';

interface TrackingProps {
  orders: Order[];
}

export default function OrderTracking({ orders }: TrackingProps) {
  const { orderId } = useParams();
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order not found</h1>
        <Link to="/" className="text-emerald-600 font-semibold hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const steps = [
    { status: 'Processing', icon: Package, color: 'text-blue-500', bg: 'bg-blue-50' },
    { status: 'Shipped', icon: Truck, color: 'text-purple-500', bg: 'bg-purple-50' },
    { status: 'Out for Delivery', icon: Truck, color: 'text-orange-500', bg: 'bg-orange-50' },
    { status: 'Delivered', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  const currentStepIndex = steps.findIndex((s) => s.status === order.status);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-emerald-600 mb-8 transition-colors">
        <ArrowLeft size={18} className="mr-2" />
        Back to Home
      </Link>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-emerald-50/30">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Order ID</p>
              <h1 className="text-2xl font-bold text-gray-900">#{order.id}</h1>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">Estimated Delivery</p>
              <p className="text-lg font-bold text-emerald-600">Today, 2:00 PM</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Progress Bar */}
          <div className="relative mb-12">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full" />
            <div
              className="absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 rounded-full transition-all duration-1000"
              style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
            />
            <div className="relative flex justify-between">
              {steps.map((step, i) => {
                const Icon = step.icon;
                const isActive = i <= currentStepIndex;
                return (
                  <div key={step.status} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all duration-500 ${
                        isActive ? 'bg-emerald-500 text-white scale-110 shadow-lg shadow-emerald-200' : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <p
                      className={`mt-3 text-[10px] font-bold uppercase tracking-wider text-center max-w-[60px] ${
                        isActive ? 'text-emerald-600' : 'text-gray-400'
                      }`}
                    >
                      {step.status}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Delivery Address</p>
                  <p className="text-sm text-gray-700 mt-1">{order.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Order Date</p>
                  <p className="text-sm text-gray-700 mt-1">{new Date(order.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl">
              <h3 className="font-bold text-gray-900 mb-3">Order Summary</h3>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span className="text-gray-600">
                      {item.name} <span className="text-gray-400">x{item.quantity}</span>
                    </span>
                    <span className="font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between font-bold text-emerald-600">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
