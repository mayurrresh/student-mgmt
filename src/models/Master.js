import mongoose from "mongoose";

const MasterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "master",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "masters" } // 👈 Explicitly names the collection
);

// Avoid recompiling model if it already exists (important in Next.js)
const Master = mongoose.models.Master || mongoose.model("Master", MasterSchema);

export default Master;
