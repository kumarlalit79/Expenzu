import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const DebtSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    direction: {
      type: String,
      enum: ["OWED_BY_ME", "OWED_TO_ME"],
      required: true,
    },
    party: { type: String, required: true, trim: true },
    originalAmount: paise(),
    date: { type: Date, required: true },
    expectedDate: { type: Date },
    notes: { type: String, trim: true, maxlength: 500 },
    status: { type: String, enum: ["OPEN", "SETTLED"], default: "OPEN" },
  },
  { timestamps: true },
);

DebtSchema.index({ userId: 1, direction: 1, status: 1 });

export default models.Debt || model("Debt", DebtSchema);
