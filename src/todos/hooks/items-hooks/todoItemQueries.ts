import { todoItemActions } from "@/todos/actions/items-actions/todoItemActions";
import { useQuery } from "@tanstack/react-query";


interface GetItemsProps{
  listId:number
}


export const useGetItems = ({listId}:GetItemsProps) => {
  return useQuery({
    queryKey: ["todoItems",listId],
    queryFn: ()=>todoItemActions.getItemsAction(listId),
    refetchInterval: 2000,
  });
}