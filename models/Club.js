import mongoose from 'mongoose';

const ClubSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Please provide a club name'], unique: true },
  description: { type: String, required: [true, 'Please provide a description'] },
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export default mongoose.models.Club || mongoose.model('Club', ClubSchema);