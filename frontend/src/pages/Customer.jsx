import React, { useEffect, useState, useMemo } from 'react';
import { Search, ShoppingCart, Package, Minus, Plus, X, Filter, Star, Heart, Share2, Eye, ChevronDown, SlidersHorizontal, LayoutGrid, List, Tag, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Customer.css';

// Product Quick View Modal
const QuickViewModal = ({ product, onClose, onAddToCart, onBuyNow }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  const getExpiryStatus = () => {
    if (!product.expireDate) return null;
    const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (daysUntil < 0) return { bg: '#fef2f2', border: '#fecaca', color: '#dc2626', text: 'Expired' };
    if (daysUntil <= 7) return { bg: '#fef3c7', border: '#fde68a', color: '#b45309', text: `Expires in ${daysUntil} days` };
    return { bg: '#dcfce7', border: '#bbf7d0', color: '#16a34a', text: 'Fresh' };
  };

  const expiryStatus = getExpiryStatus();
  const stockStatus = product.quantity > 10 
    ? { color: '#16a34a', text: 'In Stock', icon: '✓' }
    : product.quantity > 0 
    ? { color: '#ea580c', text: `Only ${product.quantity} left`, icon: '⚠' }
    : { color: '#dc2626', text: 'Out of Stock', icon: '✕' };

  return (
    <div className="quick-view-overlay" onClick={onClose}>
      <div className="quick-view-modal" onClick={e => e.stopPropagation()}>
        <button className="qv-close-btn" onClick={onClose}>
          <X size={20} />
        </button>
        
        <div className="qv-grid">
          {/* Image Section */}
          <div className="qv-image-section">
            <div className="qv-main-image">
              {product.image ? (
                <img src={product.image} alt={product.name} />
              ) : (
                <div className="qv-image-placeholder">
                  <Package size={80} />
                </div>
              )}
              {expiryStatus && (
                <div className="qv-expiry-badge" style={{ background: expiryStatus.bg, borderColor: expiryStatus.border }}>
                  <span style={{ color: expiryStatus.color }}>{expiryStatus.text}</span>
                </div>
              )}
            </div>
          </div>

          {/* Details Section */}
          <div className="qv-details-section">
            <div className="qv-category-tag">
              <Tag size={12} />
              {product.category}
            </div>
            
            <h2 className="qv-product-name">{product.name}</h2>
            
            <div className="qv-rating">
              <div className="qv-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={14} fill={star <= 4 ? '#ffa500' : 'none'} color="#ffa500" />
                ))}
              </div>
              <span className="qv-rating-count">(128 reviews)</span>
            </div>

            <div className="qv-price-section">
              <span className="qv-currency">Rs.</span>
              <span className="qv-price">{product.price?.toFixed(2)}</span>
              <span className="qv-unit">/ unit</span>
            </div>

            <div className="qv-stock-status" style={{ color: stockStatus.color }}>
              <span className="qv-stock-icon">{stockStatus.icon}</span>
              {stockStatus.text}
            </div>

            <div className="qv-description">
              <p>High-quality {product.name} from our {product.category} collection. Perfect for everyday use with premium quality assurance.</p>
              <ul className="qv-features">
                <li>Category: {product.category}</li>
                <li>Product ID: {product.productId}</li>
                <li>Available: {product.quantity} units</li>
              </ul>
            </div>

            <div className="qv-quantity-section">
              <label>Quantity:</label>
              <div className="qv-quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus size={14} />
                </button>
                <input 
                  type="number" 
                  value={quantity}
                  onChange={(e) => setQuantity(Math.min(product.quantity, Math.max(1, parseInt(e.target.value) || 1)))}
                  min={1}
                  max={product.quantity}
                />
                <button onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}>
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="qv-actions">
              <button 
                className="qv-add-cart-btn"
                onClick={() => { onAddToCart(product, quantity); onClose(); }}
                disabled={product.quantity <= 0}
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <button 
                className="qv-buy-btn"
                onClick={() => { onBuyNow(product, quantity); onClose(); }}
                disabled={product.quantity <= 0}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Image Preview Modal
const ImagePreviewModal = ({ image, productName, onClose }) => {
  if (!image) return null;
  return (
    <div className="image-preview-overlay" onClick={onClose}>
      <button className="ip-close-btn" onClick={onClose}>
        <X size={24} />
      </button>
      <img src={image} alt={productName} className="ip-full-image" />
    </div>
  );
};

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast-notification ${type}`}>
      <span>{message}</span>
      <button onClick={onClose}><X size={16} /></button>
    </div>
  );
};

const Customer = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceSort, setPriceSort] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [imageModal, setImageModal] = useState({ show: false, image: null, productName: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  
  const { addToCart, getCartItemCount } = useCart();
  const cartItemCount = getCartItemCount();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await API.get('/products');
        setProducts(response.data);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(response.data.map(p => p.category))];
        setCategories(['All', ...uniqueCategories]);
      } catch (error) {
        console.error('Error fetching products:', error);
        setToast({ message: 'Failed to load products', type: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.category?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort
    switch (priceSort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [products, searchTerm, selectedCategory, priceSort, priceRange]);

  const handleAddToCart = (product, quantity = 1) => {
    addToCart(product, quantity);
    setToast({ message: `${product.name} added to cart!`, type: 'success' });
  };

  const handleBuyNow = (product, quantity = 1) => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const getExpiryStatus = (product) => {
    if (!product.expireDate) return null;
    const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (daysUntil < 0) return { color: '#dc2626', text: 'Expired', bg: '#fef2f2' };
    if (daysUntil <= 7) return { color: '#ea580c', text: `${daysUntil}d left`, bg: '#fff7ed' };
    return null;
  };

  const getStockStatus = (product) => {
    if (product.quantity > 10) return { color: '#16a34a', text: 'In Stock' };
    if (product.quantity > 0) return { color: '#ea580c', text: `${product.quantity} left` };
    return { color: '#dc2626', text: 'Out of Stock' };
  };

  return (
    <div className="customer-page">
      {/* Navigation Bar */}
      <nav className="amazon-navbar">
        <div className="navbar-container">
          {/* Brand */}
          <div className="navbar-brand" onClick={() => navigate('/customer')}>
            <span className="brand-logo">STOCKFLOW</span>
          </div>

          {/* Search Bar */}
          <div className="navbar-search">
            <div className="search-category-select">
              <span>All</span>
              <ChevronDown size={14} />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button className="search-button">
              <Search size={20} />
            </button>
          </div>

          {/* Right Actions */}
          <div className="navbar-actions">
            {user ? (
              <div className="user-menu">
                 <div className="user-info" onClick={() => navigate('/profile')}>
                   <span className="user-greeting">Hello, {user.username?.split(' ')[0] || 'User'}</span>
                   <span className="user-account">Account</span>
                 </div>
                <button className="cart-button" onClick={() => navigate('/cart')}>
                  <ShoppingCart size={22} />
                  {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
                </button>
                <button className="logout-button" onClick={() => { logout(); navigate('/login'); }} title="Sign Out">
                  <LogOut size={22} />
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <button className="login-btn" onClick={() => navigate('/login')}>
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Navigation */}
        <div className="category-nav">
          <button 
            className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            All Products
          </button>
          {categories.slice(1, 8).map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="customer-main">
        {/* Toolbar */}
        <div className="product-toolbar">
          <div className="toolbar-left">
            <span className="results-count">
              {filteredProducts.length} products found
            </span>
            {selectedCategory !== 'All' && (
              <span className="active-filter">
                Category: {selectedCategory}
                <button onClick={() => setSelectedCategory('All')}><X size={14} /></button>
              </span>
            )}
          </div>
          
          <div className="toolbar-right">
            <button 
              className="filter-toggle-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            
            <div className="sort-dropdown">
              <label>Sort by:</label>
              <select value={priceSort} onChange={(e) => setPriceSort(e.target.value)}>
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>

            <div className="view-toggle">
              <button 
                className={viewMode === 'grid' ? 'active' : ''} 
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                className={viewMode === 'list' ? 'active' : ''} 
                onClick={() => setViewMode('list')}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="filter-panel">
            <div className="filter-section">
              <h4>Price Range</h4>
              <div className="price-inputs">
                <input 
                  type="number" 
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                />
                <span>to</span>
                <input 
                  type="number" 
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 10000])}
                />
              </div>
            </div>
            <div className="filter-section">
              <h4>Categories</h4>
              <div className="category-filters">
                {categories.map(category => (
                  <button
                    key={category}
                    className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <Package size={64} />
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
            <button onClick={() => {setSearchTerm(''); setSelectedCategory('All'); setPriceRange([0, 10000]);}}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={`products-${viewMode}`}>
            {filteredProducts.map(product => {
              const expiryStatus = getExpiryStatus(product);
              const stockStatus = getStockStatus(product);
              
              return (
                <div key={product._id} className="product-card-amazon">
                  {/* Product Image */}
                  <div className="product-image-container" onClick={() => setSelectedProduct(product)}>
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="product-image" />
                    ) : (
                      <div className="product-image-placeholder">
                        <Package size={60} />
                      </div>
                    )}
                    {expiryStatus && (
                      <div className="expiry-badge" style={{ background: expiryStatus.bg }}>
                        <span style={{ color: expiryStatus.color }}>{expiryStatus.text}</span>
                      </div>
                    )}
                    <div className="product-quick-actions">
                      <button onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}>
                        <Eye size={18} />
                      </button>
                      <button onClick={(e) => e.stopPropagation()}>
                        <Heart size={18} />
                      </button>
                      <button onClick={(e) => e.stopPropagation()}>
                        <Share2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="product-info">
                    <span className="product-category-tag">{product.category}</span>
                    <h3 className="product-name" onClick={() => setSelectedProduct(product)}>
                      {product.name}
                    </h3>
                    
                    <div className="product-rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={12} fill={star <= 4 ? '#ffa500' : 'none'} color="#ffa500" />
                      ))}
                      <span>({Math.floor(Math.random() * 100) + 10})</span>
                    </div>

                    <div className="product-price-row">
                      <div className="product-price">
                        <span className="currency">Rs.</span>
                        <span className="amount">{product.price?.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="stock-status" style={{ color: stockStatus.color }}>
                      {stockStatus.text}
                    </div>

                    <div className="product-actions">
                      <button 
                        className="add-cart-btn"
                        onClick={() => handleAddToCart(product)}
                        disabled={product.quantity <= 0}
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                      <button 
                        className="buy-now-btn"
                        onClick={() => handleBuyNow(product)}
                        disabled={product.quantity <= 0}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      {/* Image Preview Modal */}
      {imageModal.show && (
        <ImagePreviewModal 
          image={imageModal.image} 
          productName={imageModal.productName}
          onClose={() => setImageModal({ show: false, image: null, productName: '' })}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default Customer;
