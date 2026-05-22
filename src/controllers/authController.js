import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email })
    if (existingUser)
      return res.status(400).json({ message: "Studet already he yaar" })
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    })
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ message: err.message })
}}
export const login = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user)
      return res.status(404).json({ message: "User not found" })
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" })
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    )
    res.json({ success: true, token })
  } catch (err) {
res.status(500).json({ message: err.message })
}}
export const getUser = async (req, res) => {
  const user = await User.findById(req.params.id)
  res.json(user)}
export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true })
  res.json(user)}
export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.json({ message: "User deleted" })}