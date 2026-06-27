import jwt from "jsonwebtoken";

const authAdmin = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token)
      return res.json({ success: false, message: "No token provided" });

    const verified = jwt.verify(token, process.env.JWT_SECRET);

    if (verified.role !== "admin")
      return res.json({ success: false, message: "Unauthorized admin" });

    req.adminId = verified.id;
    next();
  } catch (error) {

    return res.json({ success: false, message: "Invalid token" });
  }
};

export default authAdmin;
