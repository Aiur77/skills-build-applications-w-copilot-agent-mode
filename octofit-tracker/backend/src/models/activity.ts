import { Schema, model, type InferSchemaType } from 'mongoose';

const activitySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', required: true },
    type: {
      type: String,
      required: true,
      enum: ['run', 'ride', 'strength', 'yoga', 'swim', 'hiit']
    },
    durationMinutes: { type: Number, required: true, min: 5 },
    caloriesBurned: { type: Number, required: true, min: 20 },
    distanceKm: { type: Number, required: true, min: 0 },
    performedAt: { type: Date, required: true }
  },
  {
    timestamps: true
  }
);

export type ActivityDocument = InferSchemaType<typeof activitySchema>;

const Activity = model('Activity', activitySchema);

export default Activity;
