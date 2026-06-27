import mongoose from "mongoose";
import dotenv from "dotenv";
import foodModel from "../models/foodModel.js";

dotenv.config();

const foods = [
  {
    name: "Greek Salad",
    description: "Fresh vegetables with feta cheese",
    price: 12,
    category: "Salad",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754"
  },
  {
    name: "Veg Salad",
    description: "Healthy and tasty salad bowl",
    price: 18,
    category: "Salad",
    image: "https://images.unsplash.com/photo-1597130869926-224e85944619"
  },
  {
    name: "Clover Salad",
    description: "Nutrient rich leafy vegetables",
    price: 16,
    category: "Salad",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061"
  },
  {
    name: "Chicken Salad",
    description: "Grilled chicken with veggies",
    price: 24,
    category: "Salad",
    image: "https://images.unsplash.com/photo-1666599028424-e316d4e34aa6"
  },

  // 🌯 ROLLS
  {
    name: "Paneer Roll",
    description: "Crispy wrap stuffed with paneer and spices",
    price: 10,
    category: "Rolls",
    image: "https://www.awesomecuisine.com/wp-content/uploads/2007/11/Paneer-Roll.jpg"
  },
  {
    name: "Chicken Kathi Roll",
    description: "Chicken tikka wrapped with onions and sauces",
    price: 14,
    category: "Rolls",
    image: "https://images.unsplash.com/photo-1762631383471-41fca144ca64"
  },

  // 🍝 PASTA
  {
    name: "White Sauce Pasta",
    description: "Creamy Alfredo pasta",
    price: 22,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
  },
  {
    name: "Red Sauce Pasta",
    description: "Tangy and spicy tomato base pasta",
    price: 20,
    category: "Pasta",
    image: "https://plus.unsplash.com/premium_photo-1664478288635-b9703a502393"
  },

  // 🍜 NOODLES
  {
    name: "Veg Hakka Noodles",
    description: "Asian style wok tossed noodles",
    price: 15,
    category: "Noodles",
    image: "https://images.unsplash.com/photo-1741243412484-558eb91fe8c7"
  },
  

  // 🥪 SANDWICH
  {
    name: "Veg Cheese Sandwich",
    description: "Loaded with veggies & cheese",
    price: 12,
    category: "Sandwich",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
  },
  

  // 🍰 CAKES & DESSERTS
 
  {
    name: "Strawberry Pastry",
    description: "Sweet and fluffy pink treat",
    price: 10,
    category: "Deserts Dishes",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd"
  },
  {
    name: "Brownie with Ice Cream",
    description: "Hot brownie topped with vanilla ice cream",
    price: 18,
    category: "Deserts Dishes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
  },

  // 🌱 PURE VEG ITEMS
  {
  name: "Chicken Noodles",
  description: "Spicy chicken street style noodles",
  price: 18,
  category: "Noodles",
  image: "https://images.unsplash.com/photo-1644083152667-2c78739e882a"
},
{
  name: "Club Sandwich",
  description: "Layered sandwich with chicken & veggies",
  price: 16,
  category: "Sandwich",
  image: "https://www.tasteofhome.com/wp-content/uploads/2025/04/Turkey-Club-Sandwich_EXPS_FT25_278726_EC_0408_5.jpg"
},
{
  name: "Chocolate Cake",
  description: "Rich and moist chocolate layered cake",
  price: 30,
  category: "Cake Dishes",
  image: "https://bakewithzoha.com/wp-content/uploads/2023/03/easy-chocolate-cake-featured2-1.jpg"
},
{
  name: "Paneer Butter Masala",
  description: "Authentic Indian cottage cheese curry",
  price: 25,
  category: "Pure Veg",
  image: "https://i0.wp.com/aartimadan.com/wp-content/uploads/2023/11/Paneer-Butter-Masala-Restaurant-Style.jpg"
},
{
  name: "Veg Biryani",
  description: "Spiced aromatic basmati rice",
  price: 20,
  category: "Pure Veg",
  image: "https://www.dwarakaorganic.com/wp-content/uploads/2024/07/Veg-Biryani-Recipe-870x470-1.jpg"
}


];

async function seedFoods() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await foodModel.deleteMany({});
    await foodModel.insertMany(foods);
    console.log("Foods inserted successfully!");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedFoods();
