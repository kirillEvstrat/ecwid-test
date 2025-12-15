import type { Category } from "../../../../Types";
import styles from './CategoryCard.module.scss';

interface CategoryCardProps {
    category: Category;
    clickHandler: () => void;
}

const CategoryCard = ({ category, clickHandler }: CategoryCardProps) => (
    <div 
        key={category.id}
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
            <img 
                src={category.imageUrl} 
                alt={category.alt.main}
                className={styles.image}
                loading="lazy"
            />
        </div> 
        <div className={styles.content}>
            <h3 className={styles.title}>{category.name}</h3>
        </div>
    </div>
);

export default CategoryCard;