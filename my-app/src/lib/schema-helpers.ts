export const paise = (min = 1) => ({
  type: Number,
  required: true,
  min,
  validate: { validator: Number.isInteger, message: "must be integer paise" },
});
