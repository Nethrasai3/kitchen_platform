import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User.js";
import { sendVerificationEmail } from "../services/email.js";

const r = Router();

const signupSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email format").trim(),
});

const verifySchema = z.object({
  email: z.string().email("Invalid email format").trim(),
  code: z.string().length(6, "Code must be 6 digits"),
});

const setPasswordSchema = z.object({
  email: z.string().email("Invalid email format").trim(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email format").trim(),
  password: z.string().min(1, "Password is required"),
});

/**
 * @swagger
 * /auth/signup:
 *   post:
 *     summary: Start signup process by sending a verification code
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email]
 *             properties:
 *               name: { type: string, example: "John Doe" }
 *               email: { type: string, example: "john@example.com" }
 *     responses:
 *       200:
 *         description: Verification code sent
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Verification code sent to email" }
 *       400:
 *         description: Invalid input or email already registered
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error: { type: string, example: "Email already registered" }
 *       500:
 *         description: Server error
 */
r.post("/signup", async (req, res) => {
  try {
    console.log("Signup Request Body:", req.body); // Debug log
    const data = signupSchema.parse(req.body);
    const existing = await User.findOne({ email: data.email });
    if (existing)
      return res.status(400).json({ error: "Email already registered" });

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 10 * 60 * 1000);

    await User.create({
      name: data.name,
      email: data.email,
      verificationCode: code,
      verificationExpires: expires,
    });

    await sendVerificationEmail(data.email, code);
    res.json({ message: "Verification code sent to email" });
  } catch (err) {
    console.error("Signup Error:", err); // Debug log
    res.status(400).json({
      error:
        err.errors?.map((e) => e.message).join(", ") || "Validation failed",
    });
  }
});

/**
 * @swagger
 * /auth/verify:
 *   post:
 *     summary: Verify email with code
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, code]
 *             properties:
 *               email: { type: string, example: "john@example.com" }
 *               code: { type: string, example: "123456" }
 *     responses:
 *       200:
 *         description: Email verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: "Email verified, please set your password" }
 *       400:
 *         description: Invalid or expired code
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error: { type: string, example: "Invalid or expired code" }
 *       500:
 *         description: Server error
 */
r.post("/verify", async (req, res) => {
  try {
    console.log("Verify Request Body:", req.body); // Debug log
    const { email, code } = verifySchema.parse(req.body);
    const user = await User.findOne({
      email,
      verificationCode: code,
      verificationExpires: { $gt: new Date() },
    });
    if (!user)
      return res.status(400).json({ error: "Invalid or expired code" });

    user.isVerified = true;
    user.verificationCode = null;
    user.verificationExpires = null;
    await user.save();

    res.json({ message: "Email verified, please set your password" });
  } catch (err) {
    console.error("Verify Error:", err); // Debug log
    res.status(400).json({
      error:
        err.errors?.map((e) => e.message).join(", ") || "Validation failed",
    });
  }
});

/**
 * @swagger
 * /auth/set-password:
 *   post:
 *     summary: Set password for verified user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: "john@example.com" }
 *               password: { type: string, example: "password123" }
 *     responses:
 *       200:
 *         description: Password set, user logged in
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token: { type: string, example: "jwt.token.here" }
 *                 role: { type: string, example: "CASHIER" }
 *                 name: { type: string, example: "John Doe" }
 *       400:
 *         description: Email not verified or not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error: { type: string, example: "Email not verified or not found" }
 *       500:
 *         description: Server error
 */
r.post("/set-password", async (req, res) => {
  try {
    console.log("Set Password Request Body:", req.body); // Debug log
    const { email, password } = setPasswordSchema.parse(req.body);
    const user = await User.findOne({ email, isVerified: true });
    if (!user)
      return res.status(400).json({ error: "Email not verified or not found" });

    user.passwordHash = await bcrypt.hash(password, 10);
    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({ token, role: user.role, name: user.name });
  } catch (err) {
    console.error("Set Password Error:", err); // Debug log
    res.status(400).json({
      error:
        err.errors?.map((e) => e.message).join(", ") || "Validation failed",
    });
  }
});

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login with email and password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: "john@example.com" }
 *               password: { type: string, example: "password123" }
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token: { type: string, example: "jwt.token.here" }
 *                 role: { type: string, example: "CASHIER" }
 *                 name: { type: string, example: "John Doe" }
 *       401:
 *         description: Invalid credentials or email not verified
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error: { type: string, example: "Invalid credentials or email not verified" }
 *       400:
 *         description: Validation failed
 */
r.post("/login", async (req, res) => {
  try {
    console.log("Login Request Body:", req.body); // Debug log
    const { email, password } = loginSchema.parse(req.body);
    const user = await User.findOne({ email, isVerified: true });
    if (!user)
      return res
        .status(401)
        .json({ error: "Invalid credentials or email not verified" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({ token, role: user.role, name: user.name });
  } catch (err) {
    console.error("Login Error:", err); // Debug log
    res.status(400).json({
      error:
        err.errors?.map((e) => e.message).join(", ") || "Validation failed",
    });
  }
});

export default r;
