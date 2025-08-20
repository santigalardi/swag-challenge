import { useState } from 'react';
import { Product } from '../types/Product';
import { useCart } from '../context/CartContext';
import './PricingCalculator.css';
import { useNavigate } from 'react-router-dom';

interface PricingCalculatorProps {
  product: Product;
  selectedColor: string;
  selectedSize: string;
}

const PricingCalculator = ({
  product,
  selectedColor,
  selectedSize,
}: PricingCalculatorProps) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedBreak, setSelectedBreak] = useState<number>(0);
  const { addToCart, stockAlert } = useCart();
  const navigate = useNavigate();

  const calculatePrice = (qty: number) => {
    if (!product.priceBreaks || product.priceBreaks.length === 0) {
      return product.basePrice * qty;
    }

    const sortedBreaks = [...product.priceBreaks].sort(
      (a, b) => a.minQty - b.minQty,
    );

    const applicableBreak = sortedBreaks
      .filter((b) => qty >= b.minQty)
      .reduce((prev, curr) => (curr.minQty > prev.minQty ? curr : prev));

    return applicableBreak.price * qty;
  };

  const getDiscount = (qty: number) => {
    if (!product.priceBreaks || product.priceBreaks.length === 0) return 0;
    const baseTotal = product.basePrice * qty;
    const discountedTotal = calculatePrice(qty);
    return ((baseTotal - discountedTotal) / baseTotal) * 100;
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);

  const currentPrice = calculatePrice(quantity);
  const discountPercent = getDiscount(quantity);

  return (
    <div className="pricing-calculator">
      {/* Cantidad */}
      <div className="quantity-section">
        <label className="quantity-label p1-medium">Cantidad</label>
        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <span className="material-icons">remove</span>
          </button>

          <input
            type="number"
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1;
              setQuantity(Math.min(product.stock, Math.max(1, val)));
            }}
            className="quantity-input"
            min={1}
            max={product.stock}
          />

          <button
            className="quantity-btn"
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
          >
            <span className="material-icons">add</span>
          </button>
        </div>
        <p className="stock-info">Stock disponible: {product.stock}</p>
      </div>

      {/* Price Breaks */}
      {product.priceBreaks && product.priceBreaks.length > 0 && (
        <div className="price-breaks-section">
          <h4 className="breaks-title p1-medium">Descuentos por volumen</h4>
          <div className="price-breaks">
            {product.priceBreaks.map((priceBreak, index) => {
              const isActive = quantity >= priceBreak.minQty;
              const isSelected = selectedBreak === index;
              return (
                <div
                  key={index}
                  className={`price-break ${isActive ? 'active' : ''} ${
                    isSelected ? 'selected' : ''
                  }`}
                  onClick={() => {
                    setSelectedBreak(index);
                    setQuantity(priceBreak.minQty);
                  }}
                >
                  <div className="break-quantity l1">
                    {priceBreak.minQty}+ unidades
                  </div>
                  <div className="break-price p1-medium">
                    {formatPrice(priceBreak.price)}
                  </div>
                  {priceBreak.discount && (
                    <div className="break-discount l1">
                      -{priceBreak.discount}%
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Resumen de precio */}
      <div className="price-summary">
        <div className="summary-row">
          <span className="summary-label p1">Precio unitario:</span>
          <span className="summary-value p1-medium">
            {formatPrice(currentPrice / quantity)}
          </span>
        </div>
        <div className="summary-row">
          <span className="summary-label p1">Cantidad:</span>
          <span className="summary-value p1-medium">{quantity} unidades</span>
        </div>
        {discountPercent > 0 && (
          <div className="summary-row discount-row">
            <span className="summary-label p1">Descuento:</span>
            <span className="summary-value discount-value p1-medium">
              -{discountPercent.toFixed(1)}%
            </span>
          </div>
        )}
        <div className="summary-row total-row">
          <span className="summary-label p1-medium">Total:</span>
          <span className="summary-value total-value h2">
            {formatPrice(currentPrice)}
          </span>
        </div>
      </div>

      {/* Acciones */}
      <div className="calculator-actions">
        <button
          className="btn btn-secondary cta1"
          onClick={() => navigate(`/quotation/${product.id}`)}
        >
          <span className="material-icons">email</span>
          Solicitar cotización oficial
        </button>

        <button
          className="btn btn-primary cta1"
          onClick={() => {
            addToCart(
              {
                ...product,
                selectedColor,
                selectedSize,
                unitPrice: currentPrice / quantity,
              },
              quantity,
            );
          }}
        >
          <span className="material-icons">shopping_cart</span>
          Agregar al carrito
        </button>
      </div>
      {/* Alerta de stock */}
      {stockAlert && (
        <div className="stock-alert">
          ⚠️ Has alcanzado el stock máximo disponible de este producto.
        </div>
      )}
    </div>
  );
};

export default PricingCalculator;
