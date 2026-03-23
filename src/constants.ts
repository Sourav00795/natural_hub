import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  benefit: string;
  image: string;
  description: string;
  ingredients: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ashwagandha Gold',
    category: 'Adaptogens',
    price: 45,
    rating: 4.9,
    reviews: 128,
    benefit: 'Stress Relief & Focus',
    image: 'https://images.unsplash.com/photo-1611073100823-8837267191f1?auto=format&fit=crop&q=80&w=800',
    description: 'High-potency KSM-66 Ashwagandha extract for cortisol balance.',
    ingredients: ['KSM-66 Ashwagandha', 'Black Pepper Extract']
  },
  {
    id: '2',
    name: 'Moringa Supergreen',
    category: 'Superfoods',
    price: 32,
    rating: 4.8,
    reviews: 85,
    benefit: 'Immunity & Vitality',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    description: 'Organic Moringa leaf powder packed with essential vitamins.',
    ingredients: ['Organic Moringa Leaf']
  },
  {
    id: '3',
    name: 'Turmeric Curcumin+',
    category: 'Herbal',
    price: 38,
    rating: 4.7,
    reviews: 210,
    benefit: 'Joint Health & Recovery',
    image: 'https://images.unsplash.com/photo-1615485245451-247549764291?auto=format&fit=crop&q=80&w=800',
    description: 'Bio-available curcumin with ginger for anti-inflammatory support.',
    ingredients: ['Curcumin', 'Ginger', 'Piperine']
  },
  {
    id: '4',
    name: 'Zen Tea Blend',
    category: 'Teas',
    price: 24,
    rating: 4.9,
    reviews: 156,
    benefit: 'Sleep & Relaxation',
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=800',
    description: 'A soothing blend of chamomile, lavender, and valerian root.',
    ingredients: ['Chamomile', 'Lavender', 'Valerian Root']
  }
];

export const INGREDIENTS = [
  {
    name: 'Ashwagandha',
    benefit: 'Reduces stress and anxiety levels while improving focus.',
    image: 'https://images.unsplash.com/photo-1589114349454-09859f039300?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Turmeric',
    benefit: 'Powerful anti-inflammatory and antioxidant properties.',
    image: 'https://images.unsplash.com/photo-1615485245451-247549764291?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Moringa',
    benefit: 'Rich in vitamins, minerals, and amino acids for energy.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Shatavari',
    benefit: 'Supports hormonal balance and reproductive health.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400'
  }
];
