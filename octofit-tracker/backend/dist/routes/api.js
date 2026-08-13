import { Router } from 'express';
import { apiBaseUrl } from '../config/runtime.js';
import activitiesRouter from './activities.js';
import leaderboardRouter from './leaderboard.js';
import teamsRouter from './teams.js';
import usersRouter from './users.js';
import workoutsRouter from './workouts.js';
const apiRouter = Router();
apiRouter.get('/', (_req, res) => {
    res.status(200).json({
        message: 'Octofit API is running',
        baseUrl: apiBaseUrl,
        endpoints: {
            users: '/api/users/',
            teams: '/api/teams/',
            activities: '/api/activities/',
            leaderboard: '/api/leaderboard/',
            workouts: '/api/workouts/'
        }
    });
});
apiRouter.use('/users', usersRouter);
apiRouter.use('/teams', teamsRouter);
apiRouter.use('/activities', activitiesRouter);
apiRouter.use('/leaderboard', leaderboardRouter);
apiRouter.use('/workouts', workoutsRouter);
export default apiRouter;
//# sourceMappingURL=api.js.map