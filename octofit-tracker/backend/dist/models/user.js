import { Schema, model } from 'mongoose';
const userSchema = new Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    fullName: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 13, max: 100 },
    fitnessLevel: {
        type: String,
        required: true,
        enum: ['beginner', 'intermediate', 'advanced']
    },
    team: { type: Schema.Types.ObjectId, ref: 'Team', default: null },
    weeklyGoalMinutes: { type: Number, required: true, min: 30 },
    totalPoints: { type: Number, required: true, min: 0, default: 0 }
}, {
    timestamps: true
});
const User = model('User', userSchema);
export default User;
//# sourceMappingURL=user.js.map