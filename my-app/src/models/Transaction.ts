import { Schema, model, models } from "mongoose";
import { TRANSACTION_TYPES, TRANSACTION_STATUSES } from "../lib/constants";

const TransactionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: TRANSACTION_TYPES, required: true },
    status: { type: String, enum: TRANSACTION_STATUSES, default: "COMPLETED" },

    amount: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "amount must be integer paise",
      },
    },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    notes: { type: String, trim: true, maxlength: 500 },
    date: { type: Date, required: true },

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

    classification: { type: String, default: null },

    link: {
      kind: {
        type: String,
        enum: ["LOAN", "DEBT", "RECEIVABLE", "BILL", "WISHLIST", "GOAL"],
      },
      refId: { type: Schema.Types.ObjectId },
    },
  },
  { timestamps: true },
);

TransactionSchema.index({ userId: 1, date: -1 });
TransactionSchema.index({ userId: 1, type: 1, date: -1 });
TransactionSchema.index({ userId: 1, categoryId: 1, date: -1 });
TransactionSchema.index({ userId: 1, paymentMethodId: 1, date: -1 });
TransactionSchema.index({ userId: 1, "link.kind": 1, "link.refId": 1 });

export default models.Transaction || model("Transaction", TransactionSchema);
