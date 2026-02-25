const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const soupsDB = [
  {
    id: 1,
    name: "Egusi Soup 🍲",
    price: "$18",
    image: "https://images.unsplash.com/photo-1604908177522-040c9c2c0d15"
  },
  {
    id: 2,
    name: "Ogbono Soup 🥣",
    price: "$17",
    image: "https://images.unsplash.com/photo-1625944525197-6f3d7eae14fa"
  },
  {
    id: 3,
    name: "Banga Soup 🌶",
    price: "$19",
    image: "https://images.unsplash.com/photo-1604909053194-03d66e3f6d14"
  }
];

let orderProgress = 65;

app.get("/api/special", (req, res) => {
  res.json(soupsDB[Math.floor(Math.random() * soupsDB.length)]);
});

app.get("/api/tracking", (req, res) => {
  res.json({ progress: orderProgress });
});

module.exports = app;