const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String , required: true },
    email: { type: String , required: true , unique: true },
    phone: { type: String },
    notification: {
        type: String,
        enum: ["email" , "sms" , "both"],
        default: "email"
    },
    verified: { type: Boolean , default: false }
});

module.exports = mongoose.model("User", userSchema);