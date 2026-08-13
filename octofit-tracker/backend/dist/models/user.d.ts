import { Schema, type InferSchemaType } from 'mongoose';
declare const userSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type UserDocument = InferSchemaType<typeof userSchema>;
declare const User: import("mongoose").Model<{
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    username: string;
    email: string;
    fullName: string;
    age: number;
    fitnessLevel: "beginner" | "intermediate" | "advanced";
    weeklyGoalMinutes: number;
    totalPoints: number;
    team?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default User;
//# sourceMappingURL=user.d.ts.map