const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    categoryName: {
      type: String,
      required: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      default: "Cinematographer",
    },
    type: {
      type: String,
      enum: ["portrate", "landscape"],
    },
    cameraUsed: {
      type: String,
      default: "",
    },

    embedCode: {
      type: String,
      required: true,
    },

    thumbnailUrl: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=500&fit=crop",
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Project", projectSchema);
