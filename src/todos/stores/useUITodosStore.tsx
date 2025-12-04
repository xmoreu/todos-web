import { create } from 'zustand';
import type { TodoListEntity } from '../models/TodoList';

type SCREEN = 'LISTS' | 'ITEMS'
interface TodosState {
    headerTitle: string;
    currentScreen: SCREEN
    currentList: TodoListEntity | null
    setHeaderTitle: (title: string) => void;
    setCurrentScreen: (screen: SCREEN) => void
    setCurrentList: (list: TodoListEntity) => void

}


export const useUITodosStore = create<TodosState>((set) => ({
    headerTitle: 'Mi App',
    currentScreen: 'LISTS',
    currentList: null,
    setHeaderTitle: (title: string) => set({ headerTitle: title }),
    setCurrentScreen: (screen: SCREEN) => set({ currentScreen: screen }),
    setCurrentList: (list: TodoListEntity) => set({ currentList: list })

}));