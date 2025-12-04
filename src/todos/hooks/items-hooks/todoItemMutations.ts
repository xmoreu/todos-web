import { todoItemActions } from "@/todos/actions/items-actions/todoItemActions";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export const useCreateItem = () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoItemActions.createItemAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoItems"] });
        },
    })

}

export const useDeleteItem = () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoItemActions.deleteItemAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoItems"] });
        },
    })

}

export const useUpdateItem= () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoItemActions.updateItemAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoItems"] });
        },
    })

}

export const useUpdateItemDone= () => {

    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: todoItemActions.updateItemDoneAction,
        onSuccess: () => {
            // Refresca automáticamente la lista después de crear
            queryClient.invalidateQueries({ queryKey: ["todoItems"] });
        },
    })

}

