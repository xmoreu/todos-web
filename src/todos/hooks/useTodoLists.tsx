


import { useCreateTodoList, useDeleteTodoList, useUpdateTodoList } from './list-hooks/todoListMutations'
import { useGetLists } from './list-hooks/todoListQueries'

const useTodoLists = () => {




  const { data: lists, isLoading, isError, error } = useGetLists()
  const getListsInfo = {
    lists,
    isLoading,
    isError,
    error
  }
  const { mutate: createList } = useCreateTodoList()

  const { mutate: updateList } = useUpdateTodoList()

  const { mutate: deleteList } = useDeleteTodoList()


  const addList = (data: { title: string, description: string }) => {
    createList(data)
  }


  
  return {



    getListsInfo,


    addList,
    updateList,
    deleteList

  }
}

export default useTodoLists
