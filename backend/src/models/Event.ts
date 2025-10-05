import { Schema, model } from 'mongoose'

const eventSchema = new Schema({
	title: { type: String, required: true },
	type: { type: String, enum: ['hackathon', 'workshop', 'competition', 'other'], required: true },
	date: { type: Date, required: true },
	status: { type: String, enum: ['upcoming', 'completed', 'cancelled'], default: 'upcoming' },
	description: { type: String, required: true },
	registrationLink: String,
	mediaUrls: [String],
}, { timestamps: true })

export default model('Event', eventSchema)


