import { Router } from 'express';
import Team from '../models/team.js';
const teamsRouter = Router();
teamsRouter.get('/', async (_req, res) => {
    try {
        const teams = await Team.find()
            .populate('captain', 'username fullName')
            .populate('members', 'username fullName totalPoints')
            .sort({ name: 1 });
        res.status(200).json({
            resource: 'teams',
            count: teams.length,
            data: teams
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Failed to fetch teams',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
export default teamsRouter;
//# sourceMappingURL=teams.js.map