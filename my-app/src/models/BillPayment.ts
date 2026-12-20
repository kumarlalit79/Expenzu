import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const BillPaymentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    billId: { type: Schema.Types.ObjectId, ref: "Bill", required: true },
    dueDate: { type: Date, required: true },
    paidDate: { type: Date, required: true },
    amount: paise(),
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "Transaction",
      required: true,
    },
  },
  { timestamps: true },
);

BillPaymentSchema.index({ billId: 1, dueDate: 1 }, { unique: true });
BillPaymentSchema.index({ userId: 1, paidDate: -1 });

export default models.BillPayment || model("BillPayment", BillPaymentSchema);
