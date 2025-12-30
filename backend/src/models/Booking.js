import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  packageName: { type: String, required: true },
  persons: { type: Number, required: true },
  pricePerPerson: { type: Number, required: true },
  totalPrice: { type: Number, required: true }
}, { timestamps: true });

export const Booking = mongoose.model("Booking", bookingSchema);
