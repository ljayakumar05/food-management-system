import React from 'react';
import { Plus } from 'lucide-react';

import './FoodCard.css';

function FoodCard({ food, onAdd }) {

    return (
        <article className="food-card">

            {/* Food Image */}

            <div className="food-image">
                <img
                    src={food.image}
                    alt={food.name}
                    loading="lazy"
                />
            </div>

            {/* Food Details */}

            <div className="food-details">

                {/* Veg / Non-Veg */}

                <div
                    className={`food-type ${
                        food.type === 'Veg'
                            ? 'veg'
                            : 'non-veg'
                    }`}
                >
                    <span className="food-indicator"></span>

                    {food.type}
                </div>

                {/* Food Name */}

                <h3 className="food-name">
                    {food.name}
                </h3>

                {/* Food Category */}

                <p className="food-card-category">
                    {food.category}
                </p>

                {/* Price and Add Button */}

                <div className="food-card-footer">

                    <span className="food-price">
                        ₹{food.price}
                    </span>

                    <button
                        type="button"
                        className="food-add-btn"
                        disabled={!food.available}
                        onClick={() => onAdd(food)}
                    >
                        <Plus />

                        {food.available
                            ? 'Add'
                            : 'Unavailable'}
                    </button>

                </div>

            </div>

        </article>
    );
}

export default FoodCard;
