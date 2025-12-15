import { useCallback, useContext, useMemo } from "react";
import type { Product } from "../../../../Types";
import { CartContext } from "../../../../context/CartContext";
import styles from './ProductCard.module.scss';

interface ProductCardProps {
    product: Product;
    clickHandler: () => void;
}

const ProductCard = ({ product, clickHandler }: ProductCardProps) => {
    const { state, dispatch } = useContext(CartContext);
    
    const quantityInCart = useMemo(() =>  state.items.find(item => item.id === product.id)?.quantity || 0, [state.items, product.id]);

    const handleBuyClick = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch({ type: 'ADD_TO_CART', payload: product });
    }, [dispatch, product]);

    return (
        <div 
            key={product.id}
            className={styles.card}
            onClick={clickHandler}
            role="link"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    clickHandler();
                }
            }}
        >
            <div className={styles.imageWrapper}>
                {product.imageUrl && (
                    <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className={styles.image}
                        loading="lazy"
                    />
                )}
            </div>
            
            <div className={styles.content}>
                <h3 className={styles.title}>{product.name}</h3>
                <p className={styles.price}>{product.defaultDisplayedPriceFormatted}</p>
                <button 
                    onClick={handleBuyClick}
                    className={styles.buyButton}
                    aria-label={`Add ${product.name} to cart`}
                >
                    Buy {quantityInCart > 0 && <span className={styles.cartQuantity} aria-hidden="true">({quantityInCart} in cart)</span>}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;




