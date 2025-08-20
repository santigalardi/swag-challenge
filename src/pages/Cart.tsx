import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();

  // Calcular total del carrito
  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="h2">Carrito de Compras</h1>
          {cartItems.length > 0 && (
            <button onClick={clearCart} className="btn btn-clear-cart">
              Vaciar carrito
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <span className="material-icons">shopping_cart</span>
            <p className="p1">Tu carrito está vacío.</p>
            <Link to="/" className="btn-back">
              <span className="material-icons">arrow_back</span>
              Volver al catálogo
            </Link>
          </div>
        ) : (
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="item-info">
                  <h3 className="p1-medium">{item.name}</h3>
                  {item.selectedColor && (
                    <p className="p1">Color: {item.selectedColor}</p>
                  )}
                  {item.selectedSize && (
                    <p className="p1">Talla: {item.selectedSize}</p>
                  )}
                  <p className="p1">Cantidad: {item.quantity}</p>
                  <p className="p1">Precio unitario: ${item.unitPrice}</p>
                  <p className="p1">Total: ${item.totalPrice}</p>
                </div>
                <div className="item-actions">
                  <button
                    className="btn-delete"
                    onClick={() =>
                      removeFromCart(
                        item.id,
                        item.selectedColor,
                        item.selectedSize,
                      )
                    }
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}

            <div className="cart-total">
              <span className="p1-medium">Total:</span>
              <span className="h2">${getTotal()}</span>
            </div>

            <button className="btn btn-primary cta1">Proceder al pago</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
