const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
require("./cron/mailRemainder");


dotenv.config();
const app = express();

app.use(cors({
    origin: [
    "https://payment-reminder-frontend.onrender.com", // deployed frontend
    "http://localhost:5000"                           // local frontend
  ],
}

));
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth" , authRoutes);

//mongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((error) => console.error(err));

const paymentRoutes = require('./routes/paymentRoutes');

//use after setting up middleware like express.json()
app.use('/api/payments' , paymentRoutes);

    console.log('Starting cron jobs...');
    require('./cron/mailRemainder');
    console.log('Cron jobs started successfully');
    console.log(`Payment reminders will run daily at 9:00 AM`);

const PORT = process.env.PORT || 5000;
app.listen(PORT , () => console.log(`Server running on port ${PORT}`));

