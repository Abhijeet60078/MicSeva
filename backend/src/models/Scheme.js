import mongoose from 'mongoose';

const schemeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    hi: String,
    cat: { type: String, required: true, index: true },
    benefit: String,
    who: String,
    docs: [String],
    url: String,
    min: { type: Number, default: 0 },
    max: Number,
    job: String,
  },
  { versionKey: false }
);

export const Scheme = mongoose.model('Scheme', schemeSchema);
