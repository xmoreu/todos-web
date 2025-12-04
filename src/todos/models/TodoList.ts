import type { User } from "@/auth/models/User";




export interface TodoListEntity{
    id:          number;
    title:       string;
    description: null;
    user:      User;
}
