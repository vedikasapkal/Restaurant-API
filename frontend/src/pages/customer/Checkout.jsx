import React, { useState } from "react";
import { CreditCard, MapPin, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import "../../styles/food-delivery.css";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const [payment, setPayment] = useState("card");
  const deliveryFee = 30;
  const platformFee = 10;
  const total = subtotal + deliveryFee + platformFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    clearCart();
    navigate("/track-order");
  };

  return (
    <main className="food-app-shell">
      <section className="restaurant-page checkout-page">
        <div className="section-head">
          <div>
            <span className="eyebrow">Secure checkout</span>
            <h2>Complete your order</h2>
          </div>
          <Link to="/cart" className="secondary-btn">Back to cart</Link>
        </div>

        <form className="checkout-layout" onSubmit={handlePlaceOrder}>
          <div className="card-panel form-panel">
            <div className="checkout-group">
              <h3>Delivery address</h3>
              <div className="field-row">
                <MapPin size={18} />
                <div>
                  <strong>Home</strong>
                  <p>48, Green Park Road, Bengaluru, Karnataka</p>
                </div>
              </div>
            </div>

            <div className="checkout-group">
              <h3>Payment method</h3>
              <div className="payment-options">
                <label className={`payment-option ${payment === "card" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "card"}
                    onChange={() => setPayment("card")}
                  />
                  <CreditCard size={18} />
                  <span>Card</span>
                </label>
                <label className={`payment-option ${payment === "upi" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "upi"}
                    onChange={() => setPayment("upi")}
                  />
                  <ShieldCheck size={18} />
                  <span>UPI</span>
                </label>
              </div>

              {payment === "card" && (
                <div className="checkout-form">
                  <div className="input-grid">
                    <div>
                      <label>Cardholder name</label>
                      <input type="text" defaultValue="Aarav Kumar" required />
                    </div>
                    <div>
                      <label>Card number</label>
                      <input type="text" defaultValue="1234 5678 9012 3456" required />
                    </div>
                  </div>
                  <div className="input-grid two-cols">
                    <div>
                      <label>Expiry</label>
                      <input type="text" defaultValue="09/29" required />
                    </div>
                    <div>
                      <label>CVV</label>
                      <input type="text" defaultValue="831" required />
                    </div>
                  </div>
                </div>
              )}

              {payment === "upi" && (
                <div className="checkout-form">
                  <div className="input-grid">
                    <div>
                      <label>UPI ID</label>
                      <input type="text" placeholder="yourname@upi" required />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="summary-box card-panel">
            <h3>Order details</h3>
            {items.map((item) => (
              <div key={item.id} className="summary-row">
                <span>{item.name} x{item.qty}</span>
                <strong>₹{item.price * item.qty}</strong>
              </div>
            ))}
            <div className="summary-row">
              <span>Delivery Charges</span>
              <strong>₹{deliveryFee}</strong>
            </div>
            <div className="summary-row">
              <span>Platform Fee</span>
              <strong>₹{platformFee}</strong>
            </div>

            <div className="summary-row total-row">
              <span>Total</span>
              <strong>₹{total.toFixed(0)}</strong>
            </div>

            <button type="submit" className="primary-btn checkout-btn" disabled={items.length === 0}>
              Place order
            </button>
          </aside>
        </form>
      </section>
    </main>
  );
};

export default Checkout;
