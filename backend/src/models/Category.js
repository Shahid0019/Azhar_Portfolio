const mongoose = require('mongoose');
const Project = require('./Project');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
     thumbnailUrl: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=500&fit=crop",
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    videoId:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
    },
    description: {
      type: String,
      default: '',
    },
    
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
