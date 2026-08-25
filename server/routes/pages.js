import express from "express";
const router = express.Router();

// Home
router.get("/", (req, res) => res.render("home"));

// Destinations
router.get("/destinations", (req, res) => {
  const states = [
    { name: "Madhya Pradesh", image: "/images/mp.jpg", slug: "madhya-pradesh" },
    { name: "Rajasthan", image: "/images/rajasthan.jpg", slug: "rajasthan" }
  ];
  res.render("destinations", { states });
});

// Cities
router.get("/destinations/:stateSlug", (req, res) => {
  const cities = [
    { name: "Indore", image: "/images/indore.jpg", slug: "indore" },
    { name: "Bhopal", image: "/images/bhopal.jpg", slug: "bhopal" }
  ];
  res.render("cities", { stateName: req.params.stateSlug, stateSlug: req.params.stateSlug, cities });
});

// City Details
router.get("/destinations/:stateSlug/:citySlug", (req, res) => {
  const places = [
    { name: "Rajwada Palace", image: "/images/rajwada.jpg", details: "Historic palace in Indore." },
    { name: "Lal Bagh Palace", image: "/images/lalbagh.jpg", details: "Beautiful heritage site." }
  ];
  res.render("cityDetails", { cityName: req.params.citySlug, places });
});

// Packages
router.get("/packages", (req, res) => {
  const packages = [
    { title: "Goa Beach Tour", description: "3 days in Goa", price: 5000, slug: "goa-tour" },
    { title: "Jaipur Heritage", description: "2 days in Jaipur", price: 4000, slug: "jaipur-tour" }
  ];
  res.render("packages", { packages });
});

// Package Details
router.get("/packages/:slug", (req, res) => {
  const package = { title: "Goa Beach Tour", description: "Enjoy beaches and nightlife", price: 5000 };
  res.render("packageDetails", { package });
});

// Booking
router.get("/booking", (req, res) => res.render("booking"));

// Login
router.get("/login", (req, res) => res.render("login"));

// Register
router.get("/register", (req, res) => res.render("register"));

// Admin Dashboard
router.get("/admin", (req, res) => res.render("adminDashboard"));

// Contact
router.get("/contact", (req, res) => res.render("contact"));

// Reviews
router.get("/reviews", (req, res) => res.render("reviews"));

export default router;
