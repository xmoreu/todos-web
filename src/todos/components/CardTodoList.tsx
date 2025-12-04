import { useAuthStore } from "@/auth/store/useAuthStore"
import { FiEdit, FiPlay, FiTrash2 } from "react-icons/fi"
import type { TodoListEntity } from "../models/TodoList"

interface Props {
    list: TodoListEntity
    onListClick: (list: TodoListEntity) => void
    onEdit: (list: TodoListEntity) => void
    onDelete: (list: TodoListEntity) => void
}
const CardTodoList = ({ list, onEdit, onDelete, onListClick }: Props) => {
    const { user } = useAuthStore()
   



    const canEditList = list.user.id === user?.id
    return (
        <div key={list.id} className="bg-white p-2 rounded shadow flex justify-between items-center">

            <div
                onClick={() => onListClick(list)}


                className="cursor-pointer w-full"

            >
                <div className="flex flex-row items-center gap-2">
                     <FiPlay size={10}/>
                <h2 className="font-semibold md:text-lg text-sm">{list.title}</h2>
                </div>
               
                <p className="text-sm text-gray-500">{list.description}</p>
                {
                    !canEditList && (
                        <p className="text-gray-400">Lista de: {' '}{list.user.name}</p>

                    )
                }
            </div>

            {
                canEditList && (
                    <div className="flex space-x-2">
                        <button onClick={() => onEdit(list)} className="text-blue-600 hover:text-blue-800">
                            <FiEdit className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        <button onClick={() => onDelete(list)} className="text-red-600 hover:text-red-800">
                            <FiTrash2 className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                    </div>
                )
            }

        </div>
    )
}

export default CardTodoList
