import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const DebtPaymentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    debtId: { type: Schema.Types.ObjectId, ref: "Debt", required: true },
    amount: paise(),
    date: { type: Date, required: true },
    notes: { type: String, trim: true, maxlength: 300 },
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "Transaction",
      required: true,
    },
  },
  { timestamps: true },
);

DebtPaymentSchema.index({ debtId: 1, date: -1 });
DebtPaymentSchema.index({ userId: 1, date: -1 });

export default models.DebtPayment || model("DebtPayment", DebtPaymentSchema);
