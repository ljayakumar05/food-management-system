
import React from 'react';

import {
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    ReceiptText
} from 'lucide-react';

import './OrderCart.css';

function OrderCart({
    cart,
    onAdd,
    onDecrease,
    onRemove,
    onClear,
    totalAmount,
    totalItems
}) {

    return (
        <aside className="order-cart">

            {/* Cart Heading */}

            <div className="cart-heading">

                <h2>
                    <ShoppingCart />
                    Current Order
                </h2>

                <p>{totalItems} items added</p>

            </div>

            {/* Cart Items */}

            <div className="cart-items">

                {cart.length === 0 ? (

                    <div className="empty-cart">
                        <ShoppingCart />
                        <h3>No items added</h3>
                        <p>Select food items to start an order</p>
                    </div>

                ) : (

                    cart.map((item) => (

                        <div
                            className="cart-item"
                            key={item.id}
                        >

                            <div className="cart-item-top">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <p>₹{item.price} / item</p>
                                </div>

                                <button
                                    type="button"
                                    className="remove-item"
                                    aria-label={`Remove ${item.name}`}
                                    onClick={() => onRemove(item.id)}
                                >
                                    <Trash2 />
                                </button>

                            </div>

                            <div className="cart-item-bottom">

                                <div className="quantity-control">

                                    <button
                                        type="button"
                                        aria-label={`Decrease ${item.name}`}
                                        onClick={() =>
                                            onDecrease(item.id)
                                        }
                                    >
                                        <Minus />
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        type="button"
                                        aria-label={`Increase ${item.name}`}
                                        onClick={() => onAdd(item)}
                                    >
                                        <Plus />
                                    </button>

                                </div>

                                <strong>
                                    ₹{item.price * item.quantity}
                                </strong>

                            </div>

                        </div>

                    ))
                )}

            </div>

            {/* Billing Summary */}

            <div className="cart-summary">

                <div className="cart-subtotal">
                    <span>Subtotal</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                </div>

                <div className="cart-total">
                    <span>Total Amount</span>
                    <strong>₹{totalAmount.toFixed(2)}</strong>
                </div>

                <button
                    type="button"
                    className="generate-bill-btn"
                    disabled={cart.length === 0}
                    onClick={() =>
                        console.log('Order:', cart, totalAmount)
                    }
                >
                    <ReceiptText />
                    Generate Bill
                </button>

                <button
                    type="button"
                    className="clear-order-btn"
                    disabled={cart.length === 0}
                    onClick={onClear}
                >
                    <Trash2 />
                    Clear Order
                </button>

            </div>

        </aside>
    );
}

export default OrderCart;
