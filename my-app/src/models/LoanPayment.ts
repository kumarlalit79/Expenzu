import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const LoanPaymentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    loanId: { type: Schema.Types.ObjectId, ref: "Loan", required: true },
    installmentNo: { type: Number, required: true, min: 1 },
    dueDate: { type: Date, required: true },
    paidDate: { type: Date, required: true },
    amount: paise(),
    principalPart: paise(0),
    interestPart: paise(0),
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "Transaction",
      required: true,
    },
  },
  { timestamps: true },
);

LoanPaymentSchema.index({ loanId: 1, installmentNo: 1 }, { unique: true });
LoanPaymentSchema.index({ userId: 1, paidDate: -1 });

export default models.LoanPayment || model("LoanPayment", LoanPaymentSchema);
