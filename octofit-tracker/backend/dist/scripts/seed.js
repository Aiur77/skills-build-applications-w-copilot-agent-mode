import mongoose from 'mongoose';
import Activity from '../models/activity.js';
import LeaderboardEntry from '../models/leaderboard.js';
import Team from '../models/team.js';
import User from '../models/user.js';
import Workout from '../models/workout.js';
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            Activity.deleteMany({}),
            LeaderboardEntry.deleteMany({}),
            Workout.deleteMany({}),
            User.deleteMany({}),
            Team.deleteMany({})
        ]);
        const [pulsePioneers, summitSprinters] = await Team.insertMany([
            {
                name: 'Pulse Pioneers',
                city: 'Seattle',
                motto: 'Consistency beats intensity'
            },
            {
                name: 'Summit Sprinters',
                city: 'Denver',
                motto: 'Climb stronger every day'
            }
        ]);
        const users = await User.insertMany([
            {
                username: 'lina.run',
                email: 'lina.run@example.com',
                fullName: 'Lina Hart',
                age: 29,
                fitnessLevel: 'advanced',
                team: pulsePioneers._id,
                weeklyGoalMinutes: 300,
                totalPoints: 1280
            },
            {
                username: 'marco.lifts',
                email: 'marco.lifts@example.com',
                fullName: 'Marco Diaz',
                age: 34,
                fitnessLevel: 'intermediate',
                team: pulsePioneers._id,
                weeklyGoalMinutes: 240,
                totalPoints: 990
            },
            {
                username: 'ava.trails',
                email: 'ava.trails@example.com',
                fullName: 'Ava Chen',
                age: 26,
                fitnessLevel: 'advanced',
                team: summitSprinters._id,
                weeklyGoalMinutes: 280,
                totalPoints: 1210
            },
            {
                username: 'noah.flow',
                email: 'noah.flow@example.com',
                fullName: 'Noah Patel',
                age: 31,
                fitnessLevel: 'beginner',
                team: summitSprinters._id,
                weeklyGoalMinutes: 180,
                totalPoints: 760
            }
        ]);
        const [lina, marco, ava, noah] = users;
        await Promise.all([
            Team.updateOne({ _id: pulsePioneers._id }, {
                captain: lina._id,
                members: [lina._id, marco._id]
            }),
            Team.updateOne({ _id: summitSprinters._id }, {
                captain: ava._id,
                members: [ava._id, noah._id]
            })
        ]);
        const now = Date.now();
        await Activity.insertMany([
            {
                user: lina._id,
                team: pulsePioneers._id,
                type: 'run',
                durationMinutes: 52,
                caloriesBurned: 540,
                distanceKm: 9.8,
                performedAt: new Date(now - 1000 * 60 * 60 * 8)
            },
            {
                user: marco._id,
                team: pulsePioneers._id,
                type: 'strength',
                durationMinutes: 45,
                caloriesBurned: 410,
                distanceKm: 0,
                performedAt: new Date(now - 1000 * 60 * 60 * 26)
            },
            {
                user: ava._id,
                team: summitSprinters._id,
                type: 'ride',
                durationMinutes: 68,
                caloriesBurned: 620,
                distanceKm: 24.6,
                performedAt: new Date(now - 1000 * 60 * 60 * 5)
            },
            {
                user: noah._id,
                team: summitSprinters._id,
                type: 'yoga',
                durationMinutes: 35,
                caloriesBurned: 190,
                distanceKm: 0,
                performedAt: new Date(now - 1000 * 60 * 60 * 18)
            },
            {
                user: lina._id,
                team: pulsePioneers._id,
                type: 'hiit',
                durationMinutes: 30,
                caloriesBurned: 360,
                distanceKm: 0,
                performedAt: new Date(now - 1000 * 60 * 60 * 44)
            },
            {
                user: ava._id,
                team: summitSprinters._id,
                type: 'swim',
                durationMinutes: 40,
                caloriesBurned: 430,
                distanceKm: 1.5,
                performedAt: new Date(now - 1000 * 60 * 60 * 36)
            }
        ]);
        await LeaderboardEntry.insertMany([
            {
                user: lina._id,
                team: pulsePioneers._id,
                points: 1280,
                streakDays: 14,
                rank: 1,
                lastUpdated: new Date(now)
            },
            {
                user: ava._id,
                team: summitSprinters._id,
                points: 1210,
                streakDays: 11,
                rank: 2,
                lastUpdated: new Date(now)
            },
            {
                user: marco._id,
                team: pulsePioneers._id,
                points: 990,
                streakDays: 7,
                rank: 3,
                lastUpdated: new Date(now)
            },
            {
                user: noah._id,
                team: summitSprinters._id,
                points: 760,
                streakDays: 4,
                rank: 4,
                lastUpdated: new Date(now)
            }
        ]);
        await Workout.insertMany([
            {
                title: 'Tempo Interval Run',
                focus: 'Aerobic endurance',
                difficulty: 'advanced',
                durationMinutes: 55,
                equipment: ['running shoes', 'gps watch'],
                instructions: [
                    'Warm up for 10 minutes at easy pace',
                    'Complete 4 x 6 minute tempo intervals with 2 minute recovery jogs',
                    'Cool down for 7 minutes'
                ],
                recommendedFor: [lina._id, ava._id],
                createdByTeam: pulsePioneers._id
            },
            {
                title: 'Foundational Strength Circuit',
                focus: 'Full-body strength',
                difficulty: 'beginner',
                durationMinutes: 35,
                equipment: ['dumbbells', 'exercise mat'],
                instructions: [
                    'Perform 3 rounds of goblet squats, push-ups, and bent-over rows',
                    'Rest 60 seconds between rounds',
                    'Finish with a 5 minute core circuit'
                ],
                recommendedFor: [noah._id, marco._id],
                createdByTeam: summitSprinters._id
            },
            {
                title: 'Mobility and Recovery Flow',
                focus: 'Mobility and recovery',
                difficulty: 'intermediate',
                durationMinutes: 30,
                equipment: ['yoga mat', 'foam roller'],
                instructions: [
                    'Start with controlled spinal mobility drills',
                    'Hold hip-opening poses for 45 seconds each side',
                    'End with diaphragmatic breathing and light foam rolling'
                ],
                recommendedFor: [lina._id, marco._id, ava._id, noah._id],
                createdByTeam: summitSprinters._id
            }
        ]);
        console.log('Database seeding complete: users, teams, activities, leaderboard, workouts');
        await mongoose.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
//# sourceMappingURL=seed.js.map