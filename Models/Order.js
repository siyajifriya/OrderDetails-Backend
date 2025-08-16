import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    orderid: { type: String, required: true, unique: true },
    ordermetaddetails: { type: Object, required: true }, // customer info json
    status: { type: String, default: "PLACED" },
    total_amount: { type: Number, required: true },
    created_at: { type: Date, default: Date.now }
  },
  { collection: "suborder_details" } // same as requested
);

export default mongoose.model("Order", orderSchema);
