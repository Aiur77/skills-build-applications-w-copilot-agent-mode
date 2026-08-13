import { Router } from 'express';
import User from '../models/user.js';
const usersRouter = Router();
usersRouter.get('/', async (_req, res) => {
    try {
        const users = await User.find().populate('team', 'name city').sort({ totalPoints: -1, username: 1 });
        res.status(200).json({
            resource: 'users',
            count: users.length,
            data: users
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Failed to fetch users',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
export default usersRouter;
//# sourceMappingURL=users.js.map