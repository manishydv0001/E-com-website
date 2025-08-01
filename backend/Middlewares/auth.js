import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";

export const Authenticated = async (req, res, next) => {
const authHeader = req.header("Auth");
console.log(authHeader);
if (!authHeader) {
  console.log("unauthraised user");
  
  return res.status(401).json({ message: "Login first" });
}
const token = authHeader;

  if (!token) return res.json({ message: "Login first" });

  const decoded = jwt.verify(token, "!@#$%^&*()");

  const id = decoded.userId;

  let user = await User.findById(id);

  if (!user) return res.json({ message: "User not exist" });

  req.user = user;
  next();

  // console.log(decoded)
};
