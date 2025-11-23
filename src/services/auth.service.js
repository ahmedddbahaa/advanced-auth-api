import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const JWT_SECRET = process.env.JWT_SECRET;

export const registerService = async (email, password) => {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("User already exists");

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashed });
  return { id: user._id, email: user.email };
};

export const loginService = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Wrong email or password");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Wrong email or password");

  const token = jwt.sign({ sub: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1h" });
  return { token, user: { id: user._id, email: user.email } };
};
