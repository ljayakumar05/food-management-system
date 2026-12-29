import React from 'react';
import FoodCard from '../FoodCard/FoodCard';

import './FoodList.css';

function FoodList({ foods, onAdd }) {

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
