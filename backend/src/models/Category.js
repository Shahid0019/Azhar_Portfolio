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
      required: true,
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
