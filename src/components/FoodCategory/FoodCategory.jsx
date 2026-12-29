import React from 'react';

import {
    Utensils,
    Leaf,
    Drumstick,
    CookingPot,
    Sandwich,
    Coffee
} from 'lucide-react';

import './FoodCategory.css';

function FoodCategory({ activeCategory, setActiveCategory }) {

    const categories = [
        { id: 1, name: 'All Items', icon: Utensils },
        { id: 2, name: 'Veg', icon: Leaf },
        { id: 3, name: 'Non-Veg', icon: Drumstick },
        { id: 4, name: 'Biryani', icon: CookingPot },
        { id: 5, name: 'Parotta', icon: Sandwich },
        { id: 6, name: 'Snacks', icon: Coffee }
    ];

    return (
        <section className="food-category">

            {/* Section Heading */}

            <h2 className="category-title">Food Menu</h2>

            {/* Category Buttons */}

            <div className="category-list">

                {categories.map((category) => {

                    const Icon = category.icon;

                    return (
                        <button
                            type="button"
                            key={category.id}
                            className={`category-btn ${
                                activeCategory === category.name
                                    ? 'active'
                                    : ''
                            }`}
                            onClick={() =>
                                setActiveCategory(category.name)
                            }
                            aria-pressed={
                                activeCategory === category.name
                            }
                        >
                            <Icon />
                            <span>{category.name}</span>
                        </button>
                    );
                })}

            </div>

        </section>
    );
}

export default FoodCategory;
