import { useCreateItem, useDeleteItem, useUpdateItem, useUpdateItemDone } from "./items-hooks/todoItemMutations"
import { useGetItems } from "./items-hooks/todoItemQueries"

const useTodoItems = (listId:number) => {
  const { data: items, isLoading, isError, error } = useGetItems({listId})
  const getItemsInfo = {
    items,
    isLoading,
    isError,
    error
  }

  const {mutate:itemDone}=useUpdateItemDone()
  const { mutate: createItem } = useCreateItem()
  
    const { mutate: updateItem } = useUpdateItem()
  
    const { mutate: deleteItem } = useDeleteItem()
  
  return {



    getItemsInfo,
   
    itemDone,
    createItem,
    updateItem,
    deleteItem

  }
}

export default useTodoItems