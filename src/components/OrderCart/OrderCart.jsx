import React from 'react';
import {
    ShoppingCart,
    Plus,
    Minus,
    Trash2,
    ReceiptText,
    Banknote,
    QrCode,
    CreditCard
} from 'lucide-react';
import { generateBill } from '../../utils/generateBill';

import './OrderCart.css';

// ===== Order Cart Component =====

function OrderCart({
    cart,
    onAdd,
    onDecrease,
    onRemove,
    onClear,
    totalAmount,
    totalItems,

    discount,
    setDiscount,
    discountAmount,
    grandTotal,

    paymentMethod,
    setPaymentMethod,
    cashReceived,
    setCashReceived,
    balanceAmount,
    canGenerateBill
}) {

    // ===== Payment Methods =====

    const paymentMethods = [
        {
            id: 1,
            name: 'Cash',
            icon: Banknote
        },
        {
            id: 2,
            name: 'UPI',
            icon: QrCode
        },
        {
            id: 3,
            name: 'Card',
            icon: CreditCard
        }
    ];

        // ===== 02. Handle Generate Bill (NEW) =====

    const handleGenerateBill = () => {

        if (!canGenerateBill) return;

        generateBill({
            cart,
            totalAmount,
            discount,
            discountAmount,
            grandTotal,
            paymentMethod,
            cashReceived,
            balanceAmount
        });
    };

    // ===== 03. Return JSX =====
    return (
        <aside className="order-cart">

            {/* ===== 01. Cart Heading ===== */}

            <div className="cart-heading">

                <h2>
                    <ShoppingCart />
                    Current Order
                </h2>

                <p>{totalItems} items added</p>

            </div>

            {/* ===== 02. Cart Items ===== */}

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

                            {/* Food Image & Details */}

                            <div className="cart-item-top">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <p>₹{item.price} / item</p>
                                </div>

                                {/* Remove Item */}

                                <button
                                    type="button"
                                    className="remove-item"
                                    aria-label={`Remove ${item.name}`}
                                    onClick={() => onRemove(item.id)}
                                >
                                    <Trash2 />
                                </button>

                            </div>

                            {/* Quantity & Item Total */}

                            <div className="cart-item-bottom">

                                <div className="quantity-control">

                                    <button
                                        type="button"
                                        aria-label={`Decrease ${item.name}`}
                                        onClick={() => onDecrease(item.id)}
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

            {/* ===== 03. Billing Summary ===== */}

            <div className="cart-summary">

                {/* Subtotal */}

                <div className="cart-subtotal">
                    <span>Subtotal</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                </div>

                {/* ===== 04. Discount Input (NEW) ===== */}

                <div className="cart-discount">

                    <label htmlFor="order-discount">
                        Discount (%)
                    </label>

                    <input
                        id="order-discount"
                        type="number"
                        min="0"
                        max="100"
                        value={discount}
                        disabled={cart.length === 0}
                        onChange={(e) =>
                            setDiscount(
                                Math.min(
                                    100,
                                    Math.max(0, Number(e.target.value))
                                )
                            )
                        }
                    />

                </div>

                {/* ===== 05. Discount Amount (NEW) ===== */}

                <div className="cart-discount-amount">

                    <span>Discount Amount</span>

                    <span>
                        - ₹{discountAmount.toFixed(2)}
                    </span>

                </div>

                {/* ===== Grand Total ===== */}

                <div className="cart-total">
                    <span>Grand Total</span>
                    <strong>₹{grandTotal.toFixed(2)}</strong>
                </div>

                
                {/* ===== Payment Method Section (NEW) ===== */}

                <div className="payment-section">

                    <h4>Payment Method</h4>

                    <div className="payment-methods">

                        {paymentMethods.map((method) => {

                            const Icon = method.icon;

                            return (
                                <button
                                    type="button"
                                    key={method.id}
                                    className={`payment-btn ${
                                        paymentMethod === method.name
                                            ? 'active'
                                            : ''
                                    }`}
                                    aria-pressed={
                                        paymentMethod === method.name
                                    }
                                    onClick={() => {
                                        setPaymentMethod(method.name);
                                        setCashReceived('');
                                    }}
                                >
                                    <Icon />
                                    <span>{method.name}</span>
                                </button>
                            );
                        })}

                    </div>

                </div>

                {/* ===== Cash Payment Section (NEW) ===== */}

                {paymentMethod === 'Cash' && (

                    <div className="cash-payment">

                        <label htmlFor="cash-received">
                            Cash Received
                        </label>

                        <input
                            id="cash-received"
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Enter amount"
                            value={cashReceived}
                            disabled={cart.length === 0}
                            onChange={(e) =>
                                setCashReceived(e.target.value)
                            }
                        />

                        <div className="balance-amount">

                            <span>Balance Amount</span>

                            <strong>
                                ₹{balanceAmount.toFixed(2)}
                            </strong>

                        </div>

                    </div>

                )}
        

                {/* ===== Generate Bill PDF (UPDATED) ===== */}

                
                {/* ===== Cart Action Buttons ===== */}

                <div className="cart-actions">

                    {/* Generate Bill Button */}

                    <button
                        type="button"
                        className="generate-bill-btn"
                        disabled={!canGenerateBill}
                        onClick={handleGenerateBill}
                    >
                        <ReceiptText />
                        Generate Bill
                    </button>

                    {/* Clear Order Button */}

                    <button
                        type="button"
                        className="clear-order-btn"
                        disabled={cart.length === 0}
                        onClick={onClear}
                        title="Clear Order"
                        aria-label="Clear Order"
                    >
                        <Trash2 />
                    </button>

            </div>


            </div>
 
        </aside>
    );
}

export default OrderCart;
