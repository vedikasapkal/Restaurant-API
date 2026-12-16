export const restaurants = [
  {
    id: "spice-junction",
    name: "Spice Junction",
    cuisine: "North Indian • Chinese • Fast Food",
    time: "30-40 min",
    rating: 4.5,
    reviews: "1.2k+ reviews",
    image: "🥘",
    discount: "20% OFF",
    menu: [
      { id: "sj-1", name: "Paneer Butter Masala", desc: "Rich and creamy paneer curry with butter.", price: 160, emoji: "🍛" },
      { id: "sj-2", name: "Veg Biryani", desc: "Aromatic rice with fresh vegetables and spices.", price: 140, emoji: "🍲" },
      { id: "sj-3", name: "Chicken Tikka", desc: "Juicy chicken with special masala.", price: 180, emoji: "🍗" },
      { id: "sj-4", name: "Garlic Naan", desc: "Soft naan with garlic and butter.", price: 60, emoji: "🥖" },
    ],
  },
  {
    id: "pizza-paradise",
    name: "Pizza Paradise",
    cuisine: "Pizza • Italian",
    time: "25-35 min",
    rating: 4.6,
    reviews: "980+ reviews",
    image: "🍕",
    discount: "Flat ₹99 Off",
    menu: [
      { id: "pp-1", name: "Margherita Pizza", desc: "Classic cheese and tomato pizza.", price: 280, emoji: "🍕" },
      { id: "pp-2", name: "Farmhouse Pizza", desc: "Loaded with fresh veggies.", price: 320, emoji: "🍕" },
      { id: "pp-3", name: "Garlic Bread", desc: "Crunchy garlic bread with herbs.", price: 120, emoji: "🥖" },
    ],
  },
  {
    id: "burger-hub",
    name: "Burger Hub",
    cuisine: "Burgers • Fast Food",
    time: "20-30 min",
    rating: 4.4,
    reviews: "760+ reviews",
    image: "🍔",
    discount: "Buy 1 Get 1",
    menu: [
      { id: "bh-1", name: "Crispy Chicken Burger", desc: "Extra cheese, no onion.", price: 220, emoji: "🍔" },
      { id: "bh-2", name: "Classic Veg Burger", desc: "Loaded patty with fresh veggies.", price: 180, emoji: "🍔" },
      { id: "bh-3", name: "Peri Peri Fries", desc: "Crispy fries with peri peri spice.", price: 110, emoji: "🍟" },
    ],
  },
  {
    id: "the-bowl-house",
    name: "The Bowl House",
    cuisine: "Healthy • Salads",
    time: "25-35 min",
    rating: 4.3,
    reviews: "540+ reviews",
    image: "🥗",
    discount: "Free Delivery",
    menu: [
      { id: "tb-1", name: "Avocado Protein Bowl", desc: "Quinoa, avocado, grilled chicken.", price: 260, emoji: "🥗" },
      { id: "tb-2", name: "Greek Salad", desc: "Feta, olives, cucumber, tomato.", price: 210, emoji: "🥗" },
    ],
  },
];

export const getRestaurantById = (id) => restaurants.find((r) => r.id === id);
