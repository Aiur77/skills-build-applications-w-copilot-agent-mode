import { Schema, model } from 'mongoose';
const leaderboardEntrySchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    points: { type: Number, required: true, min: 0 },
    streakDays: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1, unique: true },
    lastUpdated: { type: Date, required: true }
}, {
    timestamps: true,
    collection: 'leaderboard'
});
const LeaderboardEntry = model('LeaderboardEntry', leaderboardEntrySchema);
export default LeaderboardEntry;
//# sourceMappingURL=leaderboard.js.map