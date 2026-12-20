import { Schema, model, models } from "mongoose";

const SettingsSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    currency: { type: String, default: "INR" },
    dateFormat: { type: String, default: "DD/MM/YYYY" },
    theme: {
      type: String,
      enum: ["light", "dark", "system"],
      default: "system",
    },

    classifications: {
      type: [{ key: String, label: String, color: String, _id: false }],
      default: [],
    },
  },
  { timestamps: true },
);

export default models.Settings || model("Settings", SettingsSchema);
