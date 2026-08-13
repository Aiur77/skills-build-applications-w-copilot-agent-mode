import { Router } from 'express';
import Workout from '../models/workout.js';
const workoutsRouter = Router();
workoutsRouter.get('/', async (_req, res) => {
    try {
        const workouts = await Workout.find()
            .populate('recommendedFor', 'username fullName fitnessLevel')
            .populate('createdByTeam', 'name')
            .sort({ difficulty: 1, durationMinutes: 1 });
        res.status(200).json({
            resource: 'workouts',
            count: workouts.length,
            data: workouts
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Failed to fetch workouts',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
export default workoutsRouter;
//# sourceMappingURL=workouts.js.map