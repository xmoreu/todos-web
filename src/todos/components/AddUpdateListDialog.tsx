import { FiX } from "react-icons/fi"
import { useEffect, useState } from "react"
import type { TodoListEntity } from "../models/TodoList"

interface Props {
  open: boolean
  onClose: () => void
  listToUpdate?: TodoListEntity
  onSubmit: (data: { title: string; description: string }) => void
}

const AddUpdateListDialog = ({ open, onClose, onSubmit, listToUpdate }: Props) => {

  console.log(listToUpdate)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  useEffect(() => {
    if (!listToUpdate) return
    setTitle(listToUpdate.title)
    setDescription(listToUpdate.description || '')
  }, [listToUpdate])

  if (!open) return null




  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ title, description })
    setTitle("")
    setDescription("")
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-11/12 max-w-md p-5 shadow-lg relative">

        {/* Cerrar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
        >
          <FiX size={22} />
        </button>

        {/* Título */}
        <h2 className="text-xl font-semibold mb-4">{listToUpdate ? 'Modificar lista' : 'Añadir lista'}</h2>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-3">

          <div>
            <label className="block text-sm font-medium mb-1">Título</label>
            <input
              autoFocus
              type="text"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Descripción
            </label>
            <textarea
              className="w-full border rounded px-3 py-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* Botones */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {listToUpdate ? 'Modificar' : 'Añadir'}
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}

export default AddUpdateListDialog
