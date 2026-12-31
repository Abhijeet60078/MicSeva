import mongoose from 'mongoose';

const draftSchema = new mongoose.Schema(
  {
    owner: { type: String, required: true }, // SHA-256 of the device id
    schemeId: { type: String, required: true },
    name: { type: String, maxlength: 100, default: '' },
    mobile: { type: String, maxlength: 15, default: '' },
    village: { type: String, maxlength: 100, default: '' },
    district: { type: String, maxlength: 100, default: '' },
    documents: { type: [String], default: [] }, // file names only, no file contents
    downloaded: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false }
);

draftSchema.index({ owner: 1, schemeId: 1 }, { unique: true });

export const Draft = mongoose.model('Draft', draftSchema);
