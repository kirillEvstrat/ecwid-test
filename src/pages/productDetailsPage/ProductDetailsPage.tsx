import { useContext, useMemo } from 'react';
import usePageData from './hooks/usePageData';
import { CartContext } from '../../context/CartContext';
import styles from './ProductDetailsPage.module.scss';

export default function ProductDetailsPage() {
  const { productDetails, isProductLoading } = usePageData();
  const { state, dispatch } = useContext(CartContext);

  const quantityInCart = useMemo(() => {
    if (!productDetails) return 0;
    const cartItem = state.items.find(item => item.id === productDetails.id);
    return cartItem?.quantity ?? 0;
  }, [state.items, productDetails]);

  const handleBuyClick = () => {
    if (productDetails) {
      dispatch({ type: 'ADD_TO_CART', payload: productDetails });
    }
  };

  if (isProductLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!productDetails) {
    return <div className={styles.error} role="alert">Product not found</div>;
  }

  return (
    <article className={styles.container}>
      <div className={styles.imageWrapper}>
        <img
          src={productDetails.imageUrl}
          alt={productDetails.name}
          className={styles.image}
          loading="eager"
        />
      </div>
      <div className={styles.details}>
        <h1 className={styles.name}>{productDetails.name}</h1>
        <div className={styles.price}>
          {productDetails.defaultDisplayedPriceFormatted}
        </div>
        {productDetails.description && (
          <div
            className={styles.description}
            // I assume HTML content generated on our BE is safe; in a real app, I could add third-party sanitization tool
            dangerouslySetInnerHTML={{ __html: productDetails.description }}
            aria-label="Product description"
          />
        )}
        <button 
          className={styles.buyButton} 
          onClick={handleBuyClick}
          aria-label={`Add ${productDetails.name} to cart`}
        >
          {quantityInCart > 0 ? `Buy (${quantityInCart} in cart)` : 'Buy'}
        </button>
      </div>
    </article>
  );
}
