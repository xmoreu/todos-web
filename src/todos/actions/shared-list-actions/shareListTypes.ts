import type { User } from "@/auth/models/User"


export interface SharedUserResponse{
    user:User
    sharedAt:string
}

export interface RemoveSharedListDataToSend{
    listId:number 
    userToRemoveId:number
}

export interface AddSharedListDataToSend{
    listId:number 
    userToShareId:number
}
