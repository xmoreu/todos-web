import { useAuthStore } from '@/auth/store/useAuthStore';
import CenteredLoader from '@/components/custom/CenteredLoader';
import type { AxiosError } from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddUpdateListDialog from '../components/AddUpdateListDialog';
import CardTodoList from '../components/CardTodoList';
import ConfirmDialog from '../components/ConfirmDialog';
import FloatingButton from '../components/FloatingButton';
import { useGetListsSharedWithme } from '../hooks/share-lists-hooks/shareListsQueries';
import useTodoLists from '../hooks/useTodoLists';
import type { TodoListEntity } from '../models/TodoList';
import { useUITodosStore } from '../stores/useUITodosStore';



const TodoListsPage = () => {

  const { getListsInfo, deleteList, addList, updateList } = useTodoLists()
  const { setHeaderTitle, setCurrentScreen, setCurrentList } = useUITodosStore()
  const { user, logOut } = useAuthStore()
  const navigate = useNavigate()
  const { lists, isError, error, isLoading } = getListsInfo
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [listToUpdate, setListToUpdate] = useState<TodoListEntity | undefined>(undefined)

  const [showDeleteDialog, setShowDeleteDialog] = useState(false)


  const { data: listsSharedWithme } = useGetListsSharedWithme()

  useEffect(() => {
    setCurrentScreen('LISTS')
    setHeaderTitle(`Listas de ${user?.name}`)
  }, [])



  const handleListClick = (list: TodoListEntity) => {
    setCurrentList(list)
    navigate(`/todos/items`)
  }

  const handleAddList = () => {
    setListToUpdate(undefined)
    setShowAddDialog(true)
  }

  const handleEdit = (list: TodoListEntity) => {
    setListToUpdate(list)
    setShowAddDialog(true)

  }

  const handleAddListAction = (data: { title: string, description: string }) => {
    setShowAddDialog(false)
    addList(data)
  }
  const handleUpdateAction = (data: { title: string, description: string }) => {
    setShowAddDialog(false)
    if (!listToUpdate) return
    const { title, description } = data
    updateList({ listId: listToUpdate.id, title, description })
  }


  const handleDelete = (list: TodoListEntity) => {
    setShowDeleteDialog(true)
    setListToUpdate(list)
  }
  const handleConfirmDelete = () => {
    setShowDeleteDialog(false)
    if (!listToUpdate) return
    deleteList(listToUpdate.id)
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
  if (!lists || lists.length === 0) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <h1>No hay  listas</h1>
        <FloatingButton
          onClick={handleAddList}

        />
         <AddUpdateListDialog
          open={showAddDialog}
          onClose={() => setShowAddDialog(false)}
          onSubmit={(data) => listToUpdate ? handleUpdateAction(data) : handleAddListAction(data)}
          listToUpdate={listToUpdate}
        />
      </div>

    );
  }
  return (

    <div className="relative">
      <div>
        <h1 className="text-xl font-bold mb-4">Mis listas:</h1>
        <div className="space-y-1">
          {lists.map(list => (
            <CardTodoList

              key={list.id}
              list={list}
              onListClick={handleListClick}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {
          listsSharedWithme && (
            <>

              <h1 className="text-xl font-bold mb-4">Listas que me comparten:</h1>
              <div className="space-y-1">
                {listsSharedWithme.map(list => (
                  <CardTodoList

                    key={list.id}
                    list={list}
                    onListClick={handleListClick}

                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </>

          )
        }


        <FloatingButton
          onClick={handleAddList}

        />

        <AddUpdateListDialog
          open={showAddDialog}
          onClose={() => setShowAddDialog(false)}
          onSubmit={(data) => listToUpdate ? handleUpdateAction(data) : handleAddListAction(data)}
          listToUpdate={listToUpdate}
        />
        <ConfirmDialog
          open={showDeleteDialog}
          text='¿Está seguro que desea eliminar la lista?'
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowDeleteDialog(false)}

        />
      </div>
    </div>

  );
};

export default TodoListsPage;

