 import mongoose from "mongoose";

const visitSchema = new mongoose.Schema({
  count: { type: Number, default: 0 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

export const Visit = mongoose.model("Visit", visitSchema);
