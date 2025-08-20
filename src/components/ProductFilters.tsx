import { categories, suppliers } from '../data/products';
import './ProductFilters.css';

interface ProductFiltersProps {
  selectedCategory: string;
  selectedSupplier: string;
  minPrice: number | null;
  maxPrice: number | null;
  searchQuery: string;
  sortBy: string;
  onCategoryChange: (category: string) => void;
  onSupplierChange: (supplier: string) => void;
  onMinPriceChange: (price: number | null) => void;
  onMaxPriceChange: (price: number | null) => void;
  onSearchChange: (search: string) => void;
  onSortChange: (sort: string) => void;
  onClearFilters: () => void;
}

const ProductFilters = ({
  selectedCategory,
  selectedSupplier,
  minPrice,
  maxPrice,
  searchQuery,
  sortBy,
  onCategoryChange,
  onSupplierChange,
  onMinPriceChange,
  onMaxPriceChange,
  onSearchChange,
  onSortChange,
  onClearFilters,
}: ProductFiltersProps) => {
  return (
    <div className="product-filters">
      <div className="filters-card">
        {/* Search Bar */}
        <div className="search-section">
          <div className="search-box">
            <span className="material-icons">search</span>
            <input
              type="text"
              placeholder="Buscar productos, SKU..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input p1"
            />
            {searchQuery && (
              <button
                className="clear-search"
                onClick={() => onSearchChange('')}
              >
                <span className="material-icons">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Categorías</h3>
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${
                  selectedCategory === category.id ? 'active' : ''
                }`}
                onClick={() => onCategoryChange(category.id)}
              >
                <span className="material-icons">{category.icon}</span>
                <span className="category-name l1">{category.name}</span>
                <span className="category-count l1">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Ordenar por</h3>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="sort-select p1"
          >
            <option value="name">Nombre A-Z</option>
            <option value="price">Precio</option>
            <option value="stock">Stock disponible</option>
          </select>
        </div>

        {/* Price Filters */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Rango de precios</h3>
          <div className="price-filters">
            <div className="price-input-group">
              <label className="price-label l1">Mínimo:</label>
              <input
                type="number"
                value={minPrice ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onMinPriceChange(val === '' ? null : Number(val));
                }}
                className="price-input"
                min={0}
              />
            </div>
            <div className="price-input-group">
              <label className="price-label l1">Máximo:</label>
              <input
                type="number"
                value={maxPrice ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  onMaxPriceChange(val === '' ? null : Number(val));
                }}
                className="price-input"
                min={0}
              />
            </div>
          </div>
        </div>

        {/* Supplier Filters */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Proveedores</h3>
          <div className="supplier-list">
            {/* Botón "Todos" */}
            <div
              className={`supplier-item ${
                selectedSupplier === 'all' ? 'active' : ''
              }`}
              onClick={() => onSupplierChange('all')}
              style={{ cursor: 'pointer' }}
            >
              <span className="supplier-name l1">Todos</span>
              <span className="supplier-count l1">
                ({suppliers.reduce((acc, s) => acc + s.products, 0)})
              </span>
            </div>

            {suppliers.map((supplier) => (
              <div
                key={supplier.id}
                className={`supplier-item ${
                  selectedSupplier === supplier.id ? 'active' : ''
                }`}
                onClick={() => onSupplierChange(supplier.id)}
                style={{ cursor: 'pointer' }}
              >
                <span className="supplier-name l1">{supplier.name}</span>
                <span className="supplier-count l1">({supplier.products})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        <div className="filter-section">
          <button
            className="btn btn-secondary clear-filters-btn"
            onClick={onClearFilters}
          >
            Limpiar todos los filtros
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
