import { shareListActions } from "@/todos/actions/shared-list-actions/shareListActions";
import { useQuery } from "@tanstack/react-query";



export const useGetListsSharedWithme = () => {
  return useQuery({
    queryKey: ["todoListsSharedWithMe"],
    queryFn: shareListActions.getListsSharedWithme,
    refetchInterval: 2000,

  });
}

interface Props {
  listId: number
  //  userToShareId:number
}
export const useGetSharedListUsers = ({ listId }: Props) => {
  return useQuery({
    queryKey: ["sharedListUsers", listId],
    queryFn: () => shareListActions.getSharedListUsers(listId),
  });
}


