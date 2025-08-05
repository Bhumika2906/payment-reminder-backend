const Payment = require('../models/Payment');

//Post / api / payment will create new payment
const createPayment = async(req , res) => {
    try {
        const { paymentName , description , amount , category , deadline , status } = req.body;

        if(!paymentName || !amount || !deadline) {
            return res.status(400).json({ error: "Payment name , amount , and deadline are required."});
        }

        const newPayment = new Payment ({
            userId: req.user.userId, //from jwt auth middleware
            paymentName,
            description,
            amount,
            category,
            deadline,
            status: status || 'pending',

        });

        await newPayment.save();
        res.status(201).json({ message:"Payment created successfully",payment: newPayment});
    } catch(error) {
        console.error("create payment error:",error);
        res.status(500).json({error: "Server error creating payment"});
    }
};

const getUserPayments = async (req, res) => {
  const userId = req.user.userId; // from token middleware
  try {
    const payments = await Payment.find({ userId }).sort({ deadline: 1 });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch payments" });
  }
};

const updatePaymentStatus = async (req, res) => {
  try {
    const updated = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
};

const deletePayment = async (req, res) => {
  try {
    await Payment.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
};

module.exports = {
  createPayment,
  getUserPayments,
  updatePaymentStatus,
  deletePayment,
};
