import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bike,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  Clock,
  Copy,
  KeyRound,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  RotateCcw,
  Send,
  Star,
  Store,
  Wallet,
  X,
} from "lucide-react";
import "../../styles/track-order.css";

/* ---------------------------------------------------------
   SETTINGS
   LIVE_DEMO = true  -> the page simulates a live delivery.
   LIVE_DEMO = false -> set `stage` / `progress` from your API
                        (poll or websocket) instead.
--------------------------------------------------------- */
const LIVE_DEMO = true;
const RIDE_MINUTES = 18; /* total time of the "Out for delivery" leg */
const PARTNER_PHONE = "+910000000000"; /* replace with the real partner number */

const STEPS = [
  { title: "Confirmed", time: "11:24 AM", hint: "Restaurant accepted your order", Icon: CheckCircle2 },
  { title: "Preparing", time: "11:27 AM", hint: "Your food is being cooked", Icon: ChefHat },
  { title: "Out for delivery", time: "11:42 AM", hint: "Rohan is on the way", Icon: Bike },
  { title: "Delivered", time: "11:54 AM", hint: "Enjoy your meal", Icon: PackageCheck },
];

const STATUS_COPY = [
  "The restaurant has confirmed your order.",
  "Your food is being freshly prepared.",
  "Your order is on the way.",
  "Your order has been delivered. Enjoy!",
];

const ORDER = {
  restaurant: "Spice Junction",
  placedAt: "21 Sep 2026, 11:24 AM",
  coupon: "TASTY20",
  couponPercent: 20,
  deliveryFee: 0,
  taxPercent: 5,
  pin: "4821",
  payment: "Paid online (UPI)",
  address: "Home · 24, Rose Garden Apartments, MG Road",
  items: [
    { name: "Paneer Butter Masala", qty: 1, price: 160, image: "photo-1631452180519-c014fe946bc7" },
    { name: "Hyderabadi Biryani", qty: 1, price: 180, image: "photo-1563379091339-03246963d51a" },
    { name: "Loaded Cheese Fries", qty: 2, price: 129, image: "photo-1573080496219-bb080dd4f877" },
  ],
};

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=160&q=80`;

const QUICK_REPLIES = ["Please call on arrival", "Leave at the door", "I'm at the gate", "Ring the bell"];

const RING_RADIUS = 44;
const RING_CIRC = 2 * Math.PI * RING_RADIUS;

const TrackOrder = () => {
  const { orderId } = useParams();
  const displayId = orderId || "TR123456";

  const [stage, setStage] = useState(2); /* 0 confirmed · 1 preparing · 2 out · 3 delivered */
  const [progress, setProgress] = useState(35); /* 0-100 along the route */
  const [cancelled, setCancelled] = useState(false);

  const [billOpen, setBillOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatText, setChatText] = useState("");
  const [rating, setRating] = useState(0);
  const [toast, setToast] = useState("");

  const [pos, setPos] = useState({ x: 60, y: 150 });
  const [pathLen, setPathLen] = useState(0);
  const pathRef = useRef(null);
  const toastTimer = useRef(null);

  /* ---------------- LIVE SIMULATION ---------------- */

  useEffect(() => {
    if (!LIVE_DEMO || cancelled || stage >= 3) return undefined;

    if (stage < 2) {
      const timer = setTimeout(() => setStage((s) => s + 1), stage === 0 ? 3500 : 6000);
      return () => clearTimeout(timer);
    }

    const interval = setInterval(() => setProgress((p) => Math.min(100, p + 2)), 1000);
    return () => clearInterval(interval);
  }, [stage, cancelled]);

  useEffect(() => {
    if (stage === 2 && progress >= 100) setStage(3);
  }, [stage, progress]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  /* ---------------- SCOOTER POSITION ON ROUTE ---------------- */

  const routeProgress = stage >= 3 ? 100 : stage < 2 ? 0 : progress;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    const point = path.getPointAtLength((length * routeProgress) / 100);
    setPathLen(length);
    setPos({ x: point.x, y: point.y });
  }, [routeProgress, stage]);

  /* ---------------- DERIVED VALUES ---------------- */

  const minutesLeft = useMemo(() => {
    if (stage >= 3) return 0;
    if (stage === 0) return 30;
    if (stage === 1) return 25;
    return Math.max(1, Math.ceil(RIDE_MINUTES * (1 - progress / 100)));
  }, [stage, progress]);

  const overall = stage < 2 ? [0.08, 0.3][stage] : stage === 2 ? 0.5 + (0.5 * progress) / 100 : 1;

  const bill = useMemo(() => {
    const subtotal = ORDER.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = Math.round((subtotal * ORDER.couponPercent) / 100);
    const tax = Math.round(((subtotal - discount) * ORDER.taxPercent) / 100);
    const total = subtotal - discount + ORDER.deliveryFee + tax;
    return { subtotal, discount, tax, total };
  }, []);

  /* ---------------- HANDLERS ---------------- */

  const showToast = (text) => {
    clearTimeout(toastTimer.current);
    setToast(text);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  };

  const copyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(`#${displayId}`);
      showToast("Order ID copied");
    } catch {
      window.prompt("Copy your order ID:", `#${displayId}`);
    }
  };

  const sendMessage = (text) => {
    const message = text.trim();
    if (!message) return;
    /* TODO: send `message` to your backend / chat service here */
    setChatText("");
    setChatOpen(false);
    showToast("Message sent to Rohan");
  };

  const cancelOrder = () => {
    if (!window.confirm("Cancel this order?")) return;
    /* TODO: call your cancel-order API here */
    setCancelled(true);
    showToast("Order cancelled");
  };

  const replayDemo = () => {
    setCancelled(false);
    setRating(0);
    setProgress(0);
    setStage(0);
  };

  const hideBrokenImage = (event) => {
    event.currentTarget.style.visibility = "hidden";
  };

  const canCancel = !cancelled && stage < 2;
  const statusLabel = cancelled ? "Cancelled" : STEPS[stage].title;
  const arrival = cancelled ? "—" : STEPS[3].time;
  const stateClass = cancelled ? "is-cancelled" : stage >= 3 ? "is-delivered" : "is-live";

  /* ---------------- RENDER ---------------- */

  return (
    <main className={`trk-page ${stateClass}`}>
      <div className="trk-shell">
        {/* ===================== HEADER ===================== */}
        <section className="trk-hero">
          <div className="trk-hero-copy">
            <span className="trk-live">
              <span className="trk-live-dot" />
              {cancelled ? "Order cancelled" : stage >= 3 ? "Order complete" : "Live tracking"}
            </span>

            <h1>Track your order</h1>

            <div className="trk-order-id">
              <strong>Order #{displayId}</strong>
              <button type="button" onClick={copyOrderId} aria-label="Copy order ID">
                <Copy size={14} />
                Copy
              </button>
            </div>

            <p>
              From {ORDER.restaurant} · Placed on {ORDER.placedAt}
            </p>

            <span className="trk-status-pill">{statusLabel}</span>
          </div>

          <div className="trk-eta" aria-live="polite">
            <svg viewBox="0 0 100 100" className="trk-ring" aria-hidden="true">
              <circle cx="50" cy="50" r={RING_RADIUS} className="trk-ring-bg" />
              <circle
                cx="50"
                cy="50"
                r={RING_RADIUS}
                className="trk-ring-fill"
                strokeDasharray={RING_CIRC}
                strokeDashoffset={RING_CIRC * (1 - (cancelled ? 0 : overall))}
              />
            </svg>

            <div className="trk-eta-text">
              {cancelled ? (
                <X size={30} />
              ) : stage >= 3 ? (
                <Check size={32} />
              ) : (
                <>
                  <strong>{minutesLeft}</strong>
                  <span>min</span>
                </>
              )}
            </div>

            <p className="trk-eta-caption">
              {cancelled ? "No delivery" : stage >= 3 ? "Delivered" : `Arriving by ${arrival}`}
            </p>
          </div>
        </section>

        <div className="trk-grid">
          {/* ===================== LEFT COLUMN ===================== */}
          <div className="trk-col">
            {/* ---------- stepper ---------- */}
            <section className="trk-card">
              <div className="trk-card-head">
                <h2>Order progress</h2>
                <span className="trk-clock">
                  <Clock size={14} />
                  {cancelled ? "Stopped" : stage >= 3 ? "Done" : `${minutesLeft} min left`}
                </span>
              </div>

              <div className="trk-steps" style={{ "--stage": cancelled ? 0 : stage }}>
                <div className="trk-track">
                  <div className="trk-track-fill" />
                </div>

                {STEPS.map(({ title, time, hint, Icon }, index) => {
                  const done = !cancelled && index < stage;
                  const current = !cancelled && index === stage && stage < 3;
                  const finished = !cancelled && stage >= 3 && index === 3;

                  return (
                    <div
                      key={title}
                      className={`trk-step ${done || finished ? "done" : ""} ${current ? "current" : ""}`}
                    >
                      <span className="trk-dot">
                        {done || finished ? <Check size={18} strokeWidth={3} /> : <Icon size={18} />}
                      </span>
                      <strong>{title}</strong>
                      <span className="trk-step-time">
                        {done || finished ? time : current ? "In progress" : `Est. ${time}`}
                      </span>
                      <small>{hint}</small>
                    </div>
                  );
                })}
              </div>

              <p className="trk-message">{cancelled ? "This order was cancelled." : STATUS_COPY[stage]}</p>
            </section>

            {/* ---------- map / delivered ---------- */}
            <section className="trk-card trk-map-card">
              {stage >= 3 && !cancelled ? (
                <div className="trk-delivered">
                  <div className="trk-confetti" aria-hidden="true">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <span key={i} style={{ "--x": `${(i * 7.3) % 100}%`, "--d": `${(i % 5) * 0.25}s` }} />
                    ))}
                  </div>

                  <span className="trk-delivered-icon">
                    <PackageCheck size={34} />
                  </span>
                  <h2>Delivered. Enjoy your meal!</h2>
                  <p>How was your order from {ORDER.restaurant}?</p>

                  <div className="trk-stars" role="radiogroup" aria-label="Rate your order">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} star${value > 1 ? "s" : ""}`}
                        className={value <= rating ? "on" : ""}
                        onClick={() => setRating(value)}
                      >
                        <Star size={28} fill={value <= rating ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>

                  {rating > 0 && <p className="trk-thanks">Thanks for rating {rating}/5!</p>}

                  <div className="trk-delivered-actions">
                    <Link to="/menu" className="trk-btn-primary">
                      Order again
                    </Link>
                    {LIVE_DEMO && (
                      <button type="button" className="trk-btn-ghost" onClick={replayDemo}>
                        <RotateCcw size={15} />
                        Replay demo
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="trk-card-head">
                    <h2>Live map</h2>
                    <span className="trk-clock">
                      <MapPin size={14} />
                      {cancelled ? "Unavailable" : stage < 2 ? "Waiting for pickup" : `${Math.round(routeProgress)}% of the way`}
                    </span>
                  </div>

                  <div className="trk-map">
                    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Delivery route map">
                      <defs>
                        <pattern id="trk-grid" width="26" height="26" patternUnits="userSpaceOnUse">
                          <path d="M26 0H0V26" fill="none" stroke="#e8d9a9" strokeWidth="0.6" opacity="0.6" />
                        </pattern>
                      </defs>

                      <rect width="400" height="200" fill="#fbf3df" />
                      <rect width="400" height="200" fill="url(#trk-grid)" />

                      {/* city blocks */}
                      <rect x="20" y="20" width="70" height="42" rx="8" fill="#f2e3b8" />
                      <rect x="110" y="110" width="60" height="50" rx="8" fill="#f2e3b8" />
                      <rect x="220" y="130" width="80" height="45" rx="8" fill="#f2e3b8" />
                      <rect x="250" y="14" width="60" height="38" rx="8" fill="#e9d79f" />
                      <rect x="330" y="110" width="50" height="60" rx="8" fill="#f2e3b8" />
                      <rect x="130" y="16" width="70" height="36" rx="8" fill="#e9d79f" />

                      {/* roads */}
                      <path d="M0 100 H400" stroke="#fff" strokeWidth="9" />
                      <path d="M200 0 V200" stroke="#fff" strokeWidth="9" />
                      <path d="M0 180 L400 30" stroke="#fff" strokeWidth="6" opacity="0.8" />

                      {/* full route (dashed) */}
                      <path
                        ref={pathRef}
                        d="M60 150 C130 150 120 70 190 80 S290 150 340 50"
                        className="trk-route"
                        fill="none"
                      />

                      {/* travelled route */}
                      <path
                        d="M60 150 C130 150 120 70 190 80 S290 150 340 50"
                        className="trk-route-done"
                        fill="none"
                        strokeDasharray={`${(pathLen * routeProgress) / 100} ${pathLen || 1000}`}
                      />

                      {/* restaurant */}
                      <g transform="translate(60 150)">
                        <circle r="20" className="trk-pulse" />
                        <circle r="14" fill="#7a1220" stroke="#fff" strokeWidth="3" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="14">🍽️</text>
                      </g>

                      {/* home */}
                      <g transform="translate(340 50)">
                        <circle r="20" className="trk-pulse trk-pulse-gold" />
                        <circle r="14" fill="#c9a227" stroke="#fff" strokeWidth="3" />
                        <text textAnchor="middle" dominantBaseline="central" fontSize="14">🏠</text>
                      </g>

                      {/* scooter */}
                      {!cancelled && stage >= 2 && (
                        <g className="trk-rider" style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}>
                          <circle r="17" fill="#fffdf8" stroke="#7a1220" strokeWidth="2.5" />
                          <text textAnchor="middle" dominantBaseline="central" fontSize="19">🛵</text>
                        </g>
                      )}
                    </svg>

                    {(cancelled || stage < 2) && (
                      <div className="trk-map-overlay">
                        {cancelled ? "Tracking stopped because the order was cancelled." : "The rider will appear here once your food is picked up."}
                      </div>
                    )}
                  </div>

                  <div className="trk-map-legend">
                    <span>
                      <Store size={14} />
                      {ORDER.restaurant}
                    </span>
                    <span>
                      <MapPin size={14} />
                      Your location
                    </span>
                  </div>
                </>
              )}
            </section>

            {/* ---------- delivery partner ---------- */}
            {!cancelled && stage >= 2 && stage < 3 && (
              <section className="trk-card trk-partner">
                <div className="trk-partner-row">
                  <span className="trk-avatar">RK</span>

                  <div className="trk-partner-info">
                    <strong>Rohan Kumar</strong>
                    <span>
                      <Star size={12} fill="currentColor" /> 4.9 · Delivery partner
                    </span>
                  </div>

                  <div className="trk-partner-actions">
                    <a href={`tel:${PARTNER_PHONE}`} className="trk-icon-btn" aria-label="Call delivery partner">
                      <Phone size={17} />
                    </a>
                    <button
                      type="button"
                      className={`trk-icon-btn ${chatOpen ? "active" : ""}`}
                      onClick={() => setChatOpen((open) => !open)}
                      aria-expanded={chatOpen}
                      aria-label="Message delivery partner"
                    >
                      <MessageCircle size={17} />
                    </button>
                  </div>
                </div>

                {chatOpen && (
                  <div className="trk-chat">
                    <div className="trk-chips">
                      {QUICK_REPLIES.map((reply) => (
                        <button key={reply} type="button" onClick={() => sendMessage(reply)}>
                          {reply}
                        </button>
                      ))}
                    </div>

                    <div className="trk-chat-input">
                      <input
                        type="text"
                        value={chatText}
                        onChange={(event) => setChatText(event.target.value)}
                        onKeyDown={(event) => event.key === "Enter" && sendMessage(chatText)}
                        placeholder="Write a message"
                        aria-label="Message to delivery partner"
                      />
                      <button type="button" onClick={() => sendMessage(chatText)} aria-label="Send message">
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="trk-pin">
                  <KeyRound size={16} />
                  <span>
                    Share this PIN with the partner on delivery: <b>{ORDER.pin}</b>
                  </span>
                </div>
              </section>
            )}
          </div>

          {/* ===================== RIGHT COLUMN ===================== */}
          <aside className="trk-col trk-side">
            <section className="trk-card">
              <div className="trk-card-head">
                <h2>Order summary</h2>
                <span className="trk-rest">
                  <Store size={14} />
                  {ORDER.restaurant}
                </span>
              </div>

              <ul className="trk-items">
                {ORDER.items.map((item) => (
                  <li key={item.name}>
                    <img src={img(item.image)} alt="" loading="lazy" onError={hideBrokenImage} />
                    <div>
                      <strong>{item.name}</strong>
                      <span>Qty {item.qty}</span>
                    </div>
                    <b>₹{item.price * item.qty}</b>
                  </li>
                ))}
              </ul>

              <div className="trk-info">
                <div>
                  <MapPin size={16} />
                  <span>{ORDER.address}</span>
                </div>
                <div>
                  <Wallet size={16} />
                  <span>{ORDER.payment}</span>
                </div>
              </div>

              <button
                type="button"
                className="trk-bill-toggle"
                onClick={() => setBillOpen((open) => !open)}
                aria-expanded={billOpen}
              >
                <span>View bill details</span>
                <ChevronDown size={18} className={billOpen ? "open" : ""} />
              </button>

              <div className={`trk-bill ${billOpen ? "open" : ""}`}>
                <div className="trk-bill-inner">
                  <p><span>Item total</span><span>₹{bill.subtotal}</span></p>
                  <p className="trk-save"><span>Coupon {ORDER.coupon}</span><span>−₹{bill.discount}</span></p>
                  <p><span>Delivery fee</span><span>{ORDER.deliveryFee === 0 ? "Free" : `₹${ORDER.deliveryFee}`}</span></p>
                  <p><span>Taxes ({ORDER.taxPercent}%)</span><span>₹{bill.tax}</span></p>
                </div>
              </div>

              <div className="trk-total">
                <span>Total paid</span>
                <strong>₹{bill.total}</strong>
              </div>

              {canCancel && (
                <button type="button" className="trk-btn-danger" onClick={cancelOrder}>
                  Cancel order
                </button>
              )}

              {cancelled && LIVE_DEMO && (
                <button type="button" className="trk-btn-ghost trk-full" onClick={replayDemo}>
                  <RotateCcw size={15} />
                  Replay demo
                </button>
              )}

              <Link to="/menu" className="trk-btn-outline">
                Back to menu
              </Link>
            </section>
          </aside>
        </div>
      </div>

      {toast && (
        <div className="trk-toast" role="status" aria-live="polite" key={toast}>
          <CheckCircle2 size={20} />
          <span>{toast}</span>
        </div>
      )}
    </main>
  );
};

export default TrackOrder;
