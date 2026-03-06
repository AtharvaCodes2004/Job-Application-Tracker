import express from "express";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import db from "../config/db.js";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../models/auth.model.js";
import { protect } from "../Middleware/authMiddleware.js";

dotenv.config();
const router = express.Router();

const cookieOption = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 30 * 24 * 60 * 60 * 1000,
};
const saltRounds = 10;
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};
router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide all the required fields",
        success: false,
      });
    }

    const userExists = await findUserByEmail(email);

    if (userExists) {
      return res
        .status(400)
        .json({
          message: "User already exists, please try logging in",
          success: false,
        });
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = await createUser(email, hashedPassword);

    const token = generateToken(newUser.id);
    res.cookie("jwtToken", token, cookieOption);
    res.status(201).json({ data: newUser });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(401)
        .json({
          message: "Please provide all the required fields",
          success: false,
        });
    }
    const user = await findUserByEmail(email);
    if (!user) {
      return res
        .status(404)
        .json({ message: "Invalid credentials", success: false });
    }
    const userData = user;
    const isMatch = await bcrypt.compare(password, userData.password);

    if (!isMatch) {
      return res
        .status(404)
        .json({ message: "Invalid credentials", success: false });
    }

    const token = generateToken(userData.id);
    res.cookie('token', token, cookieOption)

    res.status(201).json({ data: userData });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", success: false });
  }
});

//profile
router.get("/profile", async(req, res)=>{
    try{
        res.json(req.user)
    }catch(error){
        return res.status(500).json({message:"Internal server error", success:false})
    }
})

router.post("/logout",protect, async(req, res)=>{
    try{
        res.cookie('token', '', {...cookieOption, maxAge: 1})
        res.json({message: "Logged out successfully", success:true})
    }catch(error){
        return res.status(500).json({message:"Internal server error", success:false})
    } 
})

export default router