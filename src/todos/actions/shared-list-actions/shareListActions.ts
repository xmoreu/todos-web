import { ApiClient } from "@/api/ApiClient"
import type { TodoListEntity } from "@/todos/models/TodoList"
import type { AddSharedListDataToSend, RemoveSharedListDataToSend, SharedUserResponse } from "./shareListTypes"



export const shareListActions = {
    shareListAction: async ({ listId, userToShareId }: AddSharedListDataToSend) => {
        const { data } = await ApiClient.post(`todos/share-list/${listId}`, {
            userToShareId
        })
        return data


    },

    removeSharedListUserAction: async ({ listId, userToRemoveId }: RemoveSharedListDataToSend) => {
        const { data } = await ApiClient.post(`todos/unshare-list/${listId}`, {
            userToRemoveId
        })
        return data
    },
     getSharedListUsers :async (listId: number) => {
      const { data } = await ApiClient.get<SharedUserResponse[]>(`todos/get-shared-list-users/${listId}`);
     return data.map(slur=>slur.user)
      //return data;
     
    },

    getListsSharedWithme:async()=>{
    
        const {data}=await ApiClient.get<TodoListEntity[]>(`todos/get-lists-shared-withme`)
        return data
    }


}