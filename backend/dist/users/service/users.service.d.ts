import { Model } from 'mongoose';
import { User } from '../schema/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<User>);
    signup(email: string, password: string): Promise<import("mongoose").Document<unknown, {}, User, {}, import("mongoose").DefaultSchemaOptions> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    login(email: string, password: string): Promise<{
        message: string;
    }>;
}
