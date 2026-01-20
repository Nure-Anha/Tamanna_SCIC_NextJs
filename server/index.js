// const express = require("express");
// const cors = require("cors");
// const path = require("path");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Serve images from server/images
// app.use('/images', express.static(path.join(__dirname, 'images')));

// const items = [
//   { id: 1, name: "Camera", price: 100, image: "http://localhost:5000/images/p1.jpg" },
//   { id: 2, name: "Headphone", price: 200, image: "http://localhost:5000/images/p2.jpg" },
//   { id: 3, name: "Smart Watch", price: 300, image: "http://localhost:5000/images/p3.jpg" },
//   { id: 4, name: "Sneakers", price: 400, image: "http://localhost:5000/images/p4.jpg" },
//   { id: 5, name: "Stool", price: 100, image: "http://localhost:5000/images/p5.jpg" },
//   { id: 6, name: "Perfume", price: 200, image: "http://localhost:5000/images/p6.jpg" },
//   { id: 7, name: "SkinCare", price: 300, image: "http://localhost:5000/images/p7.jpg" },
//   { id: 8, name: "Water Bottle", price: 400, image: "http://localhost:5000/images/p8.jpg" },
// ];


// app.get("/items", (req, res) => {
//   res.json(items);
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve images from server/images
app.use('/images', express.static(path.join(__dirname, 'images')));

const itemsData = [
  { id: 1, name: "Camera", price: 100, image: "p1.jpg" },
  { id: 2, name: "Headphone", price: 200, image: "p2.jpg" },
  { id: 3, name: "Smart Watch", price: 300, image: "p3.jpg" },
  { id: 4, name: "Sneakers", price: 400, image: "p4.jpg" },
  { id: 5, name: "Stool", price: 100, image: "p5.jpg" },
  { id: 6, name: "Perfume", price: 200, image: "p6.jpg" },
  { id: 7, name: "SkinCare", price: 300, image: "p7.jpg" },
  { id: 8, name: "Water Bottle", price: 400, image: "p8.jpg" },
];

// Dynamically add full URL for each item
app.get("/items", (req, res) => {
  const fullItems = itemsData.map(item => ({
    ...item,
    image: `${req.protocol}://${req.get('host')}/images/${item.image}`
  }));
  res.json(fullItems);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
