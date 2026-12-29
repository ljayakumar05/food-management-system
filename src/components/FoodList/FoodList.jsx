import React from 'react';
import { SearchX } from 'lucide-react';

import FoodCard from '../FoodCard/FoodCard';

import './FoodList.css';

function FoodList({ foods, onAdd }) {

    if (foods.length === 0) {

        return (
            <div className="no-food-items">

                <SearchX />

                <h3>No food items found</h3>

                <p>Try another search or category.</p>

            </div>
        );
    }

    return (
        <div className="food-grid">

            {foods.map((food) => (

                <FoodCard
                    key={food.id}
                    food={food}
                    onAdd={onAdd}
                />

            ))}

        </div>
    );
}

export default FoodList;
