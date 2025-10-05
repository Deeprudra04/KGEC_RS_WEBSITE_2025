import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
	user?: { id: string; role: string }
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
	const header = req.headers.authorization
	if (!header) return res.status(401).json({ message: 'Missing token' })
	const token = header.replace('Bearer ', '')
	try {
		const secret = process.env.JWT_SECRET || 'dev'
		const payload = jwt.verify(token, secret) as any
		req.user = { id: payload.id, role: payload.role }
		next()
	} catch (err) {
		return res.status(401).json({ message: 'Invalid token' })
	}
}

export function requireRole(roles: string[]) {
	return (req: AuthRequest, res: Response, next: NextFunction) => {
		if (!req.user) return res.status(401).json({ message: 'Unauthorized' })
		if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' })
		next()
	}
}


