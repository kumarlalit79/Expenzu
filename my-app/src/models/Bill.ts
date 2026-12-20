import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const BillSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    amount: paise(),
    frequency: {
      type: String,
      enum: ["ONCE", "WEEKLY", "MONTHLY", "QUARTERLY", "YEARLY"],
      default: "MONTHLY",
    },
    nextDueDate: { type: Date, required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    subcategoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    paymentMethodId: {
      type: Schema.Types.ObjectId,
      ref: "PaymentMethod",
      default: null,
    },
    reminderDaysBefore: { type: Number, default: 2, min: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

BillSchema.index({ userId: 1, isActive: 1, nextDueDate: 1 });

export default models.Bill || model("Bill", BillSchema);
