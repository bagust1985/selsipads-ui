import { Response, NextFunction } from 'express';
import { AuthRequest } from './requireSession';

// ADMIN API V0 - Admin Middleware
// Checks if user has admin role

export async function requireAdmin(
    req: AuthRequest,
    res: Response,
    next: NextFunction
) {
    if (!req.user) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    // TODO: Implement proper role-based access control
    // Add 'role' field to User model in Prisma schema
    // Valid roles: SUPER_ADMIN, OPS_ADMIN
    //
    // Example implementation:
    // const user = await prisma.user.findUnique({
    //   where: { id: req.user.userId },
    //   select: { role: true },
    // });
    //
    // const adminRoles = ['SUPER_ADMIN', 'OPS_ADMIN'];
    // if (!user || !adminRoles.includes(user.role)) {
    //   return res.status(403).json({ error: 'Forbidden' });
    // }

    // PLACEHOLDER: Allow all authenticated users
    // This should be replaced with proper role check
    next();
}
