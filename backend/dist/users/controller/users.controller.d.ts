import { UsersService } from './../service/users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    signup(body: any): Promise<import("mongoose").Document<unknown, {}, import("../schema/user.schema").User, {}, import("mongoose").DefaultSchemaOptions> & import("../schema/user.schema").User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    login(body: any): Promise<{
        message: string;
    }>;
}
