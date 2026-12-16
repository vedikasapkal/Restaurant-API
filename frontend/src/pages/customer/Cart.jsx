import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  Check,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  StickyNote,
  Tag,
  Ticket,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "../../context/CartContext.jsx";
import "../../styles/cart.css";

/* ---------------------------------------------------------
   FEES
--------------------------------------------------------- */
const DELIVERY_FEE = 30;
const PLATFORM_FEE = 10;

/* ---------------------------------------------------------
   COUPONS — same codes as the Offers page.
   type: "percent" | "flat" | "delivery"
   NOTE: validate these on your backend before real orders.
--------------------------------------------------------- */
const COUPONS = [
  { code: "TASTY20", type: "percent", value: 20, min: 299, title: "Flat 20% off", desc: "On your whole order" },
  { code: "WELCOME50", type: "flat", value: 50, min: 249, title: "₹50 off", desc: "Welcome offer" },
  { code: "FREEDEL", type: "delivery", value: 0, min: 199, title: "Free delivery", desc: "Skip the delivery charge" },
  { code: "FOODIE15", type: "percent", value: 15, min: 399, title: "Flat 15% off", desc: "Foodie special" },
  { code: "SAVE100", type: "flat", value: 100, min: 599, title: "Save ₹100", desc: "Payment offer" },
  { code: "WEEKEND10", type: "percent", value: 10, min: 299, title: "Flat 10% off", desc: "Weekend special" },
];

const COUPON_KEY = "tr_coupon";
const NOTE_KEY = "tr_cart_note";

/* safe localStorage helpers */
const readStore = (key) => {
  try {
    return window.localStorage.getItem(key) || "";
  } catch {
    return "";
  }
};

const writeStore = (key, value) => {
  try {
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch {
    /* storage unavailable — ignore */
  }
};

const findCoupon = (code) => COUPONS.find((coupon) => coupon.code === code);

const couponDiscount = (coupon, subtotal) => {
  if (!coupon) return 0;
  if (coupon.type === "percent") return Math.round((subtotal * coupon.value) / 100);
  if (coupon.type === "flat") return Math.min(coupon.value, subtotal);
  return 0;
};

/* image can be a URL (from Home top picks) or an emoji (older menu data) */
const Thumb = ({ image, name }) => {
  const [broken, setBroken] = useState(false);
  const isUrl = typeof image === "string" && /^(https?:)?\/\//.test(image);

  if (isUrl && !broken) {
    return <img src={image} alt={name} loading="lazy" onError={() => setBroken(true)} />;
  }

  return <span className="crt-thumb-emoji">{!isUrl && image ? image : "🍽️"}</span>;
};

const Cart = () => {
  const { items, updateQty, removeItem, subtotal, clearCart } = useCart();

  const [appliedCode, setAppliedCode] = useState(() => readStore(COUPON_KEY));
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const [shakeKey, setShakeKey] = useState(0);
  const [note, setNote] = useState(() => readStore(NOTE_KEY));
  const [removingId, setRemovingId] = useState(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (text) => {
    clearTimeout(toastTimer.current);
    setToast(text);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  /* ---------------- MONEY ---------------- */

  const hasItems = items.length > 0;
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const coupon = findCoupon(appliedCode);

  const deliveryFee = hasItems ? DELIVERY_FEE : 0;
  const platformFee = hasItems ? PLATFORM_FEE : 0;

  const discount = couponDiscount(coupon, subtotal);
  const deliveryDiscount = coupon?.type === "delivery" ? deliveryFee : 0;
  const totalSavings = discount + deliveryDiscount;
  const total = Math.max(0, subtotal - discount + deliveryFee - deliveryDiscount + platformFee);

  /* ---------------- COUPON RULES ---------------- */

  /* drop the coupon automatically if the cart no longer qualifies */
  useEffect(() => {
    if (!appliedCode) return;
    const active = findCoupon(appliedCode);

    if (!active) {
      setAppliedCode("");
      return;
    }

    if (subtotal < active.min) {
      setAppliedCode("");
      if (hasItems) showToast(`${active.code} removed — minimum order is ₹${active.min}`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtotal]);

  useEffect(() => writeStore(COUPON_KEY, appliedCode), [appliedCode]);
  useEffect(() => writeStore(NOTE_KEY, note), [note]);

  const failCoupon = (message) => {
    setCouponError(message);
    setShakeKey((key) => key + 1);
  };

  const applyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase();

    if (!code) return failCoupon("Enter a coupon code");

    const match = findCoupon(code);
    if (!match) return failCoupon("That code isn't valid. Check it and try again.");

    if (subtotal < match.min) {
      return failCoupon(`Add ₹${match.min - subtotal} more to use ${match.code}`);
    }

    setAppliedCode(match.code);
    setCouponInput("");
    setCouponError("");

    const saved =
      match.type === "delivery" ? deliveryFee : couponDiscount(match, subtotal);
    showToast(`${match.code} applied — you save ₹${saved}`);
    return null;
  };

  const removeCoupon = () => {
    setAppliedCode("");
    setCouponError("");
    showToast("Coupon removed");
  };

  /* next coupon the customer can still unlock */
  const nextLocked = useMemo(
    () =>
      COUPONS.filter((c) => c.min > subtotal).sort((a, b) => a.min - b.min)[0] || null,
    [subtotal]
  );

  const unlockPercent = nextLocked ? Math.min(100, Math.round((subtotal / nextLocked.min) * 100)) : 100;

  /* ---------------- ITEM ACTIONS ---------------- */

  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      removeItem(id);
      setRemovingId(null);
    }, 280);
  };

  const handleQty = (item, nextQty) => {
    if (nextQty < 1) handleRemove(item.id);
    else updateQty(item.id, nextQty);
  };

  const handleClear = () => {
    if (typeof clearCart === "function") {
      if (window.confirm("Remove all items from your cart?")) clearCart();
    } else {
      items.forEach((item) => removeItem(item.id));
    }
  };

  const checkoutState = {
    coupon: coupon ? coupon.code : null,
    discount,
    deliveryDiscount,
    deliveryFee,
    platformFee,
    total,
    note,
  };

  /* ---------------- EMPTY ---------------- */

  if (!hasItems) {
    return (
      <main className="crt-page">
        <div className="crt-shell">
          <section className="crt-empty">
            <span className="crt-empty-icon">
              <ShoppingBag size={44} />
            </span>
            <h1>Your cart is empty</h1>
            <p>Looks like you haven't added anything yet. Pick something tasty from the menu.</p>
            <Link to="/menu" className="crt-btn-gold">
              Browse restaurants
              <ArrowRight size={17} />
            </Link>
          </section>
        </div>
      </main>
    );
  }

  /* ---------------- RENDER ---------------- */

  return (
    <main className="crt-page">
      <div className="crt-shell">
        {/* ===================== HEADER ===================== */}
        <section className="crt-hero">
          <div>
            <span className="crt-badge">
              <Sparkles size={14} />
              Your order
            </span>
            <h1>Your cart</h1>
            <p>
              {itemCount} {itemCount === 1 ? "item" : "items"} ready for checkout
            </p>
          </div>

          <div className="crt-hero-side">
            {nextLocked ? (
              <div className="crt-unlock">
                <p>
                  Add <b>₹{nextLocked.min - subtotal}</b> more to unlock <b>{nextLocked.code}</b>
                </p>
                <div className="crt-bar" role="progressbar" aria-valuenow={unlockPercent} aria-valuemin={0} aria-valuemax={100}>
                  <span style={{ width: `${unlockPercent}%` }} />
                </div>
              </div>
            ) : (
              <div className="crt-unlock crt-unlock-done">
                <p>
                  <CheckCircle2 size={16} /> All offers unlocked for this order
                </p>
                <div className="crt-bar">
                  <span style={{ width: "100%" }} />
                </div>
              </div>
            )}

            <Link to="/menu" className="crt-btn-ghost-light">
              Continue shopping
            </Link>
          </div>
        </section>

        <div className="crt-layout">
          {/* ===================== LEFT: ITEMS ===================== */}
          <div className="crt-col">
            <section className="crt-card">
              <div className="crt-card-head">
                <h2>
                  Items <span>({itemCount})</span>
                </h2>
                <button type="button" className="crt-clear" onClick={handleClear}>
                  <Trash2 size={14} />
                  Clear cart
                </button>
              </div>

              <ul className="crt-list">
                {items.map((item, index) => (
                  <li
                    key={item.id}
                    className={`crt-item ${removingId === item.id ? "removing" : ""}`}
                    style={{ "--i": index }}
                  >
                    <div className="crt-thumb">
                      <Thumb image={item.image} name={item.name} />
                    </div>

                    <div className="crt-item-body">
                      <div className="crt-item-top">
                        <div>
                          <h3>{item.name}</h3>
                          {item.restaurant && (
                            <p>
                              <Store size={12} />
                              {item.restaurant}
                            </p>
                          )}
                          <span className="crt-unit">₹{item.price} each</span>
                        </div>

                        <button
                          type="button"
                          className="crt-remove"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => handleRemove(item.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="crt-item-bottom">
                        <div className="crt-qty">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => handleQty(item, item.qty - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span key={item.qty}>{item.qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => handleQty(item, item.qty + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <strong className="crt-line-total">₹{item.price * item.qty}</strong>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {/* ---------- note ---------- */}
            <section className="crt-card crt-note">
              <label htmlFor="crt-note">
                <StickyNote size={16} />
                Add a note for the restaurant
              </label>
              <textarea
                id="crt-note"
                rows={2}
                maxLength={160}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Less spicy, no onions, extra napkins..."
              />
              <span className="crt-note-count">{note.length}/160</span>
            </section>
          </div>

          {/* ===================== RIGHT: COUPON + PRICE ===================== */}
          <aside className="crt-col crt-side">
            {/* ---------- coupon ---------- */}
            <section className="crt-card crt-coupon">
              <div className="crt-card-head">
                <h2>
                  <BadgePercent size={19} />
                  Apply coupon
                </h2>
              </div>

              {coupon ? (
                <div className="crt-applied">
                  <span className="crt-applied-icon">
                    <Check size={18} strokeWidth={3} />
                  </span>
                  <div>
                    <strong>{coupon.code} applied</strong>
                    <span>
                      {coupon.type === "delivery"
                        ? `Delivery fee waived — saving ₹${deliveryDiscount}`
                        : `You are saving ₹${discount}`}
                    </span>
                  </div>
                  <button type="button" onClick={removeCoupon} aria-label="Remove coupon">
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="crt-coupon-form" key={shakeKey}>
                    <div className={`crt-coupon-field ${couponError ? "error shake" : ""}`}>
                      <Tag size={16} />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(event) => {
                          setCouponInput(event.target.value.toUpperCase());
                          setCouponError("");
                        }}
                        onKeyDown={(event) => event.key === "Enter" && applyCoupon(couponInput)}
                        placeholder="Enter coupon code"
                        aria-label="Coupon code"
                        aria-invalid={Boolean(couponError)}
                        maxLength={16}
                      />
                      <button type="button" onClick={() => applyCoupon(couponInput)}>
                        Apply
                      </button>
                    </div>
                  </div>

                  {couponError && (
                    <p className="crt-coupon-error" role="alert">
                      {couponError}
                    </p>
                  )}
                </>
              )}

              <div className="crt-offers-title">
                <Ticket size={14} />
                Available for you
              </div>

              <ul className="crt-offers">
                {COUPONS.map((offer) => {
                  const locked = subtotal < offer.min;
                  const isApplied = appliedCode === offer.code;

                  return (
                    <li key={offer.code} className={`crt-offer ${locked ? "locked" : ""} ${isApplied ? "applied" : ""}`}>
                      <div className="crt-offer-main">
                        <strong>{offer.code}</strong>
                        <span>
                          {offer.title} · {offer.desc}
                        </span>
                        <small>
                          {locked ? `Add ₹${offer.min - subtotal} more` : `Min. order ₹${offer.min}`}
                        </small>
                      </div>

                      <button
                        type="button"
                        disabled={locked || isApplied}
                        onClick={() => applyCoupon(offer.code)}
                      >
                        {isApplied ? "Applied" : locked ? "Locked" : "Apply"}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* ---------- price details ---------- */}
            <section className="crt-card crt-summary">
              <div className="crt-card-head">
                <h2>Price details</h2>
              </div>

              <div className="crt-row">
                <span>Item total</span>
                <strong>₹{subtotal}</strong>
              </div>

              {coupon && discount > 0 && (
                <div className="crt-row crt-save">
                  <span>Coupon ({coupon.code})</span>
                  <strong>−₹{discount}</strong>
                </div>
              )}

              <div className="crt-row">
                <span>
                  <Truck size={14} />
                  Delivery charges
                </span>
                {deliveryDiscount > 0 ? (
                  <strong className="crt-free">
                    <s>₹{deliveryFee}</s> Free
                  </strong>
                ) : (
                  <strong>₹{deliveryFee}</strong>
                )}
              </div>

              <div className="crt-row">
                <span>Platform fee</span>
                <strong>₹{platformFee}</strong>
              </div>

              <div className="crt-total">
                <span>Total</span>
                <strong key={total}>₹{total.toFixed(0)}</strong>
              </div>

              {totalSavings > 0 && (
                <div className="crt-saved">
                  <Gift size={16} />
                  You saved ₹{totalSavings} on this order
                </div>
              )}

              <Link to="/checkout" state={checkoutState} className="crt-checkout">
                Proceed to checkout
                <ArrowRight size={18} />
              </Link>

              <p className="crt-secure">
                <ShieldCheck size={14} />
                Safe and secure payments
              </p>
            </section>
          </aside>
        </div>
      </div>

      {toast && (
        <div className="crt-toast" role="status" aria-live="polite" key={toast}>
          <CheckCircle2 size={20} />
          <span>{toast}</span>
        </div>
      )}
    </main>
  );
};

export default Cart;
