import express from 'express';
import { addFood,listFood,removeFood } from '../controllers/foodController.js';
import multer from 'multer';

const foodRouter = express.Router();

// Set up Multer storage
const storage = multer.diskStorage({
  destination: 'uploads',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}${file.originalname}`);
  }
});

// Create the upload middleware
const upload = multer({ storage });

// Food Routes
foodRouter.post('/add', upload.single('image'), addFood)
foodRouter.get("/list",listFood)
foodRouter.post("/remove", removeFood)


export default foodRouter;
