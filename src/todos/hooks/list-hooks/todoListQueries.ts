import { todoListsActions } from "@/todos/actions/lists-actions/todoListsActions";
import { searchUsersAction } from "@/todos/actions/search-users.action";
import { useQuery } from "@tanstack/react-query";




export const useGetLists = () => {
  return useQuery({
    queryKey: ["todoLists"],
    queryFn: todoListsActions.getListsAction,
  });
}


interface Props {
    searchText: string
}

export const useSearchUsers = ({ searchText }: Props) => {
    return useQuery({
        queryKey: ["users", searchText],
        queryFn: () =>  searchUsersAction(searchText),
        enabled: searchText.length >= 3,
            staleTime: 0,

    });
}