import type {  Category, Product } from "../../Types";
import { CategoryCard, ProductCard } from "./components";
import {usePageData, usePageNavigation} from "./hooks";
import styles from './ProductsPage.module.scss';

export default function ProductsPage() {
  const {products, isCategoryLoading, isProductLoading, currentLevelCategories, currentCategory} = usePageData();
  const { redirectToCategory, redirectToProductDetails } = usePageNavigation();

  // Add fine grained loading states and nice-looking loaders/skeletons
  if (isCategoryLoading || isProductLoading) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.page}>
      {currentLevelCategories.length > 0 && (
        <section className={styles.section} aria-label="Product categories">
          <div className={styles.categoriesGrid} role="list">
            {currentLevelCategories.map((category: Category) => (
              <CategoryCard category={category} clickHandler={() => redirectToCategory(category)} />
            ))}
          </div>
        </section>
      )} 
      {products?.items && products.items.length > 0 && (
        <section className={styles.section} aria-label="Products">
          <h2 className={styles.sectionTitle}>
            {currentCategory ? `${currentCategory.name} Products` : 'All Products'}
          </h2>
          <div className={styles.productsGrid} role="list">
            {products.items.map((product: Product) => (
              <ProductCard product={product} clickHandler={() => redirectToProductDetails(product)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

