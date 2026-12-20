import { Schema, model, models, Types } from "mongoose";

const CategorySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    parentId: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    kind: { type: String, enum: ["EXPENSE", "INCOME"], default: "EXPENSE" },
    icon: { type: String, default: "tag" },
    color: { type: String, default: "#64748b" },
    sortOrder: { type: Number, default: 0 },
    isArchived: { type: Boolean, default: false },
  },
  { timestamps: true },
);

CategorySchema.index({ userId: 1, parentId: 1, name: 1 }, { unique: true });
CategorySchema.index({ userId: 1, isArchived: 1, sortOrder: 1 });

export default models.Category || model("Category", CategorySchema);
export type CategoryId = Types.ObjectId;
