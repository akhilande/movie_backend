const express = require("express");
const bcrypt = require("bcrypt");
const { signJwt } = require("./jwt");
const User = require("./user_model");

const userRouter = express.Router();

userRouter.post("/register", async (req, res) => {
  const { password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const newUser = new User({ ...req.body, password: hashed });
  await newUser.save();
  res.json({ message: "New User added Successfully" });
});

userRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const userDetails = await User.findOne({ email });
    if (!userDetails) {
      res.json({ message: "Emial Not Registered" });
    }

    const isValid = await bcrypt.compare(password, userDetails.password);

    if (!isValid) {
      res.json({ message: "Invalid Password" });
    }
    const token = signJwt({ id: userDetails._id, role: userDetails.role });
    res.json({ token });
  } catch (err) {
    res.json("Error Occured");
  }
});

module.exports = userRouter