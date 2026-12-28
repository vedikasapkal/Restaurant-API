
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Star,
  Clock3,
  ArrowLeft,
  ShoppingBag,
  Menu as MenuIcon,
} from "lucide-react";
import { getRestaurantById } from "../../data/restaurants.js";
import { useCart } from "../../context/CartContext.jsx";
import "../../styles/food-delivery.css";
import "../../styles/restaurant-detail.css";

const TABS = ["Menu", "Reviews", "Info"];

const API_BASE = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://restaurant-api-indol.vercel.app";
  
const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = getRestaurantById(id);
  const { addItem } = useCart();

  const [activeTab, setActiveTab] = useState("Menu");
  const [added, setAdded] = useState({});
  const [detailVideoUrl, setDetailVideoUrl] = useState("");
  const [detailPosterUrl, setDetailPosterUrl] = useState("");
  const [detailEmbedUrl, setDetailEmbedUrl] = useState("");
  const [detailEmbedWidth, setDetailEmbedWidth] = useState(720);
  const [detailEmbedHeight, setDetailEmbedHeight] = useState(405);

  useEffect(() => {
    const controller = new AbortController();

    const loadRestaurantVideo = async () => {
      setDetailVideoUrl("");
      setDetailPosterUrl("");
      setDetailEmbedUrl("");
      setDetailEmbedWidth(720);
      setDetailEmbedHeight(405);

      try {
        const response = await fetch(
          `${API_BASE}/api/home/hero-video`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const restaurantMedia = data.popularRestaurants?.find(
          (item) => item.id === id
        );

        setDetailVideoUrl(restaurantMedia?.detailVideoUrl || "");
        setDetailPosterUrl(restaurantMedia?.detailPosterUrl || "");
        setDetailEmbedUrl(restaurantMedia?.detailEmbedUrl || "");
        setDetailEmbedWidth(restaurantMedia?.detailEmbedWidth || 720);
        setDetailEmbedHeight(restaurantMedia?.detailEmbedHeight || 405);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Failed to load restaurant video:", error);

          setDetailVideoUrl("");
          setDetailPosterUrl("");
          setDetailEmbedUrl("");
          setDetailEmbedWidth(720);
          setDetailEmbedHeight(405);
        }
      }
    };

    loadRestaurantVideo();

    return () => controller.abort();
  }, [id]);

  if (!restaurant) {
    return (
      <main className="food-app-shell">
        <section className="restaurant-page">
          <p>Restaurant not found.</p>
          <Link to="/menu" className="secondary-btn">
            Back to restaurants
          </Link>
        </section>
      </main>
    );
  }

  const handleAdd = (item) => {
    addItem(
      {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.emoji,
        restaurant: restaurant.name,
      },
      1
    );

    setAdded((prev) => ({ ...prev, [item.id]: true }));

    setTimeout(() => {
      setAdded((prev) => ({ ...prev, [item.id]: false }));
    }, 1200);
  };

  return (
    <main className="food-app-shell">
      <section className="restaurant-page">
        <button
          type="button"
          className="back-link"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="rd-card">
          {detailVideoUrl ? (
            <div className="rd-video-cover rd-video-cover--small">
              <video
                className="rd-detail-video"
                src={detailVideoUrl}
                poster={detailPosterUrl || undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${restaurant.name} video`}
              />
            </div>
          ) : detailEmbedUrl ? (
            <div
              className={`rd-video-cover${
                id === "the-bowl-house" ? " rd-video-cover--compact" : ""
              }`}
            >
              <iframe
                className="rd-detail-embed"
                src={detailEmbedUrl}
                title={`${restaurant.name} video`}
                width={detailEmbedWidth}
                height={detailEmbedHeight}
                style={{
                  width: `min(100%, ${detailEmbedWidth}px)`,
                  aspectRatio: `${detailEmbedWidth} / ${detailEmbedHeight}`,
                }}
                scrolling="no"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rd-cover">{restaurant.image}</div>
          )}

          <div className="rd-body">
            <div className="rd-top">
              <div>
                <h2>{restaurant.name}</h2>

                <div className="rd-meta-row">
                  <span className="rating-pill">
                    <Star size={13} fill="currentColor" />
                    {restaurant.rating}
                  </span>

                  <span>({restaurant.reviews})</span>

                  <span>
                    <Clock3 size={13} /> {restaurant.time}
                  </span>
                </div>

                <div className="rd-tags">
                  {restaurant.cuisine.split("•").map((c) => (
                    <span key={c.trim()} className="rd-tag">
                      {c.trim()}
                    </span>
                  ))}
                </div>
              </div>

              <Link to="/cart" className="primary-btn">
                <ShoppingBag size={16} /> View cart
              </Link>
            </div>

            <div className="rd-tabs">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`rd-tab ${
                    activeTab === tab ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "Menu" && (
              <div className="rd-menu-list">
                <div className="rd-menu-header">
                  <MenuIcon size={16} /> Popular Items
                </div>

                {restaurant.menu.map((item) => (
                  <div className="rd-menu-item" key={item.id}>
                    <div className="food-badge">{item.emoji}</div>

                    <div className="rd-menu-item-body">
                      <h4>{item.name}</h4>
                      <p>{item.desc}</p>
                      <strong>₹{item.price}</strong>
                    </div>

                    <button
                      type="button"
                      className={`add-btn ${
                        added[item.id] ? "added" : ""
                      }`}
                      onClick={() => handleAdd(item)}
                    >
                      {added[item.id] ? "Added" : "Add"}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "Reviews" && (
              <div className="rd-reviews">
                <div className="rd-review">
                  <strong>Aarav K.</strong>
                  <span className="rating-pill">
                    <Star size={12} fill="currentColor" /> 5.0
                  </span>
                  <p>Amazing food, delivered hot and on time!</p>
                </div>

                <div className="rd-review">
                  <strong>Priya S.</strong>
                  <span className="rating-pill">
                    <Star size={12} fill="currentColor" /> 4.5
                  </span>
                  <p>Loved the Paneer Butter Masala. Will order again.</p>
                </div>
              </div>
            )}

            {activeTab === "Info" && (
              <div className="rd-info">
                <p>
                  <strong>Cuisine:</strong> {restaurant.cuisine}
                </p>
                <p>
                  <strong>Avg delivery time:</strong> {restaurant.time}
                </p>
                <p>
                  <strong>Rating:</strong> {restaurant.rating} (
                  {restaurant.reviews})
                </p>
                <p>
                  <strong>Address:</strong> 48, Green Park Road, Bengaluru,
                  Karnataka
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default RestaurantDetail;
