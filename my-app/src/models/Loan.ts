import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const LoanSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    lender: { type: String, trim: true },
    principal: paise(),
    annualInterestRate: { type: Number, default: 0, min: 0 },
    tenureMonths: { type: Number, required: true, min: 1 },
    emiAmount: paise(),
    startDate: { type: Date, required: true },
    dueDay: { type: Number, required: true, min: 1, max: 31 },
    status: { type: String, enum: ["ACTIVE", "CLOSED"], default: "ACTIVE" },
    notes: { type: String, trim: true, maxlength: 500 },
  },
  { timestamps: true },
);

LoanSchema.index({ userId: 1, status: 1 });

export default models.Loan || model("Loan", LoanSchema);
