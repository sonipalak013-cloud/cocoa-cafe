import React, { useState } from 'react';
import './MenuItem.css';

function MenuItem({ item, onAddToCart, isFavorite, onToggleFavorite }) {
  const [isAdded, setIsAdded] = useState(false);
  const [isFlying, setIsFlying] = useState(false);

  const handleAddToCart = (e) => {
    onAddToCart(item);
    setIsAdded(true);
    setIsFlying(true);
    
    setTimeout(() => setIsAdded(false), 1000);
    setTimeout(() => setIsFlying(false), 600);
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    onToggleFavorite(item);
  };

  return (
    <div className="menu-item">
      <div className="item-image">
        {item.image.startsWith('http') ? (
          <img src={item.image} alt={item.name} />
        ) : (
          <span className="emoji-image">{item.image}</span>
        )}
        {isFlying && <div className="flying-icon">🛒</div>}
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
        {item.isVeg && (
          <div className="veg-badge">
            🌿 Veg
          </div>
        )}
        {item.isPopular && (
          <div className="item-badge">Popular</div>
        )}
      </div>
      <div className="item-details">
        <div className="item-header">
          <h3 className="item-name">{item.name}</h3>
          <div className="item-rating">
            ⭐ {item.rating}
          </div>
        </div>
        <p className="item-description">{item.description}</p>
        <div className="item-footer">
          <span className="item-price">₹{item.price}</span>
          <button 
            className={`add-btn ${isAdded ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {isAdded ? '✓ Added' : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuItem;
