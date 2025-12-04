import type { User } from "@/auth/models/User"
import { ApiClient } from "../../api/ApiClient"


export const searchUsersAction = async (searchText: string) => {
    console.log(searchText)
    const { data } = await ApiClient.get<User[]>(`todos/search-users?text=${searchText}`)
    return data


}