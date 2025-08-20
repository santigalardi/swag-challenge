import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductFilters from '../components/ProductFilters';
import QuotationModal from '../components/QuotationForm';
import { products as allProducts } from '../data/products';
import { Product } from '../types/Product';
import './ProductList.css';

const ProductList = () => {
  const [filteredProducts, setFilteredProducts] =
    useState<Product[]>(allProducts);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSupplier, setSelectedSupplier] = useState('all');
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  // Filter and sort products based on criteria
  const filterProducts = (
    category: string,
    supplier: string,
    minPrice: number | null,
    maxPrice: number | null,
    search: string,
    sort: string,
  ) => {
    let filtered = [...allProducts];

    // Category filter
    if (category !== 'all') {
      filtered = filtered.filter((product) => product.category === category);
    }

    // Supplier filter
    if (supplier && supplier !== 'all') {
      filtered = filtered.filter((product) => product.supplier === supplier);
    }

    // Price filter
    if (minPrice !== null) {
      filtered = filtered.filter((product) => product.basePrice >= minPrice);
    }
    if (maxPrice !== null) {
      filtered = filtered.filter((product) => product.basePrice <= maxPrice);
    }

    // Search filter
    // Convert search to lowercase
    if (search) {
      const lowerSearch = search.toLowerCase();
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(lowerSearch) ||
          product.sku.toLowerCase().includes(lowerSearch),
      );
    }

    // Sorting logic
    switch (sort) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price':
        filtered.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'stock':
        filtered.sort((a, b) => b.stock - a.stock);
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    filterProducts(
      category,
      selectedSupplier,
      minPrice,
      maxPrice,
      searchQuery,
      sortBy,
    );
  };

  const handleSupplierChange = (supplier: string) => {
    setSelectedSupplier(supplier);
    filterProducts(
      selectedCategory,
      supplier,
      minPrice,
      maxPrice,
      searchQuery,
      sortBy,
    );
  };

  const handleMinPriceChange = (price: number | null) => {
    setMinPrice(price);
    filterProducts(
      selectedCategory,
      selectedSupplier,
      price,
      maxPrice,
      searchQuery,
      sortBy,
    );
  };

  const handleMaxPriceChange = (price: number | null) => {
    setMaxPrice(price);
    filterProducts(
      selectedCategory,
      selectedSupplier,
      minPrice,
      price,
      searchQuery,
      sortBy,
    );
  };

  const handleSearchChange = (search: string) => {
    setSearchQuery(search);
    filterProducts(
      selectedCategory,
      selectedSupplier,
      minPrice,
      maxPrice,
      search,
      sortBy,
    );
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    filterProducts(
      selectedCategory,
      selectedSupplier,
      minPrice,
      maxPrice,
      searchQuery,
      sort,
    );
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedSupplier('all');
    setMinPrice(null);
    setMaxPrice(null);
    setSearchQuery('');
    setSortBy('name');

    filterProducts('all', 'all', null, null, '', 'name');
  };

  return (
    <div className="product-list-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <div className="page-info">
            <h1 className="page-title h2">Catálogo de Productos</h1>
            <p className="page-subtitle p1">
              Descubre nuestra selección de productos promocionales premium
            </p>
          </div>

          <div className="page-stats">
            <div className="stat-item">
              <span className="stat-value p1-medium">
                {filteredProducts.length}
              </span>
              <span className="stat-label l1">productos</span>
            </div>
            <div className="stat-item">
              <span className="stat-value p1-medium">6</span>
              <span className="stat-label l1">categorías</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <ProductFilters
          selectedCategory={selectedCategory}
          selectedSupplier={selectedSupplier}
          minPrice={minPrice}
          maxPrice={maxPrice}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onCategoryChange={handleCategoryChange}
          onSupplierChange={handleSupplierChange}
          onMinPriceChange={handleMinPriceChange}
          onMaxPriceChange={handleMaxPriceChange}
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
          onClearFilters={handleClearFilters}
        />

        {/* Products Grid */}
        <div className="products-section">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <span className="material-icons">search_off</span>
              <h3 className="h2">No hay productos</h3>
              <p className="p1">
                No se encontraron productos que coincidan con tu búsqueda.
              </p>
              <button
                className="btn btn-primary cta1"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  filterProducts('all', 'all', null, null, '', sortBy);
                }}
              >
                Ver todos los productos
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
