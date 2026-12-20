import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const WishlistItemSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    estimatedPrice: paise(),
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    priority: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "MEDIUM",
    },
    plannedDate: { type: Date },
    notes: { type: String, trim: true, maxlength: 500 },
    status: {
      type: String,
      enum: ["PLANNED", "SAVING", "PURCHASED", "CANCELLED"],
      default: "PLANNED",
    },
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "Transaction",
      default: null,
    },
  },
  { timestamps: true },
);

WishlistItemSchema.index({ userId: 1, status: 1, priority: 1 });

export default models.WishlistItem || model("WishlistItem", WishlistItemSchema);
