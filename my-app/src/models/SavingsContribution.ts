import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const SavingsContributionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    goalId: { type: Schema.Types.ObjectId, ref: "SavingsGoal", required: true },
    amount: paise(),
    date: { type: Date, required: true },
    notes: { type: String, trim: true, maxlength: 300 },
  },
  { timestamps: true }
);

SavingsContributionSchema.index({ goalId: 1, date: -1 });

export default models.SavingsContribution || model("SavingsContribution", SavingsContributionSchema);