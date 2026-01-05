const mongoose = require("../db");

const userSchema = new mongoose.Schema({
    name: String,
    role: { type: String, enum: ["tailor", "customer"] },
    email: String,
    password: String
});

module.exports = mongoose.model("User", userSchema);

