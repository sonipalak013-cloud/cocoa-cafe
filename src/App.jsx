import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Cart from './components/Cart';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './components/Login';
import ScrollToTop from './components/ScrollToTop';
import './App.css';
import Toast from './components/Toast';
import { authAPI, usersAPI } from './services/api';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const [toasts, setToasts] = useState([]);

  // Check auth status on mount
  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const response = await authAPI.verify();
        setIsLoggedIn(true);
        setCurrentUser(response.user);
        // Load favorites from backend
        const favs = await usersAPI.getFavorites();
        setFavorites(favs.favorites || []);
      } catch (error) {
        // Not logged in or token expired
        setIsLoggedIn(false);
        setCurrentUser(null);
      }
    };

    verifyAuth();

    // Load cart from localStorage (still using localStorage for cart as backup)
    const savedCart = localStorage.getItem('cocoaCafeCart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.warn('Failed to parse saved cart');
      }
    }

    // Load dark mode preference
    const savedDarkMode = localStorage.getItem('cocoaCafeDarkMode');
    if (savedDarkMode === 'true') {
      setDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  // Persist cart
  useEffect(() => {
    localStorage.setItem('cocoaCafeCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const showToast = (message, type = 'info', duration = 2500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  };

  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
    // Load favorites after login
    usersAPI.getFavorites()
      .then(response => setFavorites(response.favorites || []))
      .catch(err => console.error('Failed to load favorites:', err));
  };

  const handleLogout = () => {
    authAPI.logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setFavorites([]);
    showToast('Logged out', 'info');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('cocoaCafeDarkMode', !darkMode);
    showToast(darkMode ? 'Light mode enabled' : 'Dark mode enabled', 'info');
  };

  const toggleFavorite = async (item) => {
    if (!isLoggedIn) {
      showToast('Please login to manage favorites', 'error');
      setShowLogin(true);
      return;
    }

    const isFavorite = favorites.includes(item.id);
    
    try {
      if (isFavorite) {
        await usersAPI.removeFavorite(item.id);
        setFavorites(favorites.filter(id => id !== item.id));
        showToast('Removed from favorites', 'info');
      } else {
        await usersAPI.addFavorite(item.id);
        setFavorites([...favorites, item.id]);
        showToast('Added to favorites', 'success');
      }
    } catch (error) {
      showToast(error.message || 'Failed to update favorites', 'error');
    }
  };

  const addToCart = (item) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity === 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  return (
    <div className="App">
      <Header 
        cartCount={getTotalItems()} 
        onCartClick={() => setShowCart(!showCart)} 
        isLoggedIn={isLoggedIn}
        userEmail={currentUser?.email || ''}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />
      <div className="main-content">
        <Hero />
        <Menu 
          onAddToCart={addToCart} 
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
        <About />
        <Contact userEmail={currentUser?.email || ''} showToast={showToast} />
        {showCart && (
          <Cart
            items={cartItems}
            onClose={() => setShowCart(false)}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
            total={getTotalPrice()}
            isLoggedIn={isLoggedIn}
            onShowLogin={() => setShowLogin(true)}
            showToast={showToast}
            setCartItems={setCartItems}
          />
        )}
        {showLogin && (
          <Login
            onClose={() => setShowLogin(false)}
            onLogin={handleLogin}
            showToast={showToast}
          />
        )}
      </div>
      <Footer />
      <ScrollToTop />
      <Toast toasts={toasts} onDismiss={(id) => setToasts((prev) => prev.filter(t => t.id !== id))} />
    </div>
  );
}

export default App;
