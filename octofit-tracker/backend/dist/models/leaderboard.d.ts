import { Schema, type InferSchemaType } from 'mongoose';
declare const leaderboardEntrySchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    collection: string;
}, {
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
    collection: string;
}>> & import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type LeaderboardEntryDocument = InferSchemaType<typeof leaderboardEntrySchema>;
declare const LeaderboardEntry: import("mongoose").Model<{
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
    collection: string;
}> & {
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    collection: string;
}, {
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
    collection: string;
}>> & import("mongoose").FlatRecord<{
    user: import("mongoose").Types.ObjectId;
    team: import("mongoose").Types.ObjectId;
    points: number;
    streakDays: number;
    rank: number;
    lastUpdated: NativeDate;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default LeaderboardEntry;
//# sourceMappingURL=leaderboard.d.ts.map