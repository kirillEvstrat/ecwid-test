import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import styles from './CartPage.module.scss';

export default function CartPage() {
  const { state, dispatch } = useContext(CartContext);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleRemoveItem = (productId: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    dispatch({ type: 'CLEAR_CART' });
  };

  const getItemSum = (price: number, quantity: number) => (price * quantity).toFixed(2);

  const totalAmount = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (orderPlaced) {
    return (
      <div className={styles.successPage} role="status" aria-live="polite">
        <div className={styles.successIcon} aria-hidden="true">🎉</div>
        <h1 className={styles.successTitle}>Congratulations!</h1>
        <p className={styles.successMessage}>
          Your order has been placed successfully!<br />
          Thank you for shopping with us.
        </p>
        <Link to="/" className={styles.continueButton}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Shopping Cart</h1>
      
      {state.items.length === 0 ? (
        <div className={styles.emptyState} role="status" aria-live="polite">
          <div className={styles.emptyIcon} aria-hidden="true">🛒</div>
          <p className={styles.emptyText}>Your cart is empty</p>
          <Link to="/" className={styles.continueButton}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className={styles.cartItems} role="list" aria-label="Cart items">
            {state.items.map((item) => (
              <div key={item.id} className={styles.cartItem} role="listitem">
                {item.thumbnailUrl && (
                  <img 
                    src={item.thumbnailUrl} 
                    alt={`${item.name} thumbnail`}
                    className={styles.itemImage}
                    loading="lazy"
                  />
                )}
                <div className={styles.itemDetails}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <div className={styles.itemInfo}>
                    <p className={styles.itemPrice}>Price: {item.defaultDisplayedPriceFormatted}</p>
                    <p className={styles.itemQuantity}>Quantity: {item.quantity}</p>
                    <p className={styles.itemTotal}>
                      Total: € {getItemSum(item.price, item.quantity)}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  className={styles.removeButton}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          <div className={styles.summary} role="region" aria-label="Order summary">
            <div className={styles.summaryRow}>
              <h2 className={styles.summaryLabel}>Total Amount:</h2>
              <p className={styles.summaryTotal} aria-live="polite">${totalAmount.toFixed(2)}</p>
            </div>
            <button 
              onClick={handlePlaceOrder}
              className={styles.placeOrderButton}
              aria-label={`Place order for ${state.items.length} ${state.items.length === 1 ? 'item' : 'items'}, total ${totalAmount.toFixed(2)} dollars`}
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </main>
  );
}
