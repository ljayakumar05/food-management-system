
import React, { useState } from 'react';

import FoodCategory from '../../components/FoodCategory/FoodCategory';
import FoodSearch from '../../components/FoodSearch/FoodSearch';
import FoodList from '../../components/FoodList/FoodList';

import foodItems from '../../data/foodItems';

import './NewOrder.css';

function NewOrder() {

    const [activeCategory, setActiveCategory] =
        useState('All Items');

    const [searchTerm, setSearchTerm] =
        useState('');

    // Temporary Add Button Function

    const handleAddFood = (food) => {
        console.log('Added Food:', food.name);
    };

    return (
        <section className="new-order">

            {/* Page Heading */}

            <div className="new-order-heading">

                <h1>New Order</h1>

                <p>Create and manage customer orders</p>

            </div>

            {/* Food Search */}

            <FoodSearch
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />

            {/* Food Categories */}

            <FoodCategory
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
            />

            {/* Food List */}

            <FoodList
                foods={foodItems}
                onAdd={handleAddFood}
            />

        </section>
    );
}

export default NewOrder;
