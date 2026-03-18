import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Please provide an event title'] },
  description: { type: String, required: [true, 'Please provide a description'] },
  date: { type: Date, required: [true, 'Please provide a date for the event'] },
  venue: { type: String, required: [true, 'Please provide a venue'] },
  club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model('Event', EventSchema);