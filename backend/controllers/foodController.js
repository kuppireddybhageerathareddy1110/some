// import foodModel from "../models/foodModel.js";

// // Add food item
// const addFood = async (req, res) => {
//   // Check if the file was uploaded
//   if (!req.file) {
//     return res.status(400).json({ success: false, message: "No file uploaded" });
//   }

//   let image_filename = `${req.file.filename}`;

//   const food = new foodModel({
//     name: req.body.name,
//     description: req.body.description,
//     price: req.body.price,
//     category: req.body.category,
//     image: image_filename
//   });

//   try {
//     await food.save();
//     res.json({ success: true, message: "Food Added" });
//   } catch (error) {
//     console.error(error);
//     res.json({ success: false, message: "Error" });
//   }
// };



// export { addFood };


import foodModel from "../models/foodModel.js";
import fs from 'fs'; // Import the fs module

// Add food item
const addFood = async (req, res) => {
  // Check if the file was uploaded
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }

  let image_filename = `${req.file.filename}`;

  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: image_filename
  });

  try {
    await food.save();
    res.json({ success: true, message: "Food Added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error saving food item", error: error.message });
  }
}

// List all food items
const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
}

// Remove food item
const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);

    if (!food) {
      return res.status(404).json({ success: false, message: "Food item not found" });
    }

    // Remove the image file
    fs.unlink(`uploads/${food.image}`, (err) => {
      if (err) {
        console.error('Error removing image file:', err);
        return res.status(500).json({ success: false, message: "Error removing image file" });
      }
    });

    // Remove the food item from the database
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Food removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
}

export { addFood, listFood, removeFood };
