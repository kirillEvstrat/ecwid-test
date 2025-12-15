import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import styles from './Navbar.module.scss';
import { useContext } from 'react';

const Navbar = () => {
  const { cartCount } = useContext(CartContext);

  return (
    <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <Link to="/" className={styles.logo} aria-label="My Shop home">
            My Shop
          </Link>
          <div className={styles.nav}>
            <Link to="/" className={styles.navLink} aria-label="View all products">
              All Products
            </Link>
          </div>
        </div>

        <div className={styles.rightSection}>
          <Link to="/cart" className={styles.cartLink} aria-label={`Shopping cart`}>
            <span className={styles.cartIcon} aria-hidden="true">🛒</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className={styles.cartCount} aria-label={`${cartCount} items`}>{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
