import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

function CategoryCard({ category, index, onSelect }) {
  return (
    <motion.div
      className="category-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
    >
      <div className="category-image">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
        />
      </div>

      <div className="category-content">
        <h3>{category.name}</h3>

        <p>{category.description}</p>

        <button
          className="category-btn"
          onClick={() => onSelect(category)}
        >
          View Collection
          <ArrowUpRight size={18} />
        </button>
      </div>
    </motion.div>
  );
}

export default CategoryCard;