const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

router.post("/signup", async (req, res) => {
    const { name, email, password, role } = req.body;
    const hash = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hash, role });
    res.json({ message: "Signup successful" });
});

router.post("/login", async (req, res) => {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email, role });

    if (!user) return res.status(400).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Invalid password" });

    res.json({ message: "Login successful", user });
});

module.exports = router;

