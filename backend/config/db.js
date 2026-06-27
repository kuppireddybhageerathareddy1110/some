
// import mongoose from 'mongoose';

// export const connectDB = async () => {
//   await mongoose.connect('mongodb+srv://bhageeratha22bce20355:Bhageeratha@cluster0.d7aeb.mongodb.net/food-del')
//     .then(() => console.log("DB connected"))
//     .catch((error) => console.error("Error connecting to DB", error));
// };

import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://bhageeratha22bce20355:bhageerath@cluster0.d7aeb.mongodb.net/food-del');
    console.log("DB connected");
  } catch (error) {
    console.error("Error connecting to DB", error.message);
    process.exit(1); // Exit process with failure
  }
};
