import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Heart,
  Leaf,
  MapPin,
  Search,
  Truck,
  Zap,
  Flame,
  Eye,
  ShoppingCart,
  Plus,
  Star,
  CheckCircle2,
  X,
  Percent,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

import "../../styles/home.css";

/* Change this in one place (or read it from your env file) */
const API_BASE = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://restaurant-api-indol.vercel.app";

/* Trust strip shown under the offers (Fast Delivery / Safe & Secure ...) */
const trustFeatures = [
  { title: "Fast Delivery", detail: "Hot food, on time, always.", Icon: Truck, tone: "red" },
  { title: "Safe & Secure", detail: "Your trust matters.", Icon: ShieldCheck, tone: "red" },
  { title: "Fresh Ingredients", detail: "Quality you can trust.", Icon: Leaf, tone: "green" },
  { title: "24/7 Support", detail: "We're here to help.", Icon: Headphones, tone: "red" },
];

const heroFoodImages = [
  { name: "Burger", src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=85" },
  { name: "Pizza", src: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=500&q=85" },
  { name: "Sushi", src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=85" },
  { name: "Dessert", src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=85" },
  { name: "Grilled steak", src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85" },
];

const dessertTileVideoUrl =
  "https://v1.pinimg.com/videos/iht/expMp4/3b/8c/e6/3b8ce671206e304dffe00141bd215800_720w.mp4";

const FALLBACK_FOOD_IMAGE = heroFoodImages[0].src;

const u = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=90`;

/* Shown only if the API returns no topPicks */
const fallbackTopPicks = [
  { id: "top-paneer-butter-masala", name: "Paneer Butter Masala", restaurant: "Spice Junction", category: "North Indian", price: 160, rating: "4.8", time: "25–35 min", badge: "Popular", image: u("photo-1631452180519-c014fe946bc7") },
  { id: "top-margherita-pizza", name: "Margherita Pizza", restaurant: "Pizza Paradise", category: "Italian", price: 220, rating: "4.7", time: "20–30 min", badge: "Bestseller", image: u("photo-1574071318508-1cdbab80d002") },
  { id: "top-cheese-burger", name: "Classic Cheese Burger", restaurant: "Burger Hub", category: "Fast Food", price: 149, rating: "4.6", time: "15–25 min", badge: "Hot", image: u("photo-1568901346375-23c9450c58cd") },
  { id: "top-chicken-bowl", name: "Asian Chicken Bowl", restaurant: "The Bowl House", category: "Asian", price: 199, rating: "4.8", time: "20–30 min", badge: "Top Pick", image: u("photo-1547592180-85f173990554") },
  { id: "top-biryani", name: "Hyderabadi Biryani", restaurant: "Spice Junction", category: "Biryani", price: 180, rating: "4.9", time: "25–35 min", badge: "Bestseller", image: u("photo-1563379091339-03246963d51a") },
  { id: "top-pasta", name: "Creamy Alfredo Pasta", restaurant: "Pizza Paradise", category: "Pasta", price: 210, rating: "4.7", time: "20–30 min", badge: "Popular", image: u("photo-1473093295043-cdd812d0e601") },
  { id: "top-fries", name: "Loaded Cheese Fries", restaurant: "Burger Hub", category: "Fast Food", price: 129, rating: "4.6", time: "15–20 min", badge: "Hot", image: u("photo-1573080496219-bb080dd4f877") },
  { id: "top-veg-bowl", name: "Healthy Veggie Bowl", restaurant: "The Bowl House", category: "Healthy", price: 179, rating: "4.8", time: "20–30 min", badge: "Healthy", image: u("photo-1512621776951-a57141f2eefd") },
];

const TRENDING_RATING_THRESHOLD = 4.7;

const splitCuisine = (cuisine) =>
  (cuisine || "")
    .split("•")
    .map((c) => c.trim())
    .filter(Boolean);

const getLiveOrderCount = (restaurant) => {
  if (restaurant.ordersToday) return restaurant.ordersToday;
  const rating = Number(restaurant.rating) || 4.5;
  return Math.round(rating * 45);
};

const Home = () => {
  /* ---------------- STATE ---------------- */

  const [heroVideo, setHeroVideo] = useState(null);
  const [loadingVideo, setLoadingVideo] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const [popularRestaurants, setPopularRestaurants] = useState([]);
  const [restaurantLoading, setRestaurantLoading] = useState(true);

  const [topPicks, setTopPicks] = useState([]);
  const [topPicksLoading, setTopPicksLoading] = useState(true);

  const [activeCuisine, setActiveCuisine] = useState("All");
  const [favourites, setFavourites] = useState([]);

  const cart = useCart();
  const addToCartFn = cart.addToCart || cart.addItem || cart.addItemToCart;

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  /* ---------------- FETCH HOME DATA ---------------- */

  useEffect(() => {
    const controller = new AbortController();

    const fetchHomeData = async () => {
      try {
        setLoadingVideo(true);
        setRestaurantLoading(true);
        setTopPicksLoading(true);
        setVideoError(false);

        const response = await fetch(`${API_BASE}/api/home/hero-video`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error("Home API returned an error");
        }

        if (data.videoUrl) {
          setHeroVideo(data);
        } else {
          setHeroVideo(null);
          setVideoError(true);
        }

        setPopularRestaurants(
          Array.isArray(data.popularRestaurants)
            ? data.popularRestaurants.slice(0, 4)
            : []
        );

        setTopPicks(
          Array.isArray(data.topPicks) && data.topPicks.length > 0
            ? data.topPicks
            : fallbackTopPicks
        );
      } catch (error) {
        if (error.name === "AbortError") return;

        console.error("Failed to load home data:", error);

        setVideoError(true);
        setPopularRestaurants([]);
        setTopPicks(fallbackTopPicks);
      } finally {
        if (!controller.signal.aborted) {
          setLoadingVideo(false);
          setRestaurantLoading(false);
          setTopPicksLoading(false);
        }
      }
    };

    fetchHomeData();

    return () => controller.abort();
  }, []);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  /* ---------------- CUISINE FILTER ---------------- */

  const cuisineOptions = useMemo(() => {
    const set = new Set();
    popularRestaurants.forEach((restaurant) => {
      splitCuisine(restaurant.cuisine).forEach((c) => set.add(c));
    });
    return ["All", ...Array.from(set)];
  }, [popularRestaurants]);

  const filteredRestaurants = useMemo(() => {
    if (activeCuisine === "All") return popularRestaurants;
    return popularRestaurants.filter((restaurant) =>
      splitCuisine(restaurant.cuisine).includes(activeCuisine)
    );
  }, [popularRestaurants, activeCuisine]);

  /* ---------------- HANDLERS ---------------- */

  const showToast = (item) => {
    clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), name: item.name, image: item.image });
    toastTimerRef.current = setTimeout(() => setToast(null), 2500);
  };

  const closeToast = () => {
    clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const handleAddToCart = (item) => {
    if (typeof addToCartFn !== "function") {
      console.error(
        "CartContext has no add function. Expected addToCart / addItem / addItemToCart."
      );
      return;
    }
    addToCartFn({ ...item, quantity: 1 });
    showToast(item);
  };

  const toggleFavourite = (restaurantId) => {
    setFavourites((previous) =>
      previous.includes(restaurantId)
        ? previous.filter((id) => id !== restaurantId)
        : [...previous, restaurantId]
    );
  };

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_FOOD_IMAGE;
  };

  /* ---------------- RENDER ---------------- */

  return (
    <main className="food-home-page">
      <section className="mockup-shell container">
        {/* ===================== HERO ===================== */}

        <div className="hero-main-panel hero-split">
          {/* LEFT */}

          <div className="hero-copy-block hero-copy-left">
            <span className="hero-badge hero-badge-shine">
              <Leaf size={16} aria-hidden="true" />
              Fresh • Fast • Flavor
            </span>

            <h1 className="hero-heading">
              <span className="word-line">
                <span className="word word-1">Your</span>{" "}
                <span className="word word-2">Favourite</span>{" "}
                <span className="word word-3">Food</span>
              </span>

              <span className="word-line">
                <span className="word word-4">Delivered</span>{" "}
                <span className="word word-5">with</span>{" "}
                <span className="word word-6 gradient-word">Love</span>{" "}
                <span className="heart-icon word-7" aria-hidden="true">
                  ❤
                </span>
              </span>
            </h1>

            <p className="hero-subtext hero-rotating-line">
              Craving <span className="hero-static-word">Desserts</span>?
              We've got it — hot, fresh, and at your door in minutes.
            </p>

            <div className="hero-live-row">
              <span className="live-dot" />
              <span>1,240+ orders delivered today</span>
            </div>

            <div className="hero-meta-row hero-meta-left">
              <span className="meta-pill meta-pill-1">
                <Truck size={18} />
                Fresh food
              </span>

              <span className="meta-pill meta-pill-2">
                <Zap size={18} />
                Fast delivery
              </span>

              <span className="meta-pill meta-pill-3">
                <Heart size={18} fill="currentColor" />
                Great taste
              </span>
            </div>

            <div
              className="hero-food-sprinkles hero-sprinkles-left"
              aria-hidden="true"
            >
              {heroFoodImages.map((food) => (
                <span key={food.name}>
                  <img src={food.src} alt="" />
                </span>
              ))}
            </div>

            <div className="search-box-glow-wrap">
              <div className="search-box search-box-left">
                <MapPin size={18} className="search-icon" />

                <select
                  className="location-select"
                  aria-label="Choose delivery location"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose location
                  </option>
                  <option value="current">Use current location</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">New Delhi</option>
                  <option value="bangalore">Bengaluru</option>
                </select>

                <input
                  type="text"
                  placeholder="Enter your delivery location"
                  aria-label="Delivery location"
                />

                <button
                  type="button"
                  className="search-button"
                  aria-label="Search location"
                >
                  <Search size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="hero-showcase">
            <Leaf className="hero-leaf hero-leaf-one" aria-hidden="true" />
            <Leaf className="hero-leaf hero-leaf-two" aria-hidden="true" />
            <Leaf className="hero-leaf hero-leaf-three" aria-hidden="true" />

            <div className="hero-pinterest-card hero-main-media">
              {loadingVideo && (
                <div className="hero-video-loading">
                  Loading food inspiration...
                </div>
              )}

              {!loadingVideo && videoError && (
                <div className="hero-video-error">
                  Unable to load food inspiration.
                </div>
              )}

              {!loadingVideo && !videoError && heroVideo?.videoUrl && (
                <video
                  className="hero-main-video"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster={heroFoodImages[4].src}
                  aria-hidden="true"
                >
                  <source src={heroVideo.videoUrl} type="video/mp4" />
                </video>
              )}
            </div>

            <div className="hero-dessert-tile">
              <video
                className="hero-dessert-video"
                src={dessertTileVideoUrl}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={heroFoodImages[3].src}
                aria-label="Featured dessert video"
              />
            </div>

            <div className="hero-showcase-badge">
              <span aria-hidden="true">🔥</span>
              Trending Now
            </div>

            <div className="hero-gallery-strip" aria-label="Popular food">
              {heroFoodImages.slice(0, 4).map((food) => (
                <div className="hero-gallery-tile" key={food.name}>
                  <img src={food.src} alt={food.name} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===================== OUR SPECIAL OFFERS ===================== */}

        <section className="offers-section">
          <div className="offers-heading">
            <div className="offers-heading-left">
              <span className="offers-icon" aria-hidden="true">
                <Percent size={22} />
              </span>

              <div>
                <h2>
                  Our Special <span>Offers</span>
                </h2>
                <p>Grab the best deals and save more on your favourite food.</p>
              </div>
            </div>

            <Link to="/menu" className="offers-view-all">
              View all offers
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="offers-grid">
            {/* Banner 1 — red */}
            <article className="offer-banner offer-red">
              <div className="offer-text">
                <h3 className="offer-title">
                  Flat <b className="offer-big">50%</b> OFF
                </h3>
                <p className="offer-sub">on your first order</p>
                <Link to="/menu" className="offer-btn">
                  Order Now <span aria-hidden="true">→</span>
                </Link>
              </div>

              <span className="offer-sparkle" aria-hidden="true">✦</span>

              <img
                className="offer-img"
                src={u("photo-1513104890138-7c749659a591")}
                alt="Pizza"
                loading="lazy"
                onError={handleImageError}
              />
            </article>

            {/* Banner 2 — green */}
            <article className="offer-banner offer-green">
              <div className="offer-text">
                <h3 className="offer-title">Combo Deals</h3>
                <p className="offer-sub">More Food, Less Price!</p>
                <Link to="/menu" className="offer-btn">
                  Explore Combos <span aria-hidden="true">→</span>
                </Link>
              </div>

              <span className="offer-sparkle" aria-hidden="true">✦</span>

              <img
                className="offer-img"
                src={u("photo-1568901346375-23c9450c58cd")}
                alt="Burger and fries combo"
                loading="lazy"
                onError={handleImageError}
              />
            </article>

            {/* Banner 3 — orange */}
            <article className="offer-banner offer-orange">
              <div className="offer-text">
                <h3 className="offer-title">Special Desserts</h3>
                <p className="offer-sub">Sweetness in every bite!</p>
                <Link to="/menu" className="offer-btn">
                  View Menu <span aria-hidden="true">→</span>
                </Link>
              </div>

              <span className="offer-sparkle" aria-hidden="true">✦</span>

              <img
                className="offer-img"
                src={u("photo-1578985545062-69928b1d9587")}
                alt="Chocolate dessert"
                loading="lazy"
                onError={handleImageError}
              />
            </article>
          </div>
        </section>

        {/* ===================== TRUST STRIP ===================== */}

        <div className="trust-strip">
          {trustFeatures.map(({ title, detail, Icon, tone }) => (
            <div key={title} className="trust-item">
              <span className={`trust-icon trust-${tone}`} aria-hidden="true">
                <Icon size={22} />
              </span>

              <div>
                <strong>{title}</strong>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ===================== POPULAR RESTAURANTS ===================== */}

        <section className="popular-restaurants-section">
          <div className="restaurant-section-heading">
            <div>
              <span className="restaurant-eyebrow">EXPLORE NEAR YOU</span>

              <h2>
                Popular <span>Restaurants</span>
              </h2>

              <p>
                Discover delicious food, top-rated restaurants and flavours
                everyone is loving right now.
              </p>
            </div>

            <Link to="/menu" className="restaurant-view-all">
              View All
              <span>→</span>
            </Link>
          </div>

          {!restaurantLoading && popularRestaurants.length > 0 && (
            <div
              className="restaurant-filter-row"
              role="tablist"
              aria-label="Filter restaurants by cuisine"
            >
              {cuisineOptions.map((cuisine) => (
                <button
                  key={cuisine}
                  type="button"
                  role="tab"
                  aria-selected={activeCuisine === cuisine}
                  className={`filter-chip ${
                    activeCuisine === cuisine ? "active" : ""
                  }`}
                  onClick={() => setActiveCuisine(cuisine)}
                >
                  {cuisine}
                </button>
              ))}
            </div>
          )}

          {restaurantLoading ? (
            <div className="restaurant-loading-grid">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="restaurant-loading-card">
                  <div className="restaurant-loading-media" />

                  <div className="restaurant-loading-content">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredRestaurants.length > 0 ? (
            <div className="restaurant-grid">
              {filteredRestaurants.slice(0, 4).map((restaurant) => {
                const isTrending =
                  restaurant.trending ??
                  Number(restaurant.rating) >= TRENDING_RATING_THRESHOLD;

                const activeEmbed =
                  activeCuisine !== "All"
                    ? restaurant.cuisineMedia?.[activeCuisine]
                    : null;

                const isFavourite = favourites.includes(restaurant.id);

                return (
                  <article key={restaurant.id} className="restaurant-card">
                    <div className="restaurant-media-wrapper">
                      {activeEmbed ? (
                        <div className="restaurant-media-embed-wrapper">
                          <iframe
                            className="restaurant-media-embed"
                            src={activeEmbed.embedUrl}
                            title={`${restaurant.name} — ${activeCuisine}`}
                            scrolling="no"
                            frameBorder="0"
                            loading="lazy"
                            aria-label={`${restaurant.name} ${activeCuisine} video`}
                          />
                        </div>
                      ) : restaurant.videoUrl ? (
                        <video
                          className="restaurant-pinterest-video"
                          src={restaurant.videoUrl}
                          poster={restaurant.posterUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-label={`${restaurant.name} food video`}
                        />
                      ) : (
                        <div
                          className="restaurant-media-unavailable"
                          role="status"
                        >
                          Video unavailable
                        </div>
                      )}

                      <div className="restaurant-media-overlay" />

                      <div className="restaurant-rating">
                        ★ {restaurant.rating}
                      </div>

                      {isTrending && (
                        <span className="restaurant-badge-ribbon">
                          <Flame size={12} />
                          Trending
                        </span>
                      )}

                      <span className="restaurant-eta-chip">
                        <Truck size={12} />
                        {restaurant.time || "25–35 min"}
                      </span>

                      <Link
                        to={`/restaurant/${restaurant.id}`}
                        className="restaurant-quick-view"
                      >
                        <Eye size={14} />
                        View Menu
                      </Link>

                      <button
                        type="button"
                        className={`restaurant-heart ${
                          isFavourite ? "active" : ""
                        }`}
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFavourite(restaurant.id);
                        }}
                        aria-pressed={isFavourite}
                        aria-label={
                          isFavourite
                            ? `Remove ${restaurant.name} from favourites`
                            : `Add ${restaurant.name} to favourites`
                        }
                      >
                        <Heart
                          size={18}
                          fill={isFavourite ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    <div className="restaurant-card-body">
                      <div className="restaurant-title-row">
                        <h3>{restaurant.name}</h3>

                        <span className="restaurant-price">
                          {restaurant.price || "₹₹"}
                        </span>
                      </div>

                      <p className="restaurant-cuisine">{restaurant.cuisine}</p>

                      <div className="restaurant-live-count">
                        <span className="live-dot" />
                        {getLiveOrderCount(restaurant)}+ ordered today
                      </div>

                      <div className="restaurant-info-row">
                        <span>
                          <span
                            className="restaurant-info-icon"
                            aria-hidden="true"
                          >
                            ●
                          </span>
                          {restaurant.time || "25–35 min"}
                        </span>

                        <span>
                          <span
                            className="restaurant-info-icon"
                            aria-hidden="true"
                          >
                            ⌖
                          </span>
                          {restaurant.location || "Nearby"}
                        </span>
                      </div>

                      <div className="restaurant-card-footer">
                        <span>🚚 Free delivery</span>

                        <Link
                          to={`/restaurant/${restaurant.id}`}
                          className="restaurant-card-action"
                        >
                          View Restaurant
                          <span>→</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="restaurant-empty">
              <span aria-hidden="true">🍽️</span>

              <h3>
                {popularRestaurants.length > 0
                  ? "No restaurants match this cuisine"
                  : "Restaurants are loading"}
              </h3>

              <p>
                {popularRestaurants.length > 0
                  ? "Try a different filter above."
                  : "Please make sure the backend server is running."}
              </p>
            </div>
          )}
        </section>

        {/* ===================== TOP PICKS FOR YOU ===================== */}

        <section className="top-picks-section">
          <div className="top-picks-heading">
            <div>
              <span className="top-picks-eyebrow">HANDPICKED FOR YOU</span>

              <h2>
                Top Picks <span>for You</span>
              </h2>

              <p>
                Delicious dishes selected from our most-loved menus. Add your
                favourite directly to your cart.
              </p>
            </div>

            <Link to="/menu" className="top-picks-view-all">
              <ShoppingCart size={16} />
              View All Menu
              <span>→</span>
            </Link>
          </div>

          {topPicksLoading ? (
            <div className="top-picks-grid">
              {[1, 2, 3, 4].map((item) => (
                <div className="top-pick-loading-card" key={item}>
                  <div className="top-pick-loading-image" />

                  <div className="top-pick-loading-content">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              ))}
            </div>
          ) : topPicks.length > 0 ? (
            <div className="top-picks-grid">
              {topPicks.map((item) => (
                <article className="top-pick-card" key={item.id}>
                  <div className="top-pick-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="top-pick-image"
                      loading="lazy"
                      onError={handleImageError}
                    />

                    {item.badge && (
                      <span className="top-pick-badge">
                        <Flame size={12} />
                        {item.badge}
                      </span>
                    )}

                    <span className="top-pick-rating">
                      <Star size={13} fill="currentColor" />
                      {item.rating}
                    </span>
                  </div>

                  <div className="top-pick-content">
                    <div className="top-pick-title-row">
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.restaurant}</p>
                      </div>

                      <span className="top-pick-price">₹{item.price}</span>
                    </div>

                    <div className="top-pick-meta">
                      <span>
                        <Truck size={13} />
                        {item.time || "20–30 min"}
                      </span>

                      <span>
                        <Star size={13} fill="currentColor" />
                        {item.rating}
                      </span>
                    </div>

                    <div className="top-pick-footer">
                      <span className="top-pick-category">{item.category}</span>

                      <button
                        type="button"
                        className="top-pick-cart-button"
                        onClick={() => handleAddToCart(item)}
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <Plus size={16} />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="top-picks-empty">
              <div className="top-picks-empty-icon" aria-hidden="true">
                🍽️
              </div>

              <h3>No top picks available</h3>

              <p>Please make sure your backend menu data is available.</p>
            </div>
          )}
        </section>

        {/* ADD-TO-CART POPUP */}

        {toast && (
          <div
            key={toast.id}
            className="cart-toast"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 size={22} className="cart-toast-icon" />

            <div className="cart-toast-text">
              <strong>Added to cart</strong>
              <span>{toast.name}</span>
            </div>

            <Link to="/cart" className="cart-toast-link">
              View Cart
            </Link>

            <button
              type="button"
              className="cart-toast-close"
              onClick={closeToast}
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default Home;
