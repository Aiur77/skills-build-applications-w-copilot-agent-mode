import { Schema, type InferSchemaType } from 'mongoose';
declare const activitySchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type ActivityDocument = InferSchemaType<typeof activitySchema>;
declare const Activity: import("mongoose").Model<{
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    type: "run" | "ride" | "strength" | "yoga" | "swim" | "hiit";
    team: import("mongoose").Types.ObjectId;
    durationMinutes: number;
    caloriesBurned: number;
    distanceKm: number;
    performedAt: NativeDate;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default Activity;
//# sourceMappingURL=activity.d.ts.map