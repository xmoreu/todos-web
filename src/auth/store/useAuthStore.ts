import { create } from 'zustand'
import type { User } from '../models/User'
import { MyLocalStorage } from '@/adapters/MyLocalStorage'


interface AuthState {

    user: User | null,
    token: string | null,
  
    login: (user: User, token: string) => void,
    logOut: () => void
  isAuthenticated: ()=>boolean


}
export const useAuthStore = create<AuthState>((set, get) => ({

    user: null,
    token: null,
   



    login: (user: User, token: string) => {
        MyLocalStorage.setItem('token-todos', token)

        set({ user, token })
    },

    logOut: () => {
        MyLocalStorage.removeItem('token-todos')
        set({
            user: null,
            token: null
        })
    },
    isAuthenticated:()=>{
        return get().user!=null && get().token!=null
    }


}))