import { Schema, model, models } from "mongoose";
import { paise } from "../lib/schema-helpers";

const SavingsGoalSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    targetAmount: paise(),
    targetDate: { type: Date },
    description: { type: String, trim: true, maxlength: 500 },
    status: {
      type: String,
      enum: ["ACTIVE", "COMPLETED", "CANCELLED"],
      default: "ACTIVE",
    },
  },
  { timestamps: true },
);

SavingsGoalSchema.index({ userId: 1, status: 1 });

export default models.SavingsGoal || model("SavingsGoal", SavingsGoalSchema);
