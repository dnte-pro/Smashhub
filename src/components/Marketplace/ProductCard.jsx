import React from 'react';
import { useApp } from '../../contexts/AppContext';

const ProductCard = ({ product }) => {
  const { showToast } = useApp();

  return (
    <div className="product-card">
      <div className={`product-img ${product.gradient}`}>
        {product.discount && <div className="product-discount">{product.discount}</div>}
        {product.icon}
      </div>
      <div className="product-body">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-price-row">
          <div className="product-price">{product.price}</div>
          {product.oldPrice && <div className="product-old">{product.oldPrice}</div>}
        </div>
        <div className="product-stars">{product.rating} ({product.reviews})</div>
        <button className="add-cart-btn" onClick={() => showToast(`🛒 Added ${product.name} to cart!`)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;