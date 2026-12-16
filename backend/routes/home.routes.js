const express = require("express");

const router = express.Router();

/*
=========================================================
HOME / HERO VIDEO + POPULAR RESTAURANTS + TOP PICKS
=========================================================
*/

router.get("/hero-video", (req, res) => {
  res.status(200).json({
    success: true,

    title: "Featured Food Inspiration",

    /*
    =====================================================
    EXISTING HERO VIDEO
    DO NOT CHANGE
    =====================================================
    */

    videoUrl:
      "https://v1.pinimg.com/videos/iht/expMp4/f4/29/ec/f429ecd8925c80fe5258a7ffcca6bd0d_720w.mp4",

    embedUrl:
      "https://assets.pinterest.com/ext/embed.html?id=5277724560741746",

    width: 345,

    height: 713,

    /*
    =====================================================
    POPULAR RESTAURANTS
    =====================================================
    */

    popularRestaurants: [
      {
        id: "spice-junction",

        name: "Spice Junction",

        cuisine:
          "Indian • North Indian • Biryani",

        rating: "4.8",

        time: "25–35 min",

        price: "₹₹",

        location: "Nearby",

        category: "Indian Cuisine",

        detailVideoUrl:
          "https://v1.pinimg.com/videos/iht/expMp4/75/b0/6d/75b06d34f18f7490bdad1c0732a976b2_720w.mp4",

        detailPosterUrl:
          "https://i.pinimg.com/videos/thumbnails/originals/75/b0/6d/75b06d34f18f7490bdad1c0732a976b2.0000000.jpg",

        videoUrl:
          "https://v1.pinimg.com/videos/iht/expMp4/d7/07/52/d70752cb4de53bf762fd19945a3ac9d2_720w.mp4",

        posterUrl:
          "https://i.pinimg.com/videos/thumbnails/originals/d7/07/52/d70752cb4de53bf762fd19945a3ac9d2.0000000.jpg",

        cuisineMedia: {
          Biryani: {
            embedUrl:
              "https://assets.pinterest.com/ext/embed.html?id=789396640980567282",

            width: 345,

            height: 714,
          },
        },
      },

      {
        id: "pizza-paradise",

        name: "Pizza Paradise",

        cuisine:
          "Italian • Pizza • Pasta",

        rating: "4.7",

        time: "20–30 min",

        price: "₹₹",

        location: "Nearby",

        category: "Italian Cuisine",

        detailEmbedUrl:
          "https://www.youtube.com/embed/XSQN4fZ0UUQ?autoplay=1&mute=1&loop=1&playlist=XSQN4fZ0UUQ&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1",

        videoUrl:
          "https://v1.pinimg.com/videos/mc/720p/2d/78/14/2d7814b1344bcd82a858b7821aec52e3.mp4",

        posterUrl:
          "https://i.pinimg.com/videos/thumbnails/originals/2d/78/14/2d7814b1344bcd82a858b7821aec52e3.0000000.jpg",

        cuisineMedia: {
          Italian: {
            embedUrl:
              "https://assets.pinterest.com/ext/embed.html?id=2744449770255730",

            width: 345,

            height: 713,
          },

          Pasta: {
            embedUrl:
              "https://assets.pinterest.com/ext/embed.html?id=2603712281399006",

            width: 345,

            height: 714,
          },
        },
      },

      {
        id: "burger-hub",

        name: "Burger Hub",

        cuisine:
          "Burgers • Fast Food • Fries",

        rating: "4.6",

        time: "15–25 min",

        price: "₹",

        location: "Nearby",

        category: "Fast Food",

        detailEmbedUrl:
          "https://player.vimeo.com/video/418408035?background=1&autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0&dnt=1",

        videoUrl:
          "https://v1.pinimg.com/videos/iht/expMp4/64/da/04/64da04e67975947712601cfdb5d89235_720w.mp4",

        posterUrl:
          "https://i.pinimg.com/videos/thumbnails/originals/64/da/04/64da04e67975947712601cfdb5d89235.0000000.jpg",

        cuisineMedia: {
          "Fast Food": {
            embedUrl:
              "https://assets.pinterest.com/ext/embed.html?id=2744449770255726",

            width: 345,

            height: 714,
          },

          Fries: {
            embedUrl:
              "https://assets.pinterest.com/ext/embed.html?id=1131036893950550486",

            width: 345,

            height: 714,
          },
        },
      },

      {
        id: "the-bowl-house",

        name: "The Bowl House",

        cuisine:
          "Healthy • Rice Bowls • Asian",

        rating: "4.8",

        time: "20–30 min",

        price: "₹₹",

        location: "Nearby",

        category: "Healthy Food",

        detailEmbedUrl:
          "https://assets.pinterest.com/ext/embed.html?id=930626710494986018",

        detailEmbedWidth: 345,

        detailEmbedHeight: 714,

        videoUrl:
          "https://v1.pinimg.com/videos/iht/expMp4/7c/af/a8/7cafa82b77ac9675634588ab3420931d_720w.mp4",

        posterUrl:
          "https://i.pinimg.com/videos/thumbnails/originals/7c/af/a8/7cafa82b77ac9675634588ab3420931d.0000000.jpg",
      },
    ],

    /*
    =========================================================
    TOP PICKS FOR YOU
    =========================================================

    IMPORTANT:
    These IMAGE URLs are sent from BACKEND.

    React only reads:
        item.image

    Later you can replace these URLs with MongoDB /
    Cloudinary image URLs without changing Home.jsx.
    =========================================================
    */

    topPicks: [
      {
        id: "top-paneer-butter-masala",

        name: "Paneer Butter Masala",

        restaurant: "Spice Junction",

        category: "North Indian",

        price: 160,

        rating: "4.8",

        time: "25–35 min",

        badge: "Popular",

        image:
          "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-margherita-pizza",

        name: "Margherita Pizza",

        restaurant: "Pizza Paradise",

        category: "Italian",

        price: 220,

        rating: "4.7",

        time: "20–30 min",

        badge: "Bestseller",

        image:
          "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-cheese-burger",

        name: "Classic Cheese Burger",

        restaurant: "Burger Hub",

        category: "Fast Food",

        price: 149,

        rating: "4.6",

        time: "15–25 min",

        badge: "Hot",

        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-chicken-bowl",

        name: "Asian Chicken Bowl",

        restaurant: "The Bowl House",

        category: "Asian",

        price: 199,

        rating: "4.8",

        time: "20–30 min",

        badge: "Top Pick",

        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-biryani",

        name: "Hyderabadi Biryani",

        restaurant: "Spice Junction",

        category: "Biryani",

        price: 180,

        rating: "4.9",

        time: "25–35 min",

        badge: "Bestseller",

        image:
          "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-pasta",

        name: "Creamy Alfredo Pasta",

        restaurant: "Pizza Paradise",

        category: "Pasta",

        price: 210,

        rating: "4.7",

        time: "20–30 min",

        badge: "Popular",

        image:
          "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-fries",

        name: "Loaded Cheese Fries",

        restaurant: "Burger Hub",

        category: "Fast Food",

        price: 129,

        rating: "4.6",

        time: "15–20 min",

        badge: "Hot",

        image:
          "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=90",
      },

      {
        id: "top-veg-bowl",

        name: "Healthy Veggie Bowl",

        restaurant: "The Bowl House",

        category: "Healthy",

        price: 179,

        rating: "4.8",

        time: "20–30 min",

        badge: "Healthy",

        image:
          "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=90",
      },
    ],
  });
});

module.exports = router;