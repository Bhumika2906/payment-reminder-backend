const User = require("../models/User");
const Otp = require("../models/Otp");
const jwt = require("jsonwebtoken");
const { sendOtp } = require("../utils/mailer");

exports.sendOtp = async(req , res) => {
    try {
     const { name , email , phone , notification } = req.body;

     if(!email ) {
        return res.status(400).json({ error: "Email is required"});
     }

     const otp = Math.floor(100000 + Math.random() * 900000 ).toString();

     //remove old otp
     await Otp.deleteMany({ email });

     //Save new OTP
     const newOtp = new Otp({email , otp});
     await newOtp.save();

     //Send OTP via email
     await sendOtp(email, otp);

     //create or  update user
     let user = await User.findOne({ email });

     if(!user) {
        user = new User({ name , email , phone , notification });
        await user.save();
     } else {
        //If user already exists but not verified , update name/phone/pref
        if(!user.verified) {
            user.name = name;
            user.phone = phone;
            user.notification = notification;
            await user.save();
        }
     }

     res.json({ message: "OTP sent successfully to email "});
    } catch (error) {
        console.error("Send OTP Error:", error);
        res.status(500).json({ error: "Internal Server Error "});
    }
};

exports.verifyOtp = async(req , res) => {
    try {
        const { email , otp } = req.body;

        if(!email || !otp ) {
            return res.status(400).json({ error: "Email and OTP are required "});

        }
        const validOtp = await Otp.findOne({ email, otp });
        if(!validOtp) {
            return res.status(400).json({ error: "Invalid or expired OTP"});
        }

        //mark user as verified 
        await User.updateOne({ email} , { verified: true});

        const user = await User.findOne({ email });

        //issue jwt token
        const token = jwt.sign({ id: user._id } , process.env.JWT_SECRET , { expiresIn: "7d" } );


        //clean up used otp
        await Otp.deleteMany({ email });

        res.json({
      message: "OTP verified successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        notification: user.notification,
      },
    });


    } catch(error) {
        console.error("verify otp error:", error);
        res.status(500).json({error: "Internal Server Error"});
    }
};