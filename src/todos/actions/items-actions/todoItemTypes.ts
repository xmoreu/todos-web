

export interface CreateItemEntry{
    title:string
    description:string
     todoList_id:number

}

export interface MessageResponse{
    message:string
}

export interface UpdateItemEntry {
    title:string
    description:string
    itemId:number
     todoList_id:number
}