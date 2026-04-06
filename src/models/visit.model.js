 import mongoose from "mongoose";

const visitSchema = new mongoose.Schema({
  count: { type: Number, default: 0 },
  month: { type: Number, required: true },
  year: { type: Number, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

// Índice para asegurar unicidad por mes/año y optimizar búsquedas
visitSchema.index({ owner: 1, month: 1, year: 1 }, { unique: true });

export const Visit = mongoose.model("Visit", visitSchema);
