import React, { useState } from 'react';

import FoodCategory from '../../components/FoodCategory/FoodCategory';
import FoodSearch from '../../components/FoodSearch/FoodSearch';
import FoodList from '../../components/FoodList/FoodList';
import OrderCart from '../../components/OrderCart/OrderCart';

import foodItems from '../../data/foodItems';

import './NewOrder.css';

function NewOrder() {

    const [activeCategory, setActiveCategory] =
        useState('All Items');

    const [searchTerm, setSearchTerm] =
        useState('');

    const [cart, setCart] = useState([]);
    
    // ===== Food Search & Category Filtering =====

    const filteredFoods = foodItems.filter((food) => {

        const matchesCategory =
            activeCategory === 'All Items' ||
            food.category === activeCategory ||
            food.type === activeCategory;

        const matchesSearch = food.name
            .toLowerCase()
            .includes(searchTerm.trim().toLowerCase());

        return matchesCategory && matchesSearch;

    });

    // Add Food to Cart

    const handleAddFood = (food) => {

        if (!food.available) return;

        setCart((prevCart) => {

            const existingItem = prevCart.find(
                (item) => item.id === food.id
            );

            if (existingItem) {

                return prevCart.map((item) =>
                    item.id === food.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                          }
                        : item
                );
            }

            return [
                ...prevCart,
                { ...food, quantity: 1 }
            ];
        });
    };

    // Decrease Quantity

    const handleDecrease = (id) => {

        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                          }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Remove Food

    const handleRemove = (id) => {

        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== id)
        );
    };

    // Clear Order

    const handleClear = () => {
        setCart([]);
    };

    // Calculate Total Amount

    const totalAmount = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    // Calculate Total Quantity

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    
return (
    <section className="new-order">

        <div className="new-order-layout">

            {/* ===== Left Column ===== */}

            <div className="new-order-food">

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

                {/* Food Cards */}

                <FoodList
                    foods={filteredFoods}
                    onAdd={handleAddFood}
                />

            </div>

            {/* ===== Right Column ===== */}

            <OrderCart
                cart={cart}
                onAdd={handleAddFood}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
                onClear={handleClear}
                totalAmount={totalAmount}
                totalItems={totalItems}
            /> 
 
        </div>

    </section>
    );

} 

export default NewOrder;
