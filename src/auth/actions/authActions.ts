import { ApiClient } from "@/api/ApiClient"
import type { LoginResponse } from "../models/LoginResponse"
import type { LoginEntry, RegisterEntry } from "./authActionTypes"
import type { User } from "../models/User"



export const authActions = {
    loginAction: async (loginEntry: LoginEntry) => {
        const { data } = await ApiClient.post<LoginResponse>(`/auth/login`, loginEntry)
        return data
    },

    registerAction: async (entryData: RegisterEntry) => {
        const { data } = await ApiClient.post<User>('/auth/register', entryData)
        return data
    },


    checkStatusAction: async () => {
        const { data } = await ApiClient.get<{ user: User, token: string }>(`/auth/check-status`)
        return data
    },

}

