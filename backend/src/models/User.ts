import { Schema, model } from 'mongoose'

export type UserRole = 'student' | 'faculty' | 'admin' | 'alumni'

const userSchema = new Schema({
	name: { type: String, required: true },
	email: { type: String, required: true, unique: true, index: true },
	passwordHash: { type: String, required: true },
	role: { type: String, enum: ['student', 'faculty', 'admin', 'alumni'], default: 'student' },
	position: String,
	year: Number,
	bio: String,
	profileImage: String,
}, { timestamps: true })

export default model('User', userSchema)


