import { ApiClient } from "@/api/ApiClient"
import type { CreateListEntry, DeleteResponse, UpdateListEntry } from "./todoListTypes"
import type { TodoListEntity } from "@/todos/models/TodoList"



export const todoListsActions = {

    createListAction: async ({ title, description }: CreateListEntry) => {
        const { data: todoList } = await ApiClient.post("/todos/create-list", {
            title, description
        })
        return todoList
    },

    deleteListAction: async (listId: number) => {


        const { data } = await ApiClient.delete<DeleteResponse>(`/todos/delete-list/${listId}`)
        return data

    },

    getListsAction: async () => {
        const { data } = await ApiClient.get<TodoListEntity[]>("todos")
        return data


    },

    updateListAction: async ({ title, description, listId }: UpdateListEntry) => {

        const { data: todoList } = await ApiClient.put(`/todos/update-list/${listId}`, {
            title, description
        })
        return todoList
    }


}



