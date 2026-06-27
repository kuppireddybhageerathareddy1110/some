import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  let token = null;

  if (req.headers.authorization) {
    const [type, tokenValue] = req.headers.authorization.split(" ");
    if (type === "Bearer") token = tokenValue;
  }

  if (!token) {
    return res.json({ success: false, message: "Not authorized, login again" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    console.log("🔥 AUTH VERIFIED — USER:", req.userId);
    next();
  } catch (error) {
    console.log("AUTH ERROR:", error);
    return res.json({ success: false, message: "Token invalid/expired" });
  }
};

export default authMiddleware;
