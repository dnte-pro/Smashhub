import React, { useState } from 'react';
import Topbar from '../Layout/Topbar';
import MarketplaceBanner from './MarketplaceBanner';
import ProductCard from './ProductCard';
import FilterChip from '../Common/FilterChip';

const MarketplacePage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = ['All Gear', '🏸 Rackets', '🪶 Shuttlecocks', '👟 Shoes', '👕 Apparel', '🎒 Bags', '🔥 On Sale'];

  const products = [
    { id: 1, name: 'Astrox 99 Pro', brand: 'Yonex', price: 'KES 18,900', oldPrice: 'KES 27,000', discount: '-30%', rating: '★★★★★', reviews: 142, icon: '🏸', gradient: 'gc2' },
    { id: 2, name: 'Gold Feather Shuttles (12pk)', brand: 'Victor', price: 'KES 3,200', oldPrice: null, discount: null, rating: '★★★★☆', reviews: 89, icon: '🪶', gradient: 'gc1' },
    { id: 3, name: 'Saga 3 Court Shoes', brand: 'Li-Ning', price: 'KES 12,400', oldPrice: 'KES 15,500', discount: '-20%', rating: '★★★★★', reviews: 67, icon: '👟', gradient: 'gc4' },
    { id: 4, name: 'Tournament Polo Shirt', brand: 'Yonex', price: 'KES 4,500', oldPrice: null, discount: null, rating: '★★★★☆', reviews: 33, icon: '👕', gradient: 'gc3' }
  ];

  return (
    <div className="page">
      <Topbar title="Equipment Marketplace" />
      <div className="page-content">
        <MarketplaceBanner />
        <div className="filter-bar">
          {filters.map(filter => (
            <FilterChip
              key={filter}
              label={filter}
              isActive={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            />
          ))}
        </div>
        <div className="section-head">
          <div className="section-title">Featured Products</div>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;