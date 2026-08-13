import { Router } from 'express';
import LeaderboardEntry from '../models/leaderboard.js';
const leaderboardRouter = Router();
leaderboardRouter.get('/', async (_req, res) => {
    try {
        const leaderboard = await LeaderboardEntry.find()
            .populate('user', 'username fullName')
            .populate('team', 'name')
            .sort({ rank: 1, points: -1 });
        res.status(200).json({
            resource: 'leaderboard',
            count: leaderboard.length,
            data: leaderboard
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Failed to fetch leaderboard',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
export default leaderboardRouter;
//# sourceMappingURL=leaderboard.js.map