import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'
import authRoutes from './routes/auth'
import projectRoutes from './routes/projects'
import eventRoutes from './routes/events'
import teamRoutes from './routes/team'

const app = express()

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || '*', credentials: true }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
	res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/projects', projectRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/team', teamRoutes)

const PORT = Number(process.env.PORT || 4000)
const MONGODB_URI = process.env.MONGODB_URI || ''

async function start() {
	if (!MONGODB_URI) {
		console.warn('MONGODB_URI not set; running without DB connection')
	} else {
		await mongoose.connect(MONGODB_URI)
		console.log('Connected to MongoDB')
	}

	app.listen(PORT, () => console.log(`API listening on port ${PORT}`))
}

start().catch((err) => {
	console.error('Failed to start server', err)
	process.exit(1)
})


