import { todoListsActions } from "@/todos/actions/lists-actions/todoListsActions";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export  const useCreateTodoList = () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoListsActions.createListAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoLists"] });
        },
    })

}

export const useDeleteTodoList = () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoListsActions.deleteListAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoLists"] });
        },
    })

}

export const useUpdateTodoList = () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoListsActions.updateListAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoLists"] });
        },
    })

}

