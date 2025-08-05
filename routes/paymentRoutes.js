const express = require("express");
const router = express.Router();
const {
  createPayment,
  getUserPayments,
  updatePaymentStatus,
  deletePayment,
} = require("../controllers/paymentController");
const {authenticateUser} = require("../middlewares/auth"); // assumes JWT auth

router.post("/", authenticateUser, createPayment);
router.get("/", authenticateUser, getUserPayments);
router.patch("/:id", authenticateUser, updatePaymentStatus);
router.delete("/:id", authenticateUser, deletePayment);

module.exports = router;





