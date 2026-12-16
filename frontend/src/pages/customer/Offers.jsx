import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgePercent,
  Check,
  CheckCircle2,
  Copy,
  Flame,
  Gift,
  Percent,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import "../../styles/offer.css";

/* ---------------------------------------------------------
   DATA — sample offers. Validate codes on your backend.
   theme -> burgundy | gold | green | rose | amber | wine
--------------------------------------------------------- */
const offers = [
  {
    id: 1,
    category: "Popular",
    label: "Best seller",
    title: "Flat 20% off",
    description: "A tasty discount on your favourite meals.",
    code: "TASTY20",
    discount: "20%",
    unit: "OFF",
    minimum: "Min. order ₹299",
    icon: Percent,
    theme: "burgundy",
    button: "Claim offer",
  },
  {
    id: 2,
    category: "New User",
    label: "Welcome offer",
    title: "Welcome to TastyRoute",
    description: "Get a special discount on your first order.",
    code: "WELCOME50",
    discount: "₹50",
    unit: "OFF",
    minimum: "Min. order ₹249",
    icon: Gift,
    theme: "gold",
    button: "Get welcome deal",
  },
  {
    id: 3,
    category: "Delivery",
    label: "Delivery deal",
    title: "Free delivery",
    description: "Skip the delivery charges on your next order.",
    code: "FREEDEL",
    discount: "FREE",
    unit: "DELIVERY",
    minimum: "Min. order ₹199",
    icon: Truck,
    theme: "green",
    button: "Unlock free delivery",
  },
  {
    id: 4,
    category: "Popular",
    label: "Foodie special",
    title: "Flat 15% off",
    description: "Make lunch and dinner a little more rewarding.",
    code: "FOODIE15",
    discount: "15%",
    unit: "OFF",
    minimum: "Min. order ₹399",
    icon: UtensilsCrossed,
    theme: "rose",
    button: "Explore deal",
  },
  {
    id: 5,
    category: "Payment",
    label: "Payment offer",
    title: "Save ₹100",
    description: "Apply at checkout for extra savings.",
    code: "SAVE100",
    discount: "₹100",
    unit: "OFF",
    minimum: "Min. order ₹599",
    icon: Wallet,
    theme: "wine",
    button: "Save now",
  },
  {
    id: 6,
    category: "Popular",
    label: "Weekend special",
    title: "Flat 10% off",
    description: "A weekend treat on food you already love.",
    code: "WEEKEND10",
    discount: "10%",
    unit: "OFF",
    minimum: "Min. order ₹299",
    icon: Flame,
    theme: "amber",
    button: "Grab the deal",
  },
];

const filters = ["All Offers", "Popular", "New User", "Delivery", "Payment"];

const benefits = [
  { title: "Exclusive discounts", detail: "Save on selected orders", Icon: BadgePercent, tone: "red" },
  { title: "Delivery deals", detail: "Spend less on delivery", Icon: Truck, tone: "green" },
  { title: "Special rewards", detail: "More reasons to order", Icon: Gift, tone: "gold" },
  { title: "Easy ordering", detail: "Order in a few taps", Icon: ShoppingBag, tone: "red" },
];

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=85";

const Offers = () => {
  const [activeFilter, setActiveFilter] = useState("All Offers");
  const [copiedCode, setCopiedCode] = useState("");
  const [toastCode, setToastCode] = useState("");
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const filteredOffers =
    activeFilter === "All Offers"
      ? offers
      : offers.filter((offer) => offer.category === activeFilter);

  const handleCopyCode = async (code) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(code);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = code;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textArea);
        if (!successful) throw new Error("Unable to copy coupon code.");
      }

      setCopiedCode(code);
      setToastCode(code);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopiedCode("");
        setToastCode("");
      }, 2200);
    } catch (error) {
      console.error("Could not copy coupon code:", error);
      window.prompt("Copy this coupon code:", code);
    }
  };

  /* codes repeated twice so the marquee loops seamlessly */
  const marqueeItems = [...offers, ...offers];

  return (
    <main className="ofr-page">
      <div className="ofr-shell">
        {/* ===================== HERO ===================== */}
        <section className="ofr-hero">
          <div className="ofr-hero-copy">
            <span className="ofr-badge">
              <Sparkles size={15} aria-hidden="true" />
              Deals, just for you
            </span>

            <h1 className="ofr-heading">
              <span className="ofr-line ofr-line-1">Good food.</span>
              <span className="ofr-line ofr-line-2">Great offers.</span>
            </h1>

            <p className="ofr-hero-text">
              Pick a coupon, copy the code and apply it at checkout. Every
              order on TastyRoute can cost a little less.
            </p>

            <div className="ofr-hero-actions">
              <a href="#all-offers" className="ofr-btn-gold">
                Explore offers
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <span className="ofr-hero-note">
                <Gift size={16} aria-hidden="true" />
                {offers.length} coupons live right now
              </span>
            </div>
          </div>

          <div className="ofr-hero-visual" aria-hidden="true">
            <div className="ofr-glow" />

            <div className="ofr-photo">
              <img src={HERO_IMAGE} alt="" />
              <div className="ofr-photo-label">
                <span className="ofr-photo-icon">
                  <Flame size={18} />
                </span>
                <span>
                  <strong>Hot deals</strong>
                  <small>Fresh savings daily</small>
                </span>
              </div>
            </div>

            <div className="ofr-seal">
              <span>Up to</span>
              <strong>50%</strong>
              <small>off*</small>
            </div>

            <div className="ofr-hero-tag">
              <Tag size={15} />
              Use your coupon
            </div>

            <span className="ofr-spark ofr-spark-1">✦</span>
            <span className="ofr-spark ofr-spark-2">✦</span>
            <span className="ofr-spark ofr-spark-3">✦</span>
          </div>
        </section>

        {/* ===================== CODE MARQUEE ===================== */}
        <div className="ofr-marquee" aria-hidden="true">
          <div className="ofr-marquee-track">
            {marqueeItems.map((offer, index) => (
              <span className="ofr-marquee-item" key={`${offer.id}-${index}`}>
                <Sparkles size={13} />
                <b>{offer.code}</b>
                {offer.discount} {offer.unit.toLowerCase()}
              </span>
            ))}
          </div>
        </div>

        {/* ===================== BENEFITS ===================== */}
        <section className="ofr-benefits" aria-label="Offer benefits">
          {benefits.map(({ title, detail, Icon, tone }) => (
            <div className="ofr-benefit" key={title}>
              <span className={`ofr-benefit-icon ofr-tone-${tone}`}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ===================== OFFERS LISTING ===================== */}
        <section className="ofr-listing" id="all-offers">
          <div className="ofr-section-head">
            <div>
              <h2>
                Offers <span>you'll love</span>
              </h2>
              <p>Copy a code, then check eligibility at checkout.</p>
            </div>

            <span className="ofr-count">
              <Tag size={15} aria-hidden="true" />
              {filteredOffers.length} {filteredOffers.length === 1 ? "offer" : "offers"}
            </span>
          </div>

          <div className="ofr-filters" role="group" aria-label="Filter offers">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`ofr-chip ${activeFilter === filter ? "active" : ""}`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* key on the grid replays the entrance whenever the filter changes */}
          <div className="ofr-grid" key={activeFilter}>
            {filteredOffers.map((offer, index) => {
              const OfferIcon = offer.icon;
              const isCopied = copiedCode === offer.code;

              return (
                <article
                  className={`ofr-ticket ofr-theme-${offer.theme}`}
                  key={offer.id}
                  style={{ "--i": index }}
                >
                  {/* STUB */}
                  <div className="ofr-stub">
                    <OfferIcon className="ofr-stub-watermark" size={74} strokeWidth={1.4} aria-hidden="true" />
                    <span className="ofr-stub-icon">
                      <OfferIcon size={17} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <strong className="ofr-stub-value">{offer.discount}</strong>
                    <span className="ofr-stub-unit">{offer.unit}</span>
                  </div>

                  {/* MAIN */}
                  <div className="ofr-main">
                    <span className="ofr-tag">
                      <Sparkles size={11} aria-hidden="true" />
                      {offer.label}
                    </span>

                    <h3>{offer.title}</h3>
                    <p className="ofr-desc">{offer.description}</p>

                    <span className="ofr-min">
                      <ShoppingBag size={13} aria-hidden="true" />
                      {offer.minimum}
                    </span>

                    <div className="ofr-code-row">
                      <span className="ofr-code">{offer.code}</span>

                      <button
                        type="button"
                        className={`ofr-copy ${isCopied ? "copied" : ""}`}
                        onClick={() => handleCopyCode(offer.code)}
                        aria-label={`Copy coupon ${offer.code}`}
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                        {isCopied ? "Copied" : "Copy"}
                      </button>
                    </div>

                    <Link to="/menu" className="ofr-cta">
                      {offer.button}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredOffers.length === 0 && (
            <div className="ofr-empty">
              <Tag size={30} aria-hidden="true" />
              <h3>No offers in this category</h3>
              <p>Try another category to see available deals.</p>
              <button type="button" onClick={() => setActiveFilter("All Offers")}>
                View all offers
              </button>
            </div>
          )}
        </section>

        {/* ===================== PROMO BANNER ===================== */}
        <section className="ofr-promo">
          <span className="ofr-promo-icon" aria-hidden="true">
            <Gift size={28} />
          </span>

          <div className="ofr-promo-copy">
            <h2>Cravings are better with savings.</h2>
            <p>Browse the menu and pick something delicious for your next order.</p>
          </div>

          <Link to="/menu" className="ofr-promo-btn">
            Explore menu
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>

        {/* ===================== TERMS ===================== */}
        <section className="ofr-terms">
          <h3>Offer information</h3>
          <p>
            Offers shown here are sample promotional content for the
            TastyRoute interface. Coupon codes, discounts, minimum order
            values and eligibility must be configured and validated by your
            backend before they can be redeemed on real orders. Offers may not
            be combined unless your offer terms allow it.
          </p>
        </section>
      </div>

      {/* COPY TOAST */}
      {toastCode && (
        <div className="ofr-toast" role="status" aria-live="polite" key={toastCode}>
          <CheckCircle2 size={20} aria-hidden="true" />
          <div>
            <strong>Code copied</strong>
            <span>{toastCode} is ready to paste at checkout</span>
          </div>
        </div>
      )}
    </main>
  );
};

export default Offers;
