import { Schema, model } from 'mongoose'

const projectSchema = new Schema({
	title: { type: String, required: true },
	status: { type: String, enum: ['ongoing', 'completed'], default: 'ongoing' },
	year: { type: Number, required: true },
	description: { type: String, required: true },
	mediaUrls: [String],
}, { timestamps: true })

export default model('Project', projectSchema)


