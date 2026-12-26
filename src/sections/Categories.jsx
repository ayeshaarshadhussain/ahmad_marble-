import { useState } from "react";
import { X } from "lucide-react";
import categories from "../data/categories";
import CategoryCard from "../components/CategoryCard";
import "../styles/Categories.css";

function Categories() {
  const [selectedCategory, setSelectedCategory] =
    useState(null);

  return (
    <section id="categories" className="categories-section">
      <div className="container">

        <div className="categories-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Our Categories</h2>
          <div className="categories-line"></div>
          <p>Natural stone for every space.</p>
        </div>

        <div className="row g-4">

          {categories.map((category, index) => (
            <div
              className="col-12 col-md-6 col-lg-4"
              key={category.id}
            >
              <CategoryCard
                category={category}
                index={index}
                onSelect={setSelectedCategory}
              />
            </div>
          ))}

        </div>

        {selectedCategory && (
          <div className="collection-preview">
            <button
              className="collection-close"
              onClick={() => setSelectedCategory(null)}
              aria-label="Close collection"
            >
              <X size={24} />
            </button>

            <h3>{selectedCategory.name}</h3>

            <img
              src={selectedCategory.image}
              alt={selectedCategory.name}
            />

            <p>{selectedCategory.description}</p>

            <a
              href="#contact"
              className="category-btn"
            >
              Enquire Now
            </a>
          </div>
        )}

      </div>
    </section>
  );
}

export default Categories;