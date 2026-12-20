import { Schema, model, models } from "mongoose";

const MonthlyBudgetSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    month: { type: String, required: true, match: /^\d{4}-(0[1-9]|1[0-2])$/ },
    plannedIncome: { type: Number, default: 0 },

    allocations: [{ key: String, amount: Number, _id: false }],
    categoryBudgets: [
      {
        categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
        amount: Number,
        _id: false,
      },
    ],
  },
  { timestamps: true },
);

MonthlyBudgetSchema.index({ userId: 1, month: 1 }, { unique: true });

export default models.MonthlyBudget ||
  model("MonthlyBudget", MonthlyBudgetSchema);
