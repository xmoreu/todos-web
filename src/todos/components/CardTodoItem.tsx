import { FiEdit, FiTrash2 } from "react-icons/fi"
import type { TodoItemEntity } from "../models/TodoItem"

interface Props {
    item: TodoItemEntity
    onEdit: (item: TodoItemEntity) => void
    onDelete: (item: TodoItemEntity) => void
    onDone:(item:TodoItemEntity)=>void
}

const CardTodoItem = ({ item, onEdit, onDelete,onDone }: Props) => {
    return (
        <div
            key={item.id}
            className="bg-white p-2 rounded shadow flex justify-between items-center"
        >
            {/* Izquierda: checkbox + texto */}
            <div className="flex items-center gap-4 w-full">
                
               
                <input
                    type="checkbox"
                    checked={item.done}
                    onChange={()=>onDone(item) }
                    className="w-5 h-5 accent-blue-600 cursor-pointer"
                />

                <div className="flex-1">
                    <h2
                        className={`font-semibold md:text-lg text-sm ${
                            item.done ? "line-through text-gray-400" : ""
                        }`}
                    >
                        {item.title}
                    </h2>

                    <p
                        className={`md:text-lg text-sm  ${
                            item.done ? "line-through text-gray-300" : "text-gray-500"
                        }`}
                    >
                        {item.description}
                    </p>
                </div>
            </div>

            {/* Derecha: botones */}
            <div className="flex space-x-2 ml-4">
                <button
                    onClick={() => onEdit(item)}
                    className="text-blue-600 hover:text-blue-800"
                >
                    <FiEdit  className="w-5 h-5 md:w-6 md:h-6" />
                </button>
                <button
                    onClick={() => onDelete(item)}
                    className="text-red-600 hover:text-red-800"
                >
                    <FiTrash2  className="w-5 h-5 md:w-6 md:h-6" />
                </button>
            </div>
        </div>
    )
}

export default CardTodoItem
