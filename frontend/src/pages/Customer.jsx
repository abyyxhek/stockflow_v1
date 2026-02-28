import React, { useEffect, useState, useMemo } from 'react';
import { Search, ShoppingCart, Package, Minus, Plus, X, CreditCard, Filter, ArrowUpDown, ArrowUp, ArrowDown, CheckCircle, Eye, Star, Heart, Share2, Truck, ShieldCheck, RotateCcw, Maximize2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';

// Image Preview Modal Component
const ImagePreviewModal = ({ image, productName, onClose }) => {
  if (!image) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: 20,
        cursor: 'pointer'
      }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: '#333',
          border: 'none',
          borderRadius: '50%',
          width: 40,
          height: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
        }}
      >
        <X size={20} color="white" />
      </button>
      <img 
        src={image} 
        alt={productName}
        style={{
          maxWidth: '90%',
          maxHeight: '90%',
          objectFit: 'contain',
          borderRadius: 8,
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};

// Product Detail Modal Component
const ProductModal = ({ product, onClose, onAddToCart, onBuyNow, onSaveForLater }) => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!product) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: 20,
      animation: 'fadeIn 0.3s ease'
    }}>
      <div style={{
        background: 'var(--bg-secondary)',
        borderRadius: 24,
        maxWidth: 900,
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        position: 'relative',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        animation: 'scaleIn 0.3s ease'
      }}>
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: 'absolute',
          top: 16,
          right: 16,
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '50%',
          width: 40,
          height: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 10
        }}>
          <X size={20} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {/* Image Section */}
          <div style={{ padding: 32, background: 'linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)' }}>
            {product.image ? (
              <div style={{
                width: '100%',
                height: 300,
                borderRadius: 16,
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    cursor: 'pointer'
                  }}
                  onClick={() => setImageModal({ show: true, image: product.image, productName: product.name })}
                />
                {/* Expand Button */}
                <button
                  onClick={() => setImageModal({ show: true, image: product.image, productName: product.name })}
                  style={{
                    position: 'absolute',
                    bottom: 12,
                    right: 12,
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                  }}
                  title="View full image"
                >
                  <Maximize2 size={20} />
                </button>
                {/* Open in new tab button */}
                <a
                  href={product.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'absolute',
                    bottom: 12,
                    left: 12,
                    background: 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                  title="Open in new tab"
                >
                  <Maximize2 size={20} style={{ transform: 'rotate(180deg)' }} />
                </a>
              </div>
            ) : (
              <div style={{
                width: '100%',
                height: 300,
                borderRadius: 16,
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
              }}>
                <Package size={120} style={{ color: 'var(--primary-light)', opacity: 0.5 }} />
              </div>
            )}
            
            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                style={{
                  flex: 1,
                  padding: 12,
                  borderRadius: 12,
                  border: '1px solid var(--border-color)',
                  background: isFavorite ? '#fef2f2' : 'white',
                  color: isFavorite ? '#ef4444' : 'var(--text-primary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <Heart size={18} fill={isFavorite ? '#ef4444' : 'none'} />
                {isFavorite ? 'Saved' : 'Save'}
              </button>
              <button style={{
                flex: 1,
                padding: 12,
                borderRadius: 12,
                border: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8
              }}>
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>

          {/* Details Section */}
          <div style={{ padding: 32 }}>
            <span style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: 20,
              background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
              color: 'white',
              fontSize: '0.8rem',
              fontWeight: 600,
              marginBottom: 12
            }}>
              {product.category}
            </span>

            <h2 style={{ margin: '0 0 8px', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {product.name}
            </h2>
            <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Product ID: {product.productId}
            </p>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill={star <= 4 ? '#fbbf24' : 'none'} color="#fbbf24" />
                ))}
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>4.5 (128 reviews)</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-color)' }}>
                Rs {product.price?.toFixed(2)}
              </span>
            </div>

            {/* Stock Status */}
            <div style={{
              padding: '12px 16px',
              borderRadius: 12,
              background: product.quantity > 10 ? '#f0fdf4' : product.quantity > 0 ? '#fef3c7' : '#fef2f2',
              border: `1px solid ${product.quantity > 10 ? '#bbf7d0' : product.quantity > 0 ? '#fde68a' : '#fecaca'}`,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}>
              {product.quantity > 10 ? (
                <CheckCircle size={18} color="#22c55e" />
              ) : product.quantity > 0 ? (
                <Package size={18} color="#f59e0b" />
              ) : (
                <X size={18} color="#dc2626" />
              )}
              <span style={{
                color: product.quantity > 10 ? '#16a34a' : product.quantity > 0 ? '#b45309' : '#dc2626',
                fontWeight: 600
              }}>
                {product.quantity > 10 ? 'In Stock' : product.quantity > 0 ? `Only ${product.quantity} left` : 'Out of Stock'}
              </span>
            </div>

            {/* Expiry Date - Show for food products */}
            {product.isFoodProduct && product.expireDate && (
              <div style={{
                padding: '12px 16px',
                borderRadius: 12,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: (() => {
                  const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                  if (daysUntil < 0) return '#fef2f2';
                  if (daysUntil <= 30) return '#fef3c7';
                  return '#f0fdf4';
                })(),
                border: `1px solid ${(function() {
                  const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                  if (daysUntil < 0) return '#fecaca';
                  if (daysUntil <= 30) return '#fde68a';
                  return '#bbf7d0';
                })()}`
              }}>
                <Package size={18} color={(function() {
                  const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                  if (daysUntil < 0) return '#dc2626';
                  if (daysUntil <= 30) return '#f59e0b';
                  return '#22c55e';
                })()} />
                <span style={{
                  color: (function() {
                    const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                    if (daysUntil < 0) return '#dc2626';
                    if (daysUntil <= 30) return '#b45309';
                    return '#16a34a';
                  })(),
                  fontWeight: 600
                }}>
                  {(function() {
                    const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                    if (daysUntil < 0) return `Expired on ${new Date(product.expireDate).toLocaleDateString()}`;
                    if (daysUntil === 0) return 'Expires today!';
                    if (daysUntil === 1) return 'Expires tomorrow!';
                    if (daysUntil <= 30) return `Expires in ${daysUntil} days (${new Date(product.expireDate).toLocaleDateString()})`;
                    return `Expires: ${new Date(product.expireDate).toLocaleDateString()}`;
                  })()}
                </span>
              </div>
            )}

            {/* Features */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <Truck size={16} />
                Free Delivery
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <ShieldCheck size={16} />
                Secure Payment
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <RotateCcw size={16} />
                Easy Returns
              </div>
            </div>

            {/* Quantity Selector */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, color: 'var(--text-primary)' }}>Quantity:</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: 44, height: 44, borderRadius: 12, border: '1px solid var(--border-color)', background: 'var(--bg-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Minus size={20} />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.min(product.quantity, Math.max(1, parseInt(e.target.value) || 1)))}
                  min={1}
                  max={product.quantity}
                  style={{ width: 80, height: 44, textAlign: 'center', border: '1px solid var(--border-color)', borderRadius: 12, fontSize: '1.1rem', fontWeight: 600, background: 'var(--bg-secondary)' }}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                  style={{ width: 44, height: 44, borderRadius: 12, border: '1px solid var(--border-color)', background: 'var(--bg-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => { onSaveForLater(product, quantity); onClose(); }}
                disabled={product.quantity <= 0}
                style={{
                  flex: 1,
                  padding: '16px 24px',
                  borderRadius: 12,
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  cursor: product.quantity > 0 ? 'pointer' : 'not-allowed',
                  fontWeight: 600,
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <Heart size={20} />
                Save for Later
              </button>
              <button
                onClick={() => { onAddToCart(product, quantity); onClose(); }}
                disabled={product.quantity <= 0}
                style={{
                  flex: 1,
                  padding: '16px 24px',
                  borderRadius: 12,
                  border: product.quantity > 0 ? '1px solid var(--border-color)' : 'none',
                  background: product.quantity > 0 ? 'var(--bg-primary)' : '#e5e7eb',
                  color: product.quantity > 0 ? 'var(--text-primary)' : '#9ca3af',
                  cursor: product.quantity > 0 ? 'pointer' : 'not-allowed',
                  fontWeight: 600,
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button
                onClick={() => { onBuyNow(product, quantity); onClose(); }}
                disabled={product.quantity <= 0}
                style={{
                  flex: 1,
                  padding: '16px 24px',
                  borderRadius: 12,
                  border: 'none',
                  background: product.quantity > 0 ? 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))' : '#e5e7eb',
                  color: 'white',
                  cursor: product.quantity > 0 ? 'pointer' : 'not-allowed',
                  fontWeight: 600,
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8
                }}
              >
                <CreditCard size={20} />
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Customer = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceSort, setPriceSort] = useState('default');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [imageModal, setImageModal] = useState({ show: false, image: null, productName: '' });
  const [savedForLater, setSavedForLater] = useState([]);
  const {
    addToCart,
    getCartTotal, getCartItemCount,
    quantities, setQuantities
  } = useCart();

  const showToast = (message) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast(null), 2500);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await API.get('/products');
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  };

  // Get unique categories from products
  const availableCategories = useMemo(() => {
    const categories = new Set(products.map(p => p.category).filter(Boolean));
    return ['All', ...Array.from(categories)];
  }, [products]);

  // Filter and sort products based on search, category, and price
  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch =
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.productId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    // Sort by price
    if (priceSort === 'lowToHigh') {
      result = [...result].sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (priceSort === 'highToLow') {
      result = [...result].sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return result;
  }, [products, searchTerm, selectedCategory, priceSort]);

  // Get recommended products based on selected product's category
  const recommendedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    
    // Get products from the same category, excluding the current product
    const sameCategory = products.filter(
      p => p.category === selectedProduct.category && p._id !== selectedProduct._id
    );
    
    // If we have enough products from same category, return them
    if (sameCategory.length >= 4) {
      return sameCategory.slice(0, 4);
    }
    
    // Otherwise, fill with products from other categories
    const otherProducts = products.filter(
      p => p.category !== selectedProduct.category && p._id !== selectedProduct._id
    );
    
    return [...sameCategory, ...otherProducts].slice(0, 4);
  }, [products, selectedProduct]);

  const handleQuantityChange = (productId, value) => {
    const qty = parseInt(value) || 1;
    setQuantities({ ...quantities, [productId]: qty });
  };

  const handleAddToCart = (product, qty = 1) => {
    addToCart(product, qty);
    showToast(`✓ ${product.name} added to cart!`);
  };

  const handleSaveForLater = (product, qty = 1) => {
    // Check if already saved
    const isAlreadySaved = savedForLater.find(item => item._id === product._id);
    if (isAlreadySaved) {
      showToast(`✓ ${product.name} is already saved for later!`);
      return;
    }
    setSavedForLater([...savedForLater, { ...product, quantity: qty }]);
    showToast(`✓ ${product.name} saved for later!`);
  };

  const handleMoveToCart = (product) => {
    const savedItem = savedForLater.find(item => item._id === product._id);
    if (savedItem) {
      addToCart(savedItem, savedItem.quantity);
      setSavedForLater(savedForLater.filter(item => item._id !== product._id));
      showToast(`✓ ${product.name} moved to cart!`);
    }
  };

  const handleBuyNow = async (product, qty = 1) => {
    const quantityToUse = qty || quantities[product._id] || 1;

    if (quantityToUse < 1 || quantityToUse > product.quantity) {
      alert(`Please enter a valid quantity (1 - ${product.quantity})`);
      return;
    }

    addToCart(product, quantityToUse);
    setQuantities({ ...quantities, [product._id]: 1 });
    showToast(`✓ ${product.name} added to cart!`);
    navigate('/cart');
  };

  const getCategoryColor = (categoryName) => {
    const colors = {
      'All': '#6b7280',
      'Clothing': '#4f46e5',
      'Food and Beverages': '#22c55e',
      'Electronics': '#f59e0b',
      'Home and Gardens': '#ef4444'
    };
    return colors[categoryName] || '#6b7280';
  };

  return (
    <div className="main-content">
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          background: 'linear-gradient(135deg, #10b981, #059669)',
          color: 'white',
          padding: '16px 24px',
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          zIndex: 9999,
          fontWeight: 600,
          fontSize: '0.95rem',
          animation: 'slideInUp 0.3s ease',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <CheckCircle size={20} />
          {toast.message}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onSaveForLater={handleSaveForLater}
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

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 12 }}>
            <ShoppingCart size={28} color="var(--primary-color)" />
            Shop Now
          </h1>
          <p style={{ margin: '4px 0 0', color: 'var(--text-secondary)' }}>Browse and purchase products</p>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <Filter size={20} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ fontWeight: 500, color: 'var(--text-secondary)', marginRight: 8 }}>Categories:</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {availableCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '10px 20px',
                borderRadius: 24,
                border: 'none',
                cursor: 'pointer',
                fontWeight: 500,
                fontSize: '0.9rem',
                background: selectedCategory === category
                  ? `linear-gradient(135deg, ${getCategoryColor(category)}, ${getCategoryColor(category)}dd)`
                  : 'var(--card-bg)',
                color: selectedCategory === category
                  ? 'white'
                  : 'var(--text-primary)',
                border: selectedCategory === category
                  ? 'none'
                  : '1px solid var(--border-color)',
                transition: 'all 0.2s ease',
                boxShadow: selectedCategory === category
                  ? '0 4px 12px rgba(0, 0, 0, 0.15)'
                  : 'none'
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Price Sort Buttons */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <ArrowUpDown size={20} style={{ color: 'var(--text-secondary)' }} />
          <span style={{ fontWeight: 500, color: 'var(--text-secondary)', marginRight: 8 }}>Sort by:</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            onClick={() => setPriceSort('default')}
            style={{
              padding: '10px 20px',
              borderRadius: 24,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '0.9rem',
              background: priceSort === 'default' ? '#6b7280' : 'var(--card-bg)',
              color: priceSort === 'default' ? 'white' : 'var(--text-primary)',
              border: priceSort === 'default' ? 'none' : '1px solid var(--border-color)',
              transition: 'all 0.2s ease'
            }}
          >
            Default
          </button>
          <button
            onClick={() => setPriceSort('lowToHigh')}
            style={{
              padding: '10px 20px',
              borderRadius: 24,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '0.9rem',
              background: priceSort === 'lowToHigh' ? '#22c55e' : 'var(--card-bg)',
              color: priceSort === 'lowToHigh' ? 'white' : 'var(--text-primary)',
              border: priceSort === 'lowToHigh' ? 'none' : '1px solid var(--border-color)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <ArrowUp size={16} /> Low to High
          </button>
          <button
            onClick={() => setPriceSort('highToLow')}
            style={{
              padding: '10px 20px',
              borderRadius: 24,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 500,
              fontSize: '0.9rem',
              background: priceSort === 'highToLow' ? '#ef4444' : 'var(--card-bg)',
              color: priceSort === 'highToLow' ? 'white' : 'var(--text-primary)',
              border: priceSort === 'highToLow' ? 'none' : '1px solid var(--border-color)',
              transition: 'all 0.2s ease',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <ArrowDown size={16} /> High to Low
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 12, 
          padding: '16px 20px', 
          background: 'var(--card-bg)', 
          borderRadius: 16, 
          border: '1px solid var(--border-color)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
        }}>
          <Search size={22} style={{ color: 'var(--primary-color)' }} />
          <input
            type="text"
            placeholder="Search products by name, ID, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              flex: 1, 
              border: 'none', 
              background: 'transparent', 
              outline: 'none', 
              fontSize: '1rem',
              color: 'var(--text-primary)'
            }}
          />
          <span style={{ 
            fontSize: '0.85rem', 
            color: 'var(--text-secondary)',
            background: 'var(--bg-primary)',
            padding: '6px 12px',
            borderRadius: 20
          }}>
            {filteredProducts.length} products
          </span>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ 
            width: 50, 
            height: 50, 
            border: '3px solid var(--border-color)',
            borderTopColor: 'var(--primary-color)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          Loading products...
        </div>
      ) : filteredProducts.length === 0 ? (
        <div style={{ 
          padding: 60, 
          textAlign: 'center', 
          color: 'var(--text-secondary)', 
          background: 'var(--card-bg)', 
          borderRadius: 16, 
          border: '1px solid var(--border-color)' 
        }}>
          <Package size={64} style={{ opacity: 0.5, marginBottom: 16 }} />
          <h3 style={{ color: 'var(--text-primary)', marginBottom: 8 }}>No products found</h3>
          <p>{searchTerm ? 'Try adjusting your search or filters' : 'No products available at the moment'}</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 24
        }}>
          {filteredProducts.map((product, index) => (
            <div
              key={product._id}
              style={{
                background: 'var(--card-bg)',
                borderRadius: 20,
                border: '1px solid var(--border-color)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                animation: 'slideInUp 0.4s ease forwards',
                animationDelay: `${index * 0.05}s`,
                opacity: 0
              }}
            >
              {/* Card Header with Category */}
              <div style={{
                padding: '16px 20px',
                background: `linear-gradient(135deg, ${getCategoryColor(product.category)}, ${getCategoryColor(product.category)}dd)`,
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{product.category}</span>
                <span style={{ 
                  fontSize: '0.75rem', 
                  background: 'rgba(255,255,255,0.2)',
                  padding: '2px 8px',
                  borderRadius: 10 
                }}>
                  {product.quantity > 0 ? `${product.quantity} left` : 'Out of stock'}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: 20, position: 'relative' }}>
                {/* Product Image */}
                {product.image ? (
                  <div 
                    style={{
                      width: '100%',
                      height: 160,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-primary))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16,
                      cursor: 'pointer',
                      overflow: 'hidden',
                      position: 'relative'
                    }}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    {/* Expand Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setImageModal({ show: true, image: product.image, productName: product.name });
                      }}
                      style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        background: 'rgba(255,255,255,0.9)',
                        border: 'none',
                        borderRadius: '50%',
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        opacity: 0.8
                      }}
                      title="View full image"
                    >
                      <Maximize2 size={16} />
                    </button>
                    {/* Open in new tab button */}
                    <a
                      href={product.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        background: 'rgba(255,255,255,0.9)',
                        border: 'none',
                        borderRadius: '50%',
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        opacity: 0.8,
                        textDecoration: 'none',
                        color: 'inherit'
                      }}
                      title="Open in new tab"
                    >
                      <Maximize2 size={16} style={{ transform: 'rotate(180deg)' }} />
                    </a>
                  </div>
                ) : (
                  <div style={{
                    width: '100%',
                    height: 160,
                    borderRadius: 12,
                    background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-primary))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 16,
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedProduct(product)}
                  >
                    <Package size={64} style={{ color: 'var(--primary-light)', opacity: 0.6 }} />
                  </div>
                )}

                {/* Quick View Button */}
                <button
                  onClick={() => setSelectedProduct(product)}
                  style={{
                    position: 'absolute',
                    top: 70,
                    right: 32,
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: 'none',
                    background: 'var(--bg-secondary)',
                    color: 'var(--primary-color)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    opacity: 0,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Eye size={18} />
                </button>

                <div style={{ marginBottom: 12 }}>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                    {product.name}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{product.productId}</span>
                </div>

                {/* Expiry Date Badge - Show for food products */}
                {product.isFoodProduct && product.expireDate && (
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '6px 10px',
                    borderRadius: 8,
                    marginBottom: 12,
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    background: (() => {
                      const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                      if (daysUntil < 0) return '#fef2f2';
                      if (daysUntil <= 30) return '#fef3c7';
                      return '#f0fdf4';
                    })(),
                    color: (() => {
                      const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                      if (daysUntil < 0) return '#dc2626';
                      if (daysUntil <= 30) return '#b45309';
                      return '#16a34a';
                    })(),
                    border: `1px solid ${(function() {
                      const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                      if (daysUntil < 0) return '#fecaca';
                      if (daysUntil <= 30) return '#fde68a';
                      return '#bbf7d0';
                    })()}`
                  }}>
                    <Package size={12} />
                    {(function() {
                      const daysUntil = Math.ceil((new Date(product.expireDate) - new Date()) / (1000 * 60 * 60 * 24));
                      if (daysUntil < 0) return 'Expired';
                      if (daysUntil === 0) return 'Expires today';
                      if (daysUntil <= 30) return `${daysUntil}d left`;
                      return 'Fresh';
                    })()}
                  </div>
                )}

                {/* Price */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div>
                    <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                      Rs {product.price?.toFixed(2)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Star size={14} fill="#fbbf24" color="#fbbfbf" />
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>4.5</span>
                  </div>
                </div>

                {/* Quantity Input and Buy Button */}
                <div style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
                  <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <button
                      onClick={() => handleQuantityChange(product._id, (quantities[product._id] || 1) - 1)}
                      style={{
                        width: 40,
                        height: 40,
                        borderTopLeftRadius: 10,
                        borderBottomLeftRadius: 10,
                        border: '1px solid var(--border-color)',
                        borderRight: 'none',
                        background: 'var(--bg-primary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Minus size={16} />
                    </button>
                    <input
                      type="number"
                      value={quantities[product._id] || 1}
                      onChange={(e) => handleQuantityChange(product._id, e.target.value)}
                      min={1}
                      max={product.quantity}
                      disabled={product.quantity <= 0}
                      style={{
                        width: 60,
                        height: 40,
                        textAlign: 'center',
                        border: '1px solid var(--border-color)',
                        borderLeft: 'none',
                        borderRight: 'none',
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        background: 'var(--card-bg)',
                        opacity: product.quantity <= 0 ? 0.5 : 1
                      }}
                    />
                    <button
                      onClick={() => handleQuantityChange(product._id, Math.min(product.quantity, (quantities[product._id] || 1) + 1))}
                      disabled={product.quantity <= 0}
                      style={{
                        width: 40,
                        height: 40,
                        borderTopRightRadius: 10,
                        borderBottomRightRadius: 10,
                        border: '1px solid var(--border-color)',
                        borderLeft: 'none',
                        background: 'var(--bg-primary)',
                        cursor: product.quantity > 0 ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: product.quantity <= 0 ? 0.5 : 1
                      }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={() => handleBuyNow(product)}
                    disabled={product.quantity <= 0}
                    style={{
                      padding: '0 20px',
                      borderRadius: 10,
                      border: 'none',
                      background: product.quantity > 0 
                        ? 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))' 
                        : '#e5e7eb',
                      color: 'white',
                      cursor: product.quantity > 0 ? 'pointer' : 'not-allowed',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      boxShadow: product.quantity > 0 ? '0 4px 12px rgba(79, 70, 229, 0.3)' : 'none'
                    }}
                  >
                    <ShoppingCart size={16} />
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recommended Products Section */}
      {selectedProduct && recommendedProducts.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: 700, 
            color: 'var(--text-primary)', 
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            gap: 10
          }}>
            <Star size={24} fill="#fbbf24" color="#fbbf24" />
            Recommended for You
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
            gap: 20 
          }}>
            {recommendedProducts.map((product) => (
              <div
                key={product._id}
                style={{
                  background: 'var(--card-bg)',
                  borderRadius: 16,
                  border: '1px solid var(--border-color)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Image */}
                {product.image ? (
                  <div style={{
                    width: '100%',
                    height: 180,
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                    />
                  </div>
                ) : (
                  <div style={{
                    width: '100%',
                    height: 180,
                    background: 'var(--bg-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Package size={48} style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
                  </div>
                )}
                
                {/* Product Info */}
                <div style={{ padding: 16 }}>
                  <h3 style={{ 
                    margin: '0 0 8px', 
                    fontSize: '1rem', 
                    fontWeight: 600, 
                    color: 'var(--text-primary)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {product.name}
                  </h3>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    marginBottom: 8
                  }}>
                    <span style={{ 
                      fontSize: '1.1rem', 
                      fontWeight: 700, 
                      color: 'var(--primary-color)' 
                    }}>
                      Rs {product.price?.toFixed(2)}
                    </span>
                    <span style={{ 
                      fontSize: '0.8rem', 
                      color: product.quantity > 0 ? 'var(--success-color)' : 'var(--danger-color)' 
                    }}>
                      {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of stock'}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product, 1);
                    }}
                    disabled={product.quantity <= 0}
                    style={{
                      width: '100%',
                      padding: '10px 16px',
                      borderRadius: 10,
                      border: 'none',
                      background: product.quantity > 0 
                        ? 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))' 
                        : 'var(--border-color)',
                      color: 'white',
                      cursor: product.quantity > 0 ? 'pointer' : 'not-allowed',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8
                    }}
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Customer;
