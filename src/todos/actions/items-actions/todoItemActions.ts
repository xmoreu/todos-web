import { ApiClient } from "@/api/ApiClient"
import type { TodoItemEntity } from "@/todos/models/TodoItem"
import type { CreateItemEntry, MessageResponse, UpdateItemEntry } from "./todoItemTypes"



export const todoItemActions = {
    createItemAction: async ({ title, description, todoList_id }: CreateItemEntry) => {
        const { data: todoItem } = await ApiClient.post<TodoItemEntity>(`/todos/create-item/${todoList_id}`, {
            title, description
        })
        return todoItem
    },
    deleteItemAction: async (itemId: number) => {


        const { data } = await ApiClient.delete<MessageResponse>(`/todos/delete-item/${itemId}`)
        return data

    }
    ,
    updateItemDoneAction: async (itemId: number) => {

        const { data } = await ApiClient.put<MessageResponse>(`todos/update-item-done/${itemId}`)
        return data

    },
    updateItemAction: async ({ title, description, itemId, todoList_id }: UpdateItemEntry) => {

        const { data: todoItem } = await ApiClient.put<TodoItemEntity>(`/todos/update-item/${itemId}`, {
            title, description, todoList_id
        })
        return todoItem
    }
    ,
    getItemsAction: async (listId: number) => {
        const { data } = await ApiClient.get<TodoItemEntity[]>(`todos/get-items/${listId}`)
        return data


    }
}
