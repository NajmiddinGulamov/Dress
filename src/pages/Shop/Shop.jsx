import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { PRODUCTS, CATEGORIES, BRANDS } from '../../data/products';
import { Filter, X, ChevronDown } from 'lucide-react';
import './Shop.css';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [priceRange, setPriceRange] = useState(6000); // max price boundary
  const [sortOption, setSortOption] = useState('featured');
  const searchQuery = searchParams.get('search') || '';

  // Synchronize category selection if URL params change
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    } else if (!searchParams.get('search')) {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  // Sizing list extracted from products
  const SIZES = ['XS', 'S', 'M', 'L', 'XL', '36', '37', '38', '39', '40'];
  
  // Colors list extracted from products
  const COLORS = [
    { name: 'Blush Pink', code: '#F8BBD0' },
    { name: 'Noir Black', code: '#222222' },
    { name: 'Emerald', code: '#004D40' },
    { name: 'Ivory White', code: '#FFFFFF' },
    { name: 'Navy Blue', code: '#1A237E' },
    { name: 'Rouge Red', code: '#B71C1C' },
    { name: 'Patent Rose', code: '#FFCDD2' },
    { name: '18k Gold', code: '#FFD700' }
  ];

  // Apply filters and sort
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let tempProducts = [...PRODUCTS];

      // 1. Search Query Filter
      if (searchQuery) {
        tempProducts = tempProducts.filter(prod => 
          prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          prod.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // 2. Category Filter
      if (selectedCategory !== 'all') {
        tempProducts = tempProducts.filter(prod => prod.categoryId === selectedCategory);
      }

      // 3. Brand Filter
      if (selectedBrand !== 'all') {
        tempProducts = tempProducts.filter(prod => prod.brand.toLowerCase() === selectedBrand.toLowerCase());
      }

      // 4. Size Filter
      if (selectedSize !== 'all') {
        tempProducts = tempProducts.filter(prod => prod.sizes.includes(selectedSize));
      }

      // 5. Color Filter
      if (selectedColor !== 'all') {
        tempProducts = tempProducts.filter(prod => 
          prod.colors.some(col => col.name.toLowerCase() === selectedColor.toLowerCase())
        );
      }

      // 6. Price range
      tempProducts = tempProducts.filter(prod => (prod.discountPrice || prod.price) <= priceRange);

      // 7. Sort
      if (sortOption === 'price-low') {
        tempProducts.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
      } else if (sortOption === 'price-high') {
        tempProducts.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
      } else if (sortOption === 'rating') {
        tempProducts.sort((a, b) => b.rating - a.rating);
      } else if (sortOption === 'popularity') {
        tempProducts.sort((a, b) => b.reviewCount - a.reviewCount);
      }

      setFilteredProducts(tempProducts);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, selectedBrand, selectedSize, selectedColor, priceRange, sortOption]);

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedSize('all');
    setSelectedColor('all');
    setPriceRange(6000);
    setSortOption('featured');
    setSearchParams({});
  };

  return (
    <div className="shop-page container">
      {/* Breadcrumb row */}
      <div className="shop-breadcrumbs">
        <span>Home</span> &nbsp;/&nbsp; <span className="active">Shop</span>
        {selectedCategory !== 'all' && (
          <> &nbsp;/&nbsp; <span className="category-crumb active">{selectedCategory}</span></>
        )}
      </div>

      <div className="shop-layout">
        {/* Sidebar Filters - Desktop */}
        <aside className="shop-sidebar hide-tablet animate-fade-in">
          <div className="sidebar-header">
            <h4>Filters</h4>
            <button onClick={handleClearFilters} className="clear-filters-btn">Clear All</button>
          </div>

          {/* Category Filter */}
          <div className="filter-group-block">
            <h5 className="filter-block-title">Categories</h5>
            <ul className="filter-list">
              <li>
                <button 
                  className={`filter-link-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                  onClick={() => { setSelectedCategory('all'); setSearchParams({}); }}
                >
                  All Collections
                </button>
              </li>
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <button 
                    className={`filter-link-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => { setSelectedCategory(cat.id); setSearchParams({ category: cat.id }); }}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand Filter */}
          <div className="filter-group-block">
            <h5 className="filter-block-title">Brands</h5>
            <select 
              value={selectedBrand} 
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="form-control filter-select"
            >
              <option value="all">All Brands</option>
              {BRANDS.map(brand => (
                <option key={brand.id} value={brand.name}>{brand.name}</option>
              ))}
            </select>
          </div>

          {/* Sizing Filter */}
          <div className="filter-group-block">
            <h5 className="filter-block-title">Filter by Size</h5>
            <div className="sidebar-size-grid">
              <button 
                className={`sidebar-size-btn ${selectedSize === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedSize('all')}
              >
                All
              </button>
              {SIZES.map(sz => (
                <button 
                  key={sz}
                  className={`sidebar-size-btn ${selectedSize === sz ? 'active' : ''}`}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Color Filter */}
          <div className="filter-group-block">
            <h5 className="filter-block-title">Filter by Color</h5>
            <div className="sidebar-color-grid">
              <button 
                className={`color-block-dot-wrap ${selectedColor === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedColor('all')}
                title="All Colors"
              >
                <span className="color-block-dot all-dot" />
              </button>
              {COLORS.map(col => (
                <button 
                  key={col.name}
                  className={`color-block-dot-wrap ${selectedColor?.toLowerCase() === col.name.toLowerCase() ? 'active' : ''}`}
                  onClick={() => setSelectedColor(col.name)}
                  title={col.name}
                >
                  <span className="color-block-dot" style={{ backgroundColor: col.code }} />
                </button>
              ))}
            </div>
          </div>

          {/* Price Boundary Filter */}
          <div className="filter-group-block">
            <h5 className="filter-block-title">Max Price: ${priceRange}</h5>
            <input 
              type="range" 
              min="100" 
              max="6000" 
              step="50"
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="price-range-slider"
            />
            <div className="price-range-lbls">
              <span>$100</span>
              <span>$6,000</span>
            </div>
          </div>
        </aside>

        {/* Shop Main Content */}
        <main className="shop-main">
          {/* Main Content Header Toolbar */}
          <div className="shop-toolbar">
            <div className="toolbar-info">
              {searchQuery ? (
                <p>Showing {filteredProducts.length} results for "<strong>{searchQuery}</strong>"</p>
              ) : (
                <p>Showing {filteredProducts.length} exquisite products</p>
              )}
            </div>

            {/* Sorting controls */}
            <div className="toolbar-actions">
              <button 
                className="btn btn-secondary filter-mobile-toggle hide-desktop"
                onClick={() => setShowMobileFilters(true)}
              >
                <Filter size={16} /> Filters
              </button>

              <div className="sort-dropdown-wrap">
                <span className="sort-label">Sort by:</span>
                <select 
                  value={sortOption} 
                  onChange={(e) => setSortOption(e.target.value)}
                  className="sort-select"
                >
                  <option value="featured">Featured Collection</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="popularity">Most Reviews</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product grid displaying items */}
          <ProductGrid products={filteredProducts} isLoading={isLoading} />
        </main>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {showMobileFilters && (
        <div className="mobile-filters-wrapper">
          <div className="mobile-filters-backdrop" onClick={() => setShowMobileFilters(false)}></div>
          <div className="mobile-filters-content animate-slide-left">
            <div className="mobile-filters-header">
              <h4>Filter Drawer</h4>
              <button className="btn-icon" onClick={() => setShowMobileFilters(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="mobile-filters-body">
              {/* Category filter */}
              <div className="filter-group-block">
                <h5 className="filter-block-title">Categories</h5>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => { setSelectedCategory(e.target.value); setSearchParams(e.target.value === 'all' ? {} : { category: e.target.value }); }}
                  className="form-control"
                >
                  <option value="all">All Collections</option>
                  {CATEGORIES.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Brand filter */}
              <div className="filter-group-block">
                <h5 className="filter-block-title">Brands</h5>
                <select 
                  value={selectedBrand} 
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="form-control"
                >
                  <option value="all">All Brands</option>
                  {BRANDS.map(brand => (
                    <option key={brand.id} value={brand.name}>{brand.name}</option>
                  ))}
                </select>
              </div>

              {/* Size filter */}
              <div className="filter-group-block">
                <h5 className="filter-block-title">Size</h5>
                <select 
                  value={selectedSize} 
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="form-control"
                >
                  <option value="all">All Sizes</option>
                  {SIZES.map(sz => (
                    <option key={sz} value={sz}>{sz}</option>
                  ))}
                </select>
              </div>

              {/* Color filter */}
              <div className="filter-group-block">
                <h5 className="filter-block-title">Color</h5>
                <select 
                  value={selectedColor} 
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="form-control"
                >
                  <option value="all">All Colors</option>
                  {COLORS.map(col => (
                    <option key={col.name} value={col.name}>{col.name}</option>
                  ))}
                </select>
              </div>

              {/* Price boundary filter */}
              <div className="filter-group-block">
                <h5 className="filter-block-title">Max Price: ${priceRange}</h5>
                <input 
                  type="range" 
                  min="100" 
                  max="6000" 
                  step="50"
                  value={priceRange} 
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="price-range-slider"
                />
              </div>

              <button 
                onClick={() => { handleClearFilters(); setShowMobileFilters(false); }} 
                className="btn btn-secondary w-full"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
