import React, { useState } from 'react';
import './Cart.css';
import { ordersAPI } from '../services/api';

function Cart({ items, onClose, onUpdateQuantity, onRemoveFromCart, total, isLoggedIn, onShowLogin, showToast, setCartItems }) {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState({
    address: '',
    phone: ''
  });

  const handleCheckout = async () => {
    if (!items.length || isProcessing) return;

    if (!isLoggedIn) {
      onClose();
      onShowLogin();
      return;
    }

    // Check if delivery info is provided for non-guest users
    if (!deliveryInfo.address || !deliveryInfo.phone) {
      showToast?.('Please enter delivery address and phone number', 'error');
      return;
    }

    setIsProcessing(true);

    try {
      const orderData = {
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        total,
        paymentMethod: paymentMethod === 'online' ? 'Online Payment' : 'Cash on Delivery',
        deliveryAddress: deliveryInfo.address,
        phoneNumber: deliveryInfo.phone
      };

      await ordersAPI.create(orderData);
      
      const paymentText = paymentMethod === 'online' ? 'Online Payment' : 'Cash on Delivery';
      showToast?.(`Order placed! Total ₹${total.toFixed(2)} (${paymentText})`, 'success');
      setCartItems([]);
      onClose();
    } catch (error) {
      showToast?.(error.message || 'Failed to place order', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-container" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-illustration">
              <span className="empty-icon">🛒</span>
              <span className="empty-sparkle">✨</span>
            </div>
            <h3>Your cart is empty</h3>
            <p className="empty-subtitle">Add some delicious items to get started!</p>
            <button className="browse-menu-btn" onClick={onClose}>Browse Menu</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    {item.image.startsWith('http') ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      item.image
                    )}
                  </div>
                  <div className="cart-item-details">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">₹{item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="delivery-info">
                <h3>Delivery Information</h3>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Delivery Address"
                    value={deliveryInfo.address}
                    onChange={(e) => setDeliveryInfo({ ...deliveryInfo, address: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={deliveryInfo.phone}
                    onChange={(e) => setDeliveryInfo({ ...deliveryInfo, phone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="payment-methods">
                <h3>Payment Method</h3>
                <div className="payment-options">
                  <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="payment-icon">💵</span>
                    <span className="payment-text">Cash on Delivery</span>
                  </label>
                  <label className={`payment-option ${paymentMethod === 'online' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={paymentMethod === 'online'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <span className="payment-icon">💳</span>
                    <span className="payment-text">Pay Online</span>
                  </label>
                </div>
              </div>
              <div className="cart-total">
                <span>Total:</span>
                <span className="total-amount">₹{total.toFixed(2)}</span>
              </div>
              <button 
                className="checkout-btn" 
                onClick={handleCheckout}
                disabled={!items.length || isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Proceed to Checkout'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
