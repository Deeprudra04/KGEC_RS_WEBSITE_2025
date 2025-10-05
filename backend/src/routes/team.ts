import { Router } from 'express'
import User from '../models/User'
import { requireAuth, requireRole } from '../middleware/auth'

const router = Router()

router.get('/', async (_req, res) => {
	const people = await User.find({}, '-passwordHash').sort({ createdAt: -1 })
	res.json(people)
})

router.post('/', requireAuth, requireRole(['admin', 'faculty']), async (req, res) => {
	const created = await User.create(req.body)
	res.status(201).json({ _id: created._id })
})

router.put('/:id', requireAuth, requireRole(['admin', 'faculty']), async (req, res) => {
	const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
	res.json(updated)
})

router.delete('/:id', requireAuth, requireRole(['admin']), async (req, res) => {
	await User.findByIdAndDelete(req.params.id)
	res.status(204).end()
})

export default router


