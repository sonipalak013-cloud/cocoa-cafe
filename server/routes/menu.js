const express = require('express');
const router = express.Router();

// Menu data (you can move this to a database later or keep it static)
const menuItems = [
  {
    id: 1,
    name: 'Espresso',
    price: 2.50,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400',
    description: 'Rich and bold espresso shot'
  },
  {
    id: 2,
    name: 'Cappuccino',
    price: 3.50,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
    description: 'Classic cappuccino with steamed milk'
  },
  {
    id: 3,
    name: 'Latte',
    price: 4.00,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400',
    description: 'Smooth latte with milk foam art'
  },
  {
    id: 4,
    name: 'Iced Coffee',
    price: 3.75,
    category: 'Cold Coffee',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400',
    description: 'Refreshing cold brew coffee'
  },
  {
    id: 5,
    name: 'Frappuccino',
    price: 4.50,
    category: 'Cold Coffee',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400',
    description: 'Blended coffee with whipped cream'
  },
  {
    id: 6,
    name: 'Mocha',
    price: 4.25,
    category: 'Specialty',
    image: 'https://images.unsplash.com/photo-1578374173704-21a31d1c39f2?w=400',
    description: 'Chocolate and espresso blend'
  },
  {
    id: 7,
    name: 'Croissant',
    price: 3.00,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    description: 'Buttery French pastry'
  },
  {
    id: 8,
    name: 'Chocolate Cake',
    price: 5.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    description: 'Rich chocolate layer cake'
  },
  {
    id: 9,
    name: 'Muffin',
    price: 2.75,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400',
    description: 'Freshly baked blueberry muffin'
  },
  {
    id: 10,
    name: 'Bagel',
    price: 2.50,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    description: 'Toasted bagel with cream cheese'
  },
  {
    id: 11,
    name: 'Green Tea',
    price: 2.25,
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
    description: 'Organic green tea leaves'
  },
  {
    id: 12,
    name: 'Sandwich',
    price: 6.00,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400',
    description: 'Fresh sandwich with vegetables'
  }
];

// Get all menu items
router.get('/', (req, res) => {
  res.json({ items: menuItems });
});

// Get items by category
router.get('/category/:category', (req, res) => {
  const category = req.params.category;
  const filtered = menuItems.filter(item => item.category === category);
  res.json({ items: filtered });
});

// Search menu items
router.get('/search', (req, res) => {
  const query = req.query.q?.toLowerCase();
  if (!query) {
    return res.json({ items: menuItems });
  }

  const results = menuItems.filter(item => 
    item.name.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query)
  );

  res.json({ items: results });
});

module.exports = router;
