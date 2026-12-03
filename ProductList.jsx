import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400', cost: '$15' },
      { name: 'Spider Plant', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400', cost: '$12' },
      { name: 'Peace Lily', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400', cost: '$18' },
      { name: 'Boston Fern', image: 'https://images.unsplash.com/photo-1587334274328-64186a80a945?w=400', cost: '$14' },
      { name: 'Rubber Plant', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400', cost: '$22' },
      { name: 'Areca Palm', image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=400', cost: '$25' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: 'https://images.unsplash.com/photo-1528722828814-77b9b77aaf02?w=400', cost: '$14' },
      { name: 'Jasmine', image: 'https://images.unsplash.com/photo-1592729645009-b2b0c4493702?w=400', cost: '$16' },
      { name: 'Rosemary', image: 'https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=400', cost: '$11' },
      { name: 'Mint', image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400', cost: '$9' },
      { name: 'Lemon Balm', image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400', cost: '$10' },
      { name: 'Eucalyptus', image: 'https://images.unsplash.com/photo-1509423350716-9f204607711f?w=400', cost: '$17' },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      { name: 'ZZ Plant', image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400', cost: '$19' },
      { name: 'Pothos', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400', cost: '$12' },
      { name: 'Aloe Vera', image: 'https://images.unsplash.com/photo-1509423350716-9f204607711f?w=400', cost: '$13' },
      { name: 'Cast Iron Plant', image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=400', cost: '$20' },
      { name: 'Jade Plant', image: 'https://images.unsplash.com/photo-1509223197845-458d87318791?w=400', cost: '$14' },
      { name: 'Chinese Evergreen', image: 'https://images.unsplash.com/photo-1599598425947-330026211d5c?w=400', cost: '$18' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isAddedToCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleHomeNavClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onHomeClick) onHomeClick();
  };

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand" onClick={handleHomeNavClick}>
          Paradise Nursery
        </div>
        <div className="nav-links">
          <a href="#home" onClick={handleHomeNavClick}>Home</a>
          <a href="#plants" onClick={handlePlantsClick}>Plants</a>
          <a href="#cart" onClick={handleCartClick}>Cart ({totalQuantity})</a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid-container">
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} className="category-section">
              <h2>{categoryObj.category}</h2>
              <div className="plant-list">
                {categoryObj.plants.map((plant) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div key={plant.name} className="plant-card">
                      <img src={plant.image} alt={plant.name} className="plant-thumbnail" />
                      <h3>{plant.name}</h3>
                      <p className="plant-cost">{plant.cost}</p>
                      <button
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
