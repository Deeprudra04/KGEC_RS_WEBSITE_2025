import { Router } from 'express'
import Event from '../models/Event'
import { requireAuth, requireRole } from '../middleware/auth'

const router = Router()

router.get('/', async (req, res) => {
	const { q, type, status, from, to, page = '1', limit = '12' } = req.query as Record<string, string>
	const find: any = {}
	if (q) find.title = { $regex: q, $options: 'i' }
	if (type) find.type = type
	if (status) find.status = status
	if (from || to) {
		find.date = {}
		if (from) find.date.$gte = new Date(from)
		if (to) find.date.$lte = new Date(to)
	}
	const pageNum = Math.max(1, parseInt(page))
	const limitNum = Math.max(1, Math.min(50, parseInt(limit)))
	const [items, total] = await Promise.all([
		Event.find(find)
			.sort({ date: -1 })
			.skip((pageNum - 1) * limitNum)
			.limit(limitNum),
		Event.countDocuments(find),
	])
	res.json({ items, total, page: pageNum, pages: Math.ceil(total / limitNum) })
})

router.post('/', requireAuth, requireRole(['admin', 'faculty']), async (req, res) => {
	const created = await Event.create(req.body)
	res.status(201).json(created)
})

router.put('/:id', requireAuth, requireRole(['admin', 'faculty']), async (req, res) => {
	const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true })
	res.json(updated)
})

router.delete('/:id', requireAuth, requireRole(['admin']), async (req, res) => {
	await Event.findByIdAndDelete(req.params.id)
	res.status(204).end()
})

export default router


