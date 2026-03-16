import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Bananas',
    price: 0.99,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&q=80&w=400',
    description: 'Fresh organic bananas from local farms.',
    stock: 50
  },
  {
    id: '2',
    name: 'Red Bell Pepper',
    price: 1.50,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1563513307168-a056234256df?auto=format&fit=crop&q=80&w=400',
    description: 'Crisp and sweet red bell peppers.',
    stock: 30
  },
  {
    id: '3',
    name: 'Whole Milk',
    price: 3.49,
    category: 'Dairy',
    image: 'https://images.unsplash.com/photo-1563636619-e9107da5a163?auto=format&fit=crop&q=80&w=400',
    description: 'Farm fresh whole milk, 1 gallon.',
    stock: 20
  },
  {
    id: '4',
    name: 'Potato Chips',
    price: 2.99,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=400',
    description: 'Classic salted potato chips.',
    stock: 100
  },
  {
    id: '5',
    name: 'Avocado',
    price: 1.99,
    category: 'Fruits',
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=400',
    description: 'Creamy Hass avocados.',
    stock: 40
  },
  {
    id: '6',
    name: 'Broccoli',
    price: 2.49,
    category: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&q=80&w=400',
    description: 'Fresh green broccoli florets.',
    stock: 25
  },
  {
    id: '7',
    name: 'Greek Yogurt',
    price: 1.25,
    category: 'Dairy',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=400',
    description: 'High protein plain Greek yogurt.',
    stock: 60
  },
  {
    id: '8',
    name: 'Mixed Nuts',
    price: 5.99,
    category: 'Snacks',
    image: 'https://images.unsplash.com/photo-1536591376356-9b77bb42f912?auto=format&fit=crop&q=80&w=400',
    description: 'Premium roasted mixed nuts.',
    stock: 15
  }
];

export const CATEGORIES = [
  { name: 'Fruits', icon: '🍎', color: 'bg-red-100 text-red-600' },
  { name: 'Vegetables', icon: '🥦', color: 'bg-green-100 text-green-600' },
  { name: 'Dairy', icon: '🥛', color: 'bg-blue-100 text-blue-600' },
  { name: 'Snacks', icon: '🥨', color: 'bg-yellow-100 text-yellow-600' },
  { name: 'Bakery', icon: '🍞', color: 'bg-orange-100 text-orange-600' },
  { name: 'Beverages', icon: '🥤', color: 'bg-purple-100 text-purple-600' }
];
