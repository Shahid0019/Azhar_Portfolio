import mongoose, { Schema, type Model } from 'mongoose';

// Dev hot reload re-runs this file; reuse the compiled model if there is one.
const model = (name: string, schema: Schema): Model<any> =>
  mongoose.models[name] || mongoose.model(name, schema);

export const Admin = model(
  'Admin',
  new Schema(
    {
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      password: { type: String, required: true }, // bcrypt hash
      name: { type: String, default: 'Administrator' },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Category = model(
  'Category',
  new Schema(
    {
      name: { type: String, required: true, unique: true, trim: true },
      thumbnailUrl: { type: String, required: true },
      slug: { type: String, required: true, unique: true, lowercase: true },
      videoId: { type: Schema.Types.ObjectId, ref: 'Project' },
      description: { type: String, default: '' },
    },
    { timestamps: true }
  )
);

export const Project = model(
  'Project',
  new Schema(
    {
      title: { type: String, required: true, trim: true },
      description: { type: String, required: true },
      categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
      categoryName: { type: String, required: true },
      featured: { type: Boolean, default: false },
      role: { type: String, default: 'Cinematographer' },
      type: { type: String, enum: ['portrate', 'landscape'] },
      cameraUsed: { type: String, default: '' },
      embedCode: { type: String, required: true },
      thumbnailUrl: {
        type: String,
        default:
          'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=500&fit=crop',
      },
      order: { type: Number, default: 0 },
    },
    { timestamps: true }
  )
);

export const Photo = model(
  'Photo',
  new Schema(
    {
      name: { type: String, required: true },
      imageUrl: { type: String, required: true },
    },
    { timestamps: true }
  )
);

export const ContactSubmission = model(
  'ContactSubmission',
  new Schema(
    {
      name: { type: String, required: true, trim: true },
      email: { type: String, required: true, lowercase: true },
      number: { type: String, required: true },
      projectType: { type: String, required: true },
      message: { type: String, required: true },
      status: { type: String, enum: ['pending', 'reviewed', 'responded'], default: 'pending' },
      adminNotes: { type: String, default: '' },
    },
    { timestamps: true }
  )
);
