import { Router } from 'express';
import Activity from '../models/activity.js';
const activitiesRouter = Router();
activitiesRouter.get('/', async (_req, res) => {
    try {
        const activities = await Activity.find()
            .populate('user', 'username fullName')
            .populate('team', 'name city')
            .sort({ performedAt: -1 });
        res.status(200).json({
            resource: 'activities',
            count: activities.length,
            data: activities
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Failed to fetch activities',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
export default activitiesRouter;
//# sourceMappingURL=activities.js.map