import { Schema, type InferSchemaType } from 'mongoose';
declare const teamSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type TeamDocument = InferSchemaType<typeof teamSchema>;
declare const Team: import("mongoose").Model<{
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, {}, {
    timestamps: true;
}> & {
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
}>> & import("mongoose").FlatRecord<{
    name: string;
    city: string;
    motto: string;
    members: import("mongoose").Types.ObjectId[];
    captain?: import("mongoose").Types.ObjectId | null | undefined;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>>;
export default Team;
//# sourceMappingURL=team.d.ts.map