import { Role } from "./role.model";

export interface User {
id?: number;
username: string;
password: string;
fullName?: string;
email?: string;
phone?: string;
status?: string;
roles: Role[];
createdAt?: Date;
updatedAt?: Date;
}