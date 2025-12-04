import { create } from 'zustand';


interface AuthState {
headerTitle: string;
setHeaderTitle: (title: string) => void;
}


export const useUIAuthState = create<AuthState>((set) => ({
headerTitle: 'Mi App',
setHeaderTitle: (title: string) => set({ headerTitle: title }),
}));