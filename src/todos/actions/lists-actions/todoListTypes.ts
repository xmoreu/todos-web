

export interface CreateListEntry{
    title:string
    description:string
}

export interface DeleteResponse{
    message:string
}

export interface UpdateListEntry{
    title:string
    description:string
    listId:number
}