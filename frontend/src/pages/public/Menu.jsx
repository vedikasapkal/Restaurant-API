import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Clock3,
  Flame,
  Heart,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Tag,
  Truck,
  Utensils,
  X,
  Leaf,
  Sparkles,
  Percent,
  CheckCircle2,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { useCart } from "../../context/CartContext.jsx";
import { restaurants } from "../../data/restaurants.js";

import "../../styles/menu.css";

/* =========================================================
   FOOD IMAGES
========================================================= */

const foodImages = {
  paneer:
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=90",

  biryani:
    "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=1000&q=90",

  pizza:
    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=90",

  burger:
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=90",

  pasta:
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=90",

  salad:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=90",

  chicken:
    "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1000&q=90",

  naan:
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=90",

  dessert:
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=90",

  fries:
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=90",

  sushi:
    "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=90",

  noodles:
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=90",

  default:
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=90",
};

/* =========================================================
   FALLBACK RESTAURANTS
   Used only if restaurants.js is empty/unavailable
========================================================= */

const fallbackRestaurants = [
  {
    id: "spice-junction",
    name: "Spice Junction",
    cuisine: "North Indian • Biryani",
    rating: 4.9,
    time: "25–35 min",
    pricePerPerson: 300,
    discount: "20% OFF",
    location: "Nearby",
    image: foodImages.biryani,
  },
  {
    id: "pizza-paradise",
    name: "Pizza Paradise",
    cuisine: "Italian • Pizza • Pasta",
    rating: 4.8,
    time: "20–30 min",
    pricePerPerson: 350,
    discount: "25% OFF",
    location: "Nearby",
    image: foodImages.pizza,
  },
  {
    id: "burger-hub",
    name: "Burger Hub",
    cuisine: "Fast Food • Burgers",
    rating: 4.7,
    time: "15–25 min",
    pricePerPerson: 250,
    discount: "30% OFF",
    location: "Nearby",
    image: foodImages.burger,
  },
  {
    id: "the-bowl-house",
    name: "The Bowl House",
    cuisine: "Healthy • Asian",
    rating: 4.8,
    time: "20–30 min",
    pricePerPerson: 280,
    discount: "20% OFF",
    location: "Nearby",
    image: foodImages.salad,
  },
];

/* =========================================================
   FALLBACK MENU
========================================================= */

const fallbackMenu = [
  {
    id: "dish-paneer",
    name: "Paneer Butter Masala",
    restaurant: "Spice Junction",
    category: "Main Course",
    price: 160,
    oldPrice: 200,
    rating: 4.8,
    badge: "Popular",
    veg: true,
    description:
      "Soft paneer cooked in a rich tomato, butter and aromatic spice gravy.",
    image: foodImages.paneer,
  },

  {
    id: "dish-biryani",
    name: "Hyderabadi Biryani",
    restaurant: "Spice Junction",
    category: "Rice & Biryani",
    price: 180,
    oldPrice: 225,
    rating: 4.9,
    badge: "Bestseller",
    veg: false,
    description:
      "Fragrant basmati rice layered with aromatic spices and house masala.",
    image: foodImages.biryani,
  },

  {
    id: "dish-pizza",
    name: "Margherita Pizza",
    restaurant: "Pizza Paradise",
    category: "Pizza",
    price: 220,
    oldPrice: 275,
    rating: 4.7,
    badge: "Chef Pick",
    veg: true,
    description:
      "Stone-baked pizza with tomato sauce, mozzarella and fresh basil.",
    image: foodImages.pizza,
  },

  {
    id: "dish-pasta",
    name: "Creamy Alfredo Pasta",
    restaurant: "Pizza Paradise",
    category: "Pasta",
    price: 210,
    oldPrice: 260,
    rating: 4.7,
    badge: "Popular",
    veg: true,
    description:
      "Creamy parmesan sauce tossed with perfectly cooked pasta and herbs.",
    image: foodImages.pasta,
  },

  {
    id: "dish-burger",
    name: "Classic Cheese Burger",
    restaurant: "Burger Hub",
    category: "Fast Food",
    price: 149,
    oldPrice: 199,
    rating: 4.6,
    badge: "Hot",
    veg: false,
    description:
      "Juicy patty, melted cheese, crisp lettuce and signature house sauce.",
    image: foodImages.burger,
  },

  {
    id: "dish-fries",
    name: "Loaded Cheese Fries",
    restaurant: "Burger Hub",
    category: "Fast Food",
    price: 129,
    oldPrice: 169,
    rating: 4.6,
    badge: "Hot",
    veg: true,
    description:
      "Crispy golden fries loaded with creamy cheese and special seasoning.",
    image: foodImages.fries,
  },

  {
    id: "dish-bowl",
    name: "Asian Chicken Bowl",
    restaurant: "The Bowl House",
    category: "Healthy",
    price: 199,
    oldPrice: 249,
    rating: 4.8,
    badge: "Top Pick",
    veg: false,
    description:
      "Fresh vegetables, chicken, rice and Asian-inspired signature dressing.",
    image: foodImages.chicken,
  },

  {
    id: "dish-salad",
    name: "Healthy Veggie Bowl",
    restaurant: "The Bowl House",
    category: "Healthy",
    price: 179,
    oldPrice: 219,
    rating: 4.8,
    badge: "Healthy",
    veg: true,
    description:
      "Fresh seasonal vegetables, greens and refreshing signature dressing.",
    image: foodImages.salad,
  },

  {
    id: "dish-chicken",
    name: "Tandoori Chicken Tikka",
    restaurant: "Spice Junction",
    category: "Chef's Special",
    price: 289,
    oldPrice: 349,
    rating: 4.9,
    badge: "Top Rated",
    veg: false,
    description:
      "Tender chicken marinated with yogurt and spices, char-grilled to perfection.",
    image: foodImages.chicken,
  },

  {
    id: "dish-naan",
    name: "Butter Garlic Naan",
    restaurant: "Spice Junction",
    category: "Indian Breads",
    price: 60,
    oldPrice: 80,
    rating: 4.7,
    badge: "Popular",
    veg: true,
    description:
      "Soft Indian naan finished with butter, garlic and fresh coriander.",
    image: foodImages.naan,
  },

  {
    id: "dish-noodles",
    name: "Spicy Hakka Noodles",
    restaurant: "The Bowl House",
    category: "Asian",
    price: 159,
    oldPrice: 199,
    rating: 4.6,
    badge: "New",
    veg: true,
    description:
      "Wok-tossed noodles with vegetables, herbs and signature Asian sauce.",
    image: foodImages.noodles,
  },

  {
    id: "dish-dessert",
    name: "Chocolate Dessert",
    restaurant: "Pizza Paradise",
    category: "Desserts",
    price: 159,
    oldPrice: 199,
    rating: 4.8,
    badge: "Sweet Pick",
    veg: true,
    description:
      "Rich chocolate dessert finished with creamy chocolate sauce.",
    image: foodImages.dessert,
  },
];

/* =========================================================
   HELPERS
========================================================= */

const getRestaurants = () => {
  if (Array.isArray(restaurants) && restaurants.length > 0) {
    return restaurants;
  }

  return fallbackRestaurants;
};

const getFoodImage = (name = "") => {
  const value = String(name).toLowerCase();

  if (
    value.includes("paneer") ||
    value.includes("masala") ||
    value.includes("butter")
  ) {
    return foodImages.paneer;
  }

  if (
    value.includes("biryani") ||
    value.includes("rice") ||
    value.includes("pulao")
  ) {
    return foodImages.biryani;
  }

  if (value.includes("pizza")) {
    return foodImages.pizza;
  }

  if (value.includes("burger")) {
    return foodImages.burger;
  }

  if (
    value.includes("pasta") ||
    value.includes("alfredo") ||
    value.includes("spaghetti")
  ) {
    return foodImages.pasta;
  }

  if (
    value.includes("salad") ||
    value.includes("healthy") ||
    value.includes("bowl")
  ) {
    return foodImages.salad;
  }

  if (
    value.includes("chicken") ||
    value.includes("tikka") ||
    value.includes("kebab")
  ) {
    return foodImages.chicken;
  }

  if (
    value.includes("naan") ||
    value.includes("roti") ||
    value.includes("paratha")
  ) {
    return foodImages.naan;
  }

  if (
    value.includes("dessert") ||
    value.includes("cake") ||
    value.includes("brownie") ||
    value.includes("ice cream") ||
    value.includes("chocolate")
  ) {
    return foodImages.dessert;
  }

  if (value.includes("fries") || value.includes("fry")) {
    return foodImages.fries;
  }

  if (value.includes("sushi") || value.includes("roll")) {
    return foodImages.sushi;
  }

  if (value.includes("noodle")) {
    return foodImages.noodles;
  }

  return foodImages.default;
};

const validImage = (image, name = "") => {
  if (
    typeof image === "string" &&
    /^https?:\/\/.+/i.test(image)
  ) {
    return image;
  }

  return getFoodImage(name);
};

const getCategory = (item, index) => {
  if (item.category) return item.category;

  const name = String(item.name || "").toLowerCase();

  if (
    name.includes("biryani") ||
    name.includes("rice") ||
    name.includes("pulao")
  ) {
    return "Rice & Biryani";
  }

  if (name.includes("pizza")) {
    return "Pizza";
  }

  if (
    name.includes("burger") ||
    name.includes("fries")
  ) {
    return "Fast Food";
  }

  if (
    name.includes("paneer") ||
    name.includes("naan") ||
    name.includes("roti") ||
    name.includes("masala")
  ) {
    return "Main Course";
  }

  if (
    name.includes("salad") ||
    name.includes("bowl")
  ) {
    return "Healthy";
  }

  if (
    name.includes("dessert") ||
    name.includes("cake") ||
    name.includes("chocolate") ||
    name.includes("ice cream")
  ) {
    return "Desserts";
  }

  if (
    name.includes("pasta") ||
    name.includes("noodle")
  ) {
    return "Pasta";
  }

  return index % 2 === 0 ? "Popular" : "Chef's Special";
};

const getOriginalPrice = (item) => {
  const oldPrice =
    Number(item.oldPrice) ||
    Number(item.originalPrice) ||
    Number(item.mrp);

  if (oldPrice > Number(item.price)) {
    return oldPrice;
  }

  return Math.round(Number(item.price || 199) * 1.25);
};

const getDiscount = (item) => {
  const price = Number(item.price) || 199;
  const oldPrice = getOriginalPrice(item);

  return Math.max(
    5,
    Math.round(((oldPrice - price) / oldPrice) * 100)
  );
};

const getRestaurantMenu = (restaurant) => {
  if (
    restaurant &&
    Array.isArray(restaurant.menu) &&
    restaurant.menu.length > 0
  ) {
    return restaurant.menu.map((item, index) => {
      const price = Number(item.price) || 199;

      return {
        ...item,

        id:
          item.id ||
          `${restaurant.id || "restaurant"}-dish-${index + 1}`,

        restaurant:
          item.restaurant ||
          restaurant.name ||
          "TastyRoute",

        price,

        oldPrice: getOriginalPrice({
          ...item,
          price,
        }),

        rating:
          Number(item.rating) ||
          Number(restaurant.rating) ||
          4.7,

        category: getCategory(item, index),

        image: validImage(
          item.image,
          item.name
        ),

        description:
          item.description ||
          "Freshly prepared with quality ingredients and our signature flavours.",

        badge:
          item.badge ||
          (index === 0
            ? "Bestseller"
            : index === 1
              ? "Popular"
              : "Recommended"),

        veg:
          item.veg ??
          !/chicken|mutton|fish|prawn|egg|tikka|kebab|meat/i.test(
            item.name || ""
          ),
      };
    });
  }

  return [];
};

const getRestaurantImage = (restaurant) => {
  if (!restaurant) return foodImages.default;

  if (
    typeof restaurant.image === "string" &&
    /^https?:\/\//i.test(restaurant.image)
  ) {
    return restaurant.image;
  }

  return getFoodImage(
    `${restaurant.name || ""} ${restaurant.cuisine || ""}`
  );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const Menu = () => {
  const { restaurantId } = useParams();

  const cart = useCart();

  const addItem =
    cart?.addItem ||
    cart?.addToCart ||
    cart?.addItemToCart;

  const allRestaurants = useMemo(
    () => getRestaurants(),
    []
  );

  /* ---------------------------------------------
     IMPORTANT FIX

     /menu
       => no restaurantId
       => show ALL restaurants/menu items

     /restaurant/:restaurantId
       => show selected restaurant
  --------------------------------------------- */

  const selectedRestaurant = useMemo(() => {
    if (!restaurantId) {
      return null;
    }

    return (
      allRestaurants.find(
        (item) =>
          String(item.id) === String(restaurantId)
      ) || null
    );
  }, [restaurantId, allRestaurants]);

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [search, setSearch] = useState("");

  const [showOffers, setShowOffers] =
    useState(false);

  const [favourites, setFavourites] =
    useState([]);

  const [quantities, setQuantities] =
    useState({});

  const [heroIndex, setHeroIndex] =
    useState(0);

  const [toast, setToast] =
    useState(null);

  /* =====================================================
     ALL MENU ITEMS

     If restaurant selected:
       selected restaurant menu

     If /menu:
       combine restaurant menus
       + fallback menu
===================================================== */

  const menuItems = useMemo(() => {
    if (selectedRestaurant) {
      const restaurantMenu =
        getRestaurantMenu(selectedRestaurant);

      if (restaurantMenu.length > 0) {
        return restaurantMenu;
      }

      return fallbackMenu.filter(
        (item) =>
          String(item.restaurant).toLowerCase() ===
          String(selectedRestaurant.name).toLowerCase()
      );
    }

    const realRestaurantItems =
      allRestaurants.flatMap((restaurant) => {
        const menu =
          getRestaurantMenu(restaurant);

        return menu;
      });

    if (realRestaurantItems.length > 0) {
      return realRestaurantItems;
    }

    return fallbackMenu;
  }, [
    selectedRestaurant,
    allRestaurants,
  ]);

  /* =====================================================
     CATEGORIES
===================================================== */

  const categories = useMemo(() => {
    const values = [];

    menuItems.forEach((item) => {
      if (
        item.category &&
        !values.includes(item.category)
      ) {
        values.push(item.category);
      }
    });

    return ["All", ...values];
  }, [menuItems]);

  /* =====================================================
     FILTERED ITEMS
===================================================== */

  const filteredItems = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return menuItems.filter((item) => {
      const categoryMatch =
        activeCategory === "All" ||
        item.category === activeCategory;

      const searchMatch =
        !query ||
        String(item.name)
          .toLowerCase()
          .includes(query) ||
        String(item.category)
          .toLowerCase()
          .includes(query) ||
        String(item.restaurant)
          .toLowerCase()
          .includes(query) ||
        String(item.description)
          .toLowerCase()
          .includes(query);

      return (
        categoryMatch &&
        searchMatch
      );
    });
  }, [
    menuItems,
    activeCategory,
    search,
  ]);

  /* =====================================================
     HERO IMAGES
===================================================== */

  const heroImages = useMemo(() => {
    const sourceItems =
      selectedRestaurant
        ? menuItems
        : fallbackMenu;

    const images = sourceItems
      .slice(0, 6)
      .map((item) => ({
        image: validImage(
          item.image,
          item.name
        ),
        name: item.name,
      }));

    if (images.length > 0) {
      return images;
    }

    return [
      {
        image: foodImages.pizza,
        name: "Delicious Food",
      },
      {
        image: foodImages.burger,
        name: "Fresh Burger",
      },
      {
        image: foodImages.biryani,
        name: "Biryani",
      },
    ];
  }, [
    selectedRestaurant,
    menuItems,
  ]);

  useEffect(() => {
    setHeroIndex(0);
  }, [selectedRestaurant]);

  useEffect(() => {
    if (heroImages.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setHeroIndex(
        (previous) =>
          (previous + 1) %
          heroImages.length
      );
    }, 3500);

    return () =>
      window.clearInterval(timer);
  }, [heroImages.length]);

  /* =====================================================
     ADD TO CART
===================================================== */

  const addDish = (item) => {
    const restaurantName =
      selectedRestaurant?.name ||
      item.restaurant ||
      "TastyRoute";

    const restaurantIdValue =
      selectedRestaurant?.id ||
      allRestaurants.find(
        (restaurant) =>
          restaurant.name === item.restaurant
      )?.id ||
      "tastyroute";

    const cartItem = {
      ...item,

      id: `${restaurantIdValue}-${item.id}`,

      restaurant:
        restaurantName,

      restaurantName:
        restaurantName,

      restaurantId:
        restaurantIdValue,

      image:
        validImage(
          item.image,
          item.name
        ),

      price:
        Number(item.price) || 0,

      quantity: 1,
    };

    if (typeof addItem === "function") {
      addItem(cartItem, 1);
    } else {
      console.warn(
        "CartContext addItem function not found."
      );
    }

    setQuantities((previous) => ({
      ...previous,

      [item.id]:
        (previous[item.id] || 0) + 1,
    }));

    setToast({
      name: item.name,
      image: validImage(
        item.image,
        item.name
      ),
    });

    window.clearTimeout(
      window.__tastyRouteMenuToast
    );

    window.__tastyRouteMenuToast =
      window.setTimeout(() => {
        setToast(null);
      }, 2200);
  };

  const decreaseQuantity = (item) => {
    setQuantities((previous) => {
      const current =
        previous[item.id] || 0;

      if (current <= 1) {
        const next = {
          ...previous,
        };

        delete next[item.id];

        return next;
      }

      return {
        ...previous,

        [item.id]:
          current - 1,
      };
    });
  };

  const toggleFavourite = (id) => {
    setFavourites((previous) =>
      previous.includes(id)
        ? previous.filter(
            (item) => item !== id
          )
        : [...previous, id]
    );
  };

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src =
      foodImages.default;
  };

  /* =====================================================
     PAGE DATA
===================================================== */

  const pageTitle =
    selectedRestaurant
      ? selectedRestaurant.name
      : "Explore Delicious Food";

  const pageSubtitle =
    selectedRestaurant
      ? selectedRestaurant.cuisine ||
        "Fresh food • Great taste • Fast delivery"
      : "Discover your favourite dishes from our most-loved restaurants.";

  const restaurantHeroImage =
    selectedRestaurant
      ? getRestaurantImage(
          selectedRestaurant
        )
      : heroImages[heroIndex]?.image ||
        foodImages.pizza;

  /* =====================================================
     RENDER
===================================================== */

  return (
    <main className="restaurant-menu-page">

      {/* =================================================
          TOP BAR
      ================================================= */}

      <div className="restaurant-menu-topbar">
        <div className="restaurant-menu-container topbar-inner">

          <Link
            to="/"
            className="back-to-home"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="topbar-mini-offer">
            <Percent size={14} />
            Extra offers available today
          </div>

        </div>
      </div>

      {/* =================================================
          HERO
      ================================================= */}

      <section className="restaurant-hero">
        <div className="restaurant-menu-container">

          <div className="restaurant-hero-card">

            <div className="restaurant-hero-content">

              {/* LEFT */}

              <div className="restaurant-hero-left">

                <div className="hero-offer-badge">
                  <Flame size={15} />
                  {selectedRestaurant
                    ? selectedRestaurant.discount ||
                      "20% OFF TODAY"
                    : "UP TO 30% OFF TODAY"}
                </div>

                <div className="restaurant-title-row">

                  <div>

                    <div className="restaurant-eyebrow">
                      <Sparkles size={14} />
                      {selectedRestaurant
                        ? "Restaurant Menu"
                        : "TastyRoute Menu"}
                    </div>

                    <h1>
                      {pageTitle}
                    </h1>

                    <p className="restaurant-cuisine">
                      {pageSubtitle}
                    </p>

                  </div>

                  <button
                    type="button"
                    className={`restaurant-heart ${
                      favourites.includes(
                        "restaurant"
                      )
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      toggleFavourite(
                        "restaurant"
                      )
                    }
                    aria-label="Favourite restaurant"
                  >
                    <Heart
                      size={20}
                      fill={
                        favourites.includes(
                          "restaurant"
                        )
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                </div>

                <div className="restaurant-meta">

                  <span className="restaurant-rating">
                    <Star
                      size={14}
                      fill="currentColor"
                    />
                    {selectedRestaurant?.rating ||
                      "4.8"}
                  </span>

                  <span>
                    <Clock3 size={14} />
                    {selectedRestaurant?.time ||
                      "20–35 min"}
                  </span>

                  <span>
                    <MapPin size={14} />
                    {selectedRestaurant?.location ||
                      "Nearby"}
                  </span>

                  <span>
                    ₹
                    {selectedRestaurant?.pricePerPerson ||
                      "250"}{" "}
                    for two
                  </span>

                </div>

                <p className="restaurant-description">
                  Enjoy freshly prepared food
                  made with quality ingredients,
                  attractive offers and quick
                  delivery through TastyRoute.
                </p>

                <div className="hero-benefits">

                  <span>
                    <Truck size={16} />
                    Fast delivery
                  </span>

                  <span>
                    <Leaf size={16} />
                    Fresh ingredients
                  </span>

                  <span>
                    <CheckCircle2 size={16} />
                    Quality assured
                  </span>

                  <span>
                    <Sparkles size={16} />
                    Top rated
                  </span>

                </div>

              </div>

              {/* RIGHT IMAGE */}

              <div className="restaurant-hero-visual">

                <div className="hero-image-glow" />

                <div className="hero-food-image-wrap">

                  {heroImages.map(
                    (hero, index) => (
                      <img
                        key={`${hero.name}-${index}`}
                        className={`hero-food-image ${
                          index === heroIndex
                            ? "active"
                            : ""
                        }`}
                        src={hero.image}
                        alt={hero.name}
                        onError={
                          handleImageError
                        }
                      />
                    )
                  )}

                  <div className="hero-image-label">
                    <span className="hero-live-dot" />
                    Freshly prepared
                  </div>

                </div>

                <div className="floating-food-card floating-card-one">

                  <div className="floating-food-icon">
                    <Truck size={17} />
                  </div>

                  <div>
                    <strong>
                      Fast Delivery
                    </strong>
                    <span>
                      20–35 minutes
                    </span>
                  </div>

                </div>

                <div className="floating-food-card floating-card-two">

                  <div className="floating-food-icon">
                    <Star
                      size={17}
                      fill="currentColor"
                    />
                  </div>

                  <div>
                    <strong>
                      Top Rated
                    </strong>
                    <span>
                      Loved by customers
                    </span>
                  </div>

                </div>

                <div className="hero-image-dots">
                  {heroImages.map(
                    (_, index) => (
                      <button
                        key={index}
                        type="button"
                        className={
                          index === heroIndex
                            ? "active"
                            : ""
                        }
                        onClick={() =>
                          setHeroIndex(
                            index
                          )
                        }
                        aria-label={`Show food ${index + 1}`}
                      />
                    )
                  )}
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =================================================
          OFFERS
      ================================================= */}

      <section className="restaurant-offers-section">

        <div className="restaurant-menu-container">

          <div className="section-heading-row">

            <div>
              <span className="section-kicker">
                <Tag size={13} />
                EXCLUSIVE DEALS
              </span>

              <h2>
                Offers made for{" "}
                <span>food lovers</span>
              </h2>

              <p>
                Save more on your favourite
                dishes today.
              </p>
            </div>

            <button
              type="button"
              className="offer-heading-count"
              onClick={() =>
                setShowOffers(
                  (value) => !value
                )
              }
            >
              {showOffers
                ? "Hide Offers"
                : "View All Offers"}
              <ChevronRight
                size={15}
              />
            </button>

          </div>

          <div
            className={`offers-grid ${
              showOffers
                ? "offers-expanded"
                : ""
            }`}
          >

            <article className="offer-card offer-card-orange">

              <div className="offer-card-icon">
                <Percent size={21} />
              </div>

              <div className="offer-card-content">

                <span className="offer-small-title">
                  LIMITED OFFER
                </span>

                <h3>
                  FLAT 20% OFF
                </h3>

                <p>
                  Get flat 20% discount on
                  orders above ₹499.
                </p>

                <span className="offer-code">
                  CODE: TASTY20
                </span>

              </div>

            </article>

            <article className="offer-card offer-card-dark">

              <div className="offer-card-icon">
                <Truck size={21} />
              </div>

              <div className="offer-card-content">

                <span className="offer-small-title">
                  DELIVERY DEAL
                </span>

                <h3>
                  FREE DELIVERY
                </h3>

                <p>
                  Free delivery on orders
                  above ₹299.
                </p>

                <span className="offer-code">
                  CODE: FREEDEL
                </span>

              </div>

            </article>

            <article className="offer-card offer-card-light">

              <div className="offer-card-icon">
                <Tag size={21} />
              </div>

              <div className="offer-card-content">

                <span className="offer-small-title">
                  WEEKEND SPECIAL
                </span>

                <h3>
                  ₹100 OFF
                </h3>

                <p>
                  Enjoy an extra ₹100 off
                  on selected orders.
                </p>

                <span className="offer-code">
                  CODE: WEEKEND100
                </span>

              </div>

            </article>

          </div>

        </div>

      </section>

      {/* =================================================
          MENU
      ================================================= */}

      <section className="restaurant-menu-section">

        <div className="restaurant-menu-container">

          <div className="menu-section-top">

            <div>

              <span className="section-kicker">
                <Utensils size={13} />
                OUR MENU
              </span>

              <h2>
                What are you{" "}
                <span>craving?</span>
              </h2>

              <p>
                {selectedRestaurant
                  ? `Freshly prepared favourites from ${selectedRestaurant.name}.`
                  : "Browse delicious dishes from our most-loved restaurants."}
              </p>

            </div>

            <div className="menu-item-count">
              <strong>
                {filteredItems.length}
              </strong>

              <span>
                dishes available
              </span>
            </div>

          </div>

          {/* SEARCH */}

          <div className="menu-controls">

            <div className="menu-search">

              <Search size={18} />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Search dishes, restaurants..."
              />

              {search && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() =>
                    setSearch("")
                  }
                >
                  <X size={16} />
                </button>
              )}

            </div>

          </div>

          {/* CATEGORY */}

          <div className="menu-category-scroll">

            {categories.map(
              (category) => (
                <button
                  key={category}
                  type="button"
                  className={`menu-category ${
                    activeCategory ===
                    category
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(
                      category
                    )
                  }
                >
                  {category}

                  <span>
                    {
                      menuItems.filter(
                        (item) =>
                          category ===
                            "All" ||
                          item.category ===
                            category
                      ).length
                    }
                  </span>
                </button>
              )
            )}

          </div>

          {/* FOOD GRID */}

          {filteredItems.length > 0 ? (

            <div className="restaurant-food-grid">

              {filteredItems.map(
                (item, index) => {

                  const originalPrice =
                    getOriginalPrice(
                      item
                    );

                  const discount =
                    getDiscount(item);

                  const quantity =
                    quantities[
                      item.id
                    ] || 0;

                  const liked =
                    favourites.includes(
                      item.id
                    );

                  return (
                    <article
                      className="restaurant-food-card"
                      key={item.id}
                      style={{
                        "--card-delay": `${
                          Math.min(
                            index * 50,
                            400
                          )
                        }ms`,
                      }}
                    >

                      {/* OFFER */}

                      <div className="food-card-offer">
                        <Percent
                          size={11}
                        />
                        {discount}% OFF
                      </div>

                      {/* IMAGE */}

                      <div className="food-card-image">

                        <img
                          src={validImage(
                            item.image,
                            item.name
                          )}
                          alt={item.name}
                          onError={
                            handleImageError
                          }
                        />

                        <div className="food-card-image-overlay" />

                        <button
                          type="button"
                          className={`food-like-button ${
                            liked
                              ? "liked"
                              : ""
                          }`}
                          onClick={() =>
                            toggleFavourite(
                              item.id
                            )
                          }
                          aria-label={`Favourite ${item.name}`}
                        >
                          <Heart
                            size={17}
                            fill={
                              liked
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>

                        <span className="popular-food-badge">
                          <Flame
                            size={12}
                          />
                          {item.badge ||
                            "Popular"}
                        </span>

                      </div>

                      {/* BODY */}

                      <div className="food-card-body">

                        <div className="food-card-topline">

                          <span className="food-category">
                            {item.category}
                          </span>

                          <span className="food-rating">
                            <Star
                              size={12}
                              fill="currentColor"
                            />
                            {item.rating ||
                              "4.7"}
                          </span>

                        </div>

                        <h3>
                          {item.name}
                        </h3>

                        {!selectedRestaurant && (
                          <div className="food-restaurant-name">
                            <MapPin
                              size={12}
                            />
                            {item.restaurant ||
                              "TastyRoute"}
                          </div>
                        )}

                        <p className="food-description">
                          {item.description}
                        </p>

                        <div className="food-card-bottom">

                          <div className="food-price-box">

                            <div className="price-row">

                              <span className="old-price">
                                ₹
                                {
                                  originalPrice
                                }
                              </span>

                              <span className="current-price">
                                ₹
                                {
                                  item.price
                                }
                              </span>

                            </div>

                            <span className="saving-text">
                              Save ₹
                              {
                                originalPrice -
                                Number(
                                  item.price
                                )
                              }
                            </span>

                          </div>

                          {quantity === 0 ? (

                            <button
                              type="button"
                              className="add-food-button"
                              onClick={() =>
                                addDish(item)
                              }
                            >
                              <Plus
                                size={15}
                              />
                              Add
                            </button>

                          ) : (

                            <div className="quantity-control">

                              <button
                                type="button"
                                onClick={() =>
                                  decreaseQuantity(
                                    item
                                  )
                                }
                                aria-label="Decrease quantity"
                              >
                                <Minus
                                  size={14}
                                />
                              </button>

                              <strong>
                                {quantity}
                              </strong>

                              <button
                                type="button"
                                onClick={() =>
                                  addDish(item)
                                }
                                aria-label="Increase quantity"
                              >
                                <Plus
                                  size={14}
                                />
                              </button>

                            </div>

                          )}

                        </div>

                      </div>

                    </article>
                  );
                }
              )}

            </div>

          ) : (

            <div className="menu-no-results">

              <div className="no-results-icon">
                <Search size={28} />
              </div>

              <h3>
                No dishes found
              </h3>

              <p>
                Try another dish name or
                choose a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory(
                    "All"
                  );
                }}
              >
                Show all dishes
              </button>

            </div>

          )}

        </div>

      </section>

      {/* =================================================
          BOTTOM PROMO
      ================================================= */}

      <section className="menu-bottom-promo">

        <div className="restaurant-menu-container">

          <div className="menu-promo-card">

            <div>

              <span>
                <Sparkles size={14} />
                TASTYROUTE SPECIAL
              </span>

              <h2>
                Good food.
                <br />
                Better offers.
              </h2>

              <p>
                Order your favourites today
                and enjoy exclusive deals.
              </p>

            </div>

            <div className="promo-icon">
              <ShoppingBag
                size={42}
              />
            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          TOAST
      ================================================= */}

      {toast && (
        <div className="menu-cart-toast">

          <img
            src={toast.image}
            alt=""
            onError={
              handleImageError
            }
          />

          <div>

            <strong>
              Added to cart
            </strong>

            <span>
              {toast.name}
            </span>

          </div>

          <CheckCircle2
            size={20}
          />

        </div>
      )}

      {/* =================================================
          FLOATING CART
      ================================================= */}

      <Link
        to="/cart"
        className="floating-menu-cart"
      >
        <ShoppingBag size={20} />
        <span>View Cart</span>
      </Link>

    </main>
  );
};

export default Menu;