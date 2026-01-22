import React, { useState } from 'react';
import MenuItem from './MenuItem';
import './Menu.css';
import { useScrollReveal } from '../hooks/useScrollReveal';

const menuData = [
  {
    id: 1,
    name: 'Assorted Pastries',
    category: 'Pastries',
    price: 120,
    description: 'Selection of fresh Danish and sweet pastries',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80',
    rating: 4.5,
    isVeg: true,
    isPopular: false
  },
  {
    id: 2,
    name: 'Blueberry Pie',
    category: 'Pastries',
    price: 250,
    description: 'Home-style blueberry pie with buttery crust',
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=500&q=80',
    rating: 4.8,
    isVeg: true,
    isPopular: true
  },
  {
    id: 3,
    name: 'Cappuccino',
    category: 'Coffee',
    price: 120,
    description: 'Premium espresso with steamed milk and foam',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80',
    rating: 4.7,
    isVeg: true,
    isPopular: true
  },
  {
    id: 4,
    name: 'Café Latte',
    category: 'Coffee',
    price: 140,
    description: 'Smooth espresso with steamed milk',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=500&q=80',
    rating: 4.6,
    isVeg: true,
    isPopular: false
  },
  {
    id: 5,
    name: 'Chocolate Donuts',
    category: 'Donuts',
    price: 80,
    description: 'Freshly baked chocolate donuts with toppings',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80',
    rating: 4.5,
    isVeg: true,
    isPopular: false
  },
  {
    id: 6,
    name: 'Glazed Donuts',
    category: 'Donuts',
    price: 90,
    description: 'Colorful glazed donuts with sprinkles',
    image: 'https://images.unsplash.com/photo-1533910534207-90f31029a78e?w=500&q=80',
    rating: 4.4,
    isVeg: true,
    isPopular: true
  },
  {
    id: 7,
    name: 'Hot Chocolate',
    category: 'Beverages',
    price: 100,
    description: 'Rich hot chocolate with whipped cream',
    image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=500&q=80',
    rating: 4.7,
    isVeg: true,
    isPopular: false
  },
  {
    id: 8,
    name: 'Chocolate Cake',
    category: 'Cakes',
    price: 280,
    description: 'Rich chocolate layer cake with fresh berries',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80',
    rating: 4.9,
    isVeg: true,
    isPopular: true
  },
  {
    id: 9,
    name: 'Croissant',
    category: 'Pastries',
    price: 60,
    description: 'Buttery, flaky French croissant',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
    rating: 4.6,
    isVeg: true,
    isPopular: false
  },
  {
    id: 10,
    name: 'Espresso',
    category: 'Coffee',
    price: 100,
    description: 'Strong, bold espresso shot',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&q=80',
    rating: 4.8,
    isVeg: true,
    isPopular: false
  },
  {
    id: 11,
    name: 'Cupcakes',
    category: 'Cakes',
    price: 150,
    description: 'Assorted flavored cupcakes with buttercream',
    image: 'https://images.unsplash.com/photo-1426869884541-df7117556757?w=500&q=80',
    rating: 4.5,
    isVeg: true,
    isPopular: false
  },
  {
    id: 12,
    name: 'Iced Coffee',
    category: 'Beverages',
    price: 130,
    description: 'Refreshing cold brew with ice',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&q=80',
    rating: 4.6,
    isVeg: true,
    isPopular: true
  }
];

const categories = ['All', 'Coffee', 'Pastries', 'Donuts', 'Cakes', 'Beverages'];

function Menu({ onAddToCart, favorites, onToggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [ref, isVisible] = useScrollReveal();

  const filteredMenu = menuData.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className={`menu scroll-reveal ${isVisible ? 'visible' : ''}`} id="menu" ref={ref}>
      <div className="menu-header">
        <h2>Our Menu</h2>
        <p>Discover our delicious selection</p>
      </div>

      <div className="menu-controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="menu-grid">
        {filteredMenu.map(item => (
          <MenuItem 
            key={item.id} 
            item={item} 
            onAddToCart={onAddToCart}
            isFavorite={favorites.includes(item.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      {filteredMenu.length === 0 && (
        <div className="no-results">
          <p>No dishes found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}

export default Menu;
