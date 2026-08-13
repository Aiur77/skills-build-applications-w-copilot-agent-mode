import { Schema, type InferSchemaType } from 'mongoose';
declare const workoutSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type WorkoutDocument = InferSchemaType<typeof workoutSchema>;
declare const Workout: import("mongoose").Model<{
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    durationMinutes: number;
    title: string;
    focus: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    equipment: string[];
    instructions: string[];
    recommendedFor: import("mongoose").Types.ObjectId[];
    createdByTeam?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default Workout;
//# sourceMappingURL=workout.d.ts.map