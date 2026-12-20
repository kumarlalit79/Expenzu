import { Schema, model, models } from "mongoose";

const PaymentMethodSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    icon: { type: String, default: "wallet" },
    isArchived: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

PaymentMethodSchema.index({ userId: 1, name: 1 }, { unique: true });

export default models.PaymentMethod ||
  model("PaymentMethod", PaymentMethodSchema);
