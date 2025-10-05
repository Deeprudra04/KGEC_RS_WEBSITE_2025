import { Router } from 'express'
import Project from '../models/Project'
import { requireAuth, requireRole } from '../middleware/auth'

const router = Router()

router.get('/', async (req, res) => {
	const { q, status, year, page = '1', limit = '12' } = req.query as Record<string, string>
	const find: any = {}
	if (q) {
		find.$or = [
			{ title: { $regex: q, $options: 'i' } },
			{ description: { $regex: q, $options: 'i' } },
		]
	}
	if (status) find.status = status
	if (year) find.year = Number(year)
	const pageNum = Math.max(1, parseInt(page))
	const limitNum = Math.max(1, Math.min(50, parseInt(limit)))
	const [items, total] = await Promise.all([
		Project.find(find)
			.sort({ createdAt: -1 })
			.skip((pageNum - 1) * limitNum)
			.limit(limitNum),
		Project.countDocuments(find),
	])
	res.json({ items, total, page: pageNum, pages: Math.ceil(total / limitNum) })
})

router.post('/', requireAuth, requireRole(['admin', 'faculty']), async (req, res) => {
	const created = await Project.create(req.body)
	res.status(201).json(created)
})

router.put('/:id', requireAuth, requireRole(['admin', 'faculty']), async (req, res) => {
	const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true })
	res.json(updated)
})

router.delete('/:id', requireAuth, requireRole(['admin']), async (req, res) => {
	await Project.findByIdAndDelete(req.params.id)
	res.status(204).end()
})

export default router


