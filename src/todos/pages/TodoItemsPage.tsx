import { useAuthStore } from '@/auth/store/useAuthStore'
import CenteredLoader from '@/components/custom/CenteredLoader'
import type { AxiosError } from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AddUpdateItemDialog from '../components/AddUpdateItemDialog'
import CardTodoItem from '../components/CardTodoItem'
import ConfirmDialog from '../components/ConfirmDialog'
import FloatingButton from '../components/FloatingButton'
import useTodoItems from '../hooks/useTodoItems'
import type { TodoItemEntity } from '../models/TodoItem'
import { useUITodosStore } from '../stores/useUITodosStore'

const TodoItemsPage = () => {



  const { setHeaderTitle, setCurrentScreen, currentList } = useUITodosStore()
  if (!currentList) return
  const listId = currentList.id
  const { getItemsInfo, itemDone, createItem, deleteItem, updateItem } = useTodoItems(currentList.id)
  const { items, isError, isLoading, error } = getItemsInfo

  const [donedItems, setDonedItems] = useState<TodoItemEntity[]>([])
  const [undonedItems, setUndonedItems] = useState<TodoItemEntity[]>([])




  const [showAddDialog, setShowAddDialog] = useState(false)
  const [itemToUpdate, setItemToUpdate] = useState<TodoItemEntity | undefined>(undefined)

  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

const {  logOut } = useAuthStore()
  const navigate = useNavigate()
  
  useEffect(() => {
    if (!items) return

    const undonedItemsp = items.filter(item => item.done == false) // NO hechos
    const donedItemsp = items.filter(item => item.done == true)  // hechos

    setUndonedItems(undonedItemsp)
    setDonedItems(donedItemsp)

  }, [items])

  useEffect(() => {
    if (!currentList) return
    setCurrentScreen('ITEMS')
    setHeaderTitle(currentList.title)


  }, [currentList])


  const handleDone = (item: TodoItemEntity) => {
    itemDone(item.id)
  }





  const handleAddItem = () => {
    console.log("add item")
    setItemToUpdate(undefined)
    setShowAddDialog(true)
  }

  const handleEdit = (item: TodoItemEntity) => {
    setItemToUpdate(item)
    setShowAddDialog(true)

  }

  const handleAddListAction = (data: { title: string, description: string }) => {
    setShowAddDialog(false)
    createItem({
      ...data,
      todoList_id: listId
    })
  }
  const handleUpdateAction = (data: { title: string, description: string }) => {
    setShowAddDialog(false)
    if (!itemToUpdate) return
    const { title, description } = data
    updateItem({
      itemId: itemToUpdate.id, title, description, todoList_id: listId
    })
  }


  const handleDelete = (item: TodoItemEntity) => {
    setShowDeleteDialog(true)
    setItemToUpdate(item)

  }
  const handleConfirmDelete = () => {
    setShowDeleteDialog(false)
    if (!itemToUpdate) return
    deleteItem(itemToUpdate.id)
  }


  if (!items || items.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h1>No hay items</h1>
        <FloatingButton
          onClick={handleAddItem}

        />
        <AddUpdateItemDialog
        open={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onSubmit={(data) => itemToUpdate ? handleUpdateAction(data) : handleAddListAction(data)}
        itemToUpdate={itemToUpdate}
      />
      </div>
    )
  }
  if (isLoading) {
    return (

      <CenteredLoader />

    )
  }
  if (isError) {
    const errorMessage = actionIfError(error as AxiosError)
    return (
      <div className='flex items-center justify-center h-screen'>
        <h1>Error al cargar las listas:</h1>
        {errorMessage}

      </div>
    )
  }


  function actionIfError(error: AxiosError) {
      let errorCause = "Error desconocido";
      const axiosError: AxiosError = error as AxiosError;
      console.log(axiosError.status)
      if (axiosError.status === 401) {
        errorCause = "No autorizado"
  
  
      }
      const timeout = setTimeout(async () => {
        logOut()
  
        navigate('/auth/login')
  
  
        clearTimeout(timeout);
      }, 3000);
      return errorCause;
  
    }
  return (
    <div>

      <h1 className="text-sm font-bold mb-4">{undonedItems.length > 0 && 'Por hacer:'}</h1>
      <div className="space-y-1">
        {undonedItems.map(item => (
          <CardTodoItem

            key={item.id}
            item={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDone={handleDone}
          />
        ))}
      </div>

      <hr className="my-4 border-gray-300" />
      <h1 className="text-sm font-bold mb-4">{donedItems.length > 0 && 'Hechos:'}</h1>
      <div className="space-y-1">
        {donedItems.map(item => (
          <CardTodoItem

            key={item.id}
            item={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onDone={handleDone}
          />
        ))}
      </div>

      <FloatingButton
        onClick={handleAddItem}

      />

      <AddUpdateItemDialog
        open={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onSubmit={(data) => itemToUpdate ? handleUpdateAction(data) : handleAddListAction(data)}
        itemToUpdate={itemToUpdate}
      />
      <ConfirmDialog
        open={showDeleteDialog}
        text='¿Está seguro que desea eliminar el item?'
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteDialog(false)}

      />
    </div>
  )
}

export default TodoItemsPage
