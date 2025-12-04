import { shareListActions } from "@/todos/actions/shared-list-actions/shareListActions";
import { useMutation, useQueryClient } from "@tanstack/react-query";



export const useShareList = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: shareListActions.shareListAction,
        onSuccess: () => {
            // variables contiene lo que pasamos a mutate()
            // variables.listId nos sirve para invalidar la query correcta
            queryClient.invalidateQueries({ queryKey: ["sharedListUsers"] });
        },
    });
};

export const useRemoveSharedListUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: shareListActions.removeSharedListUserAction,
        onSuccess: () => {
            // variables contiene lo que pasamos a mutate()
            // variables.listId nos sirve para invalidar la query correcta
            queryClient.invalidateQueries({ queryKey: ["sharedListUsers"] });
        },
    });
};