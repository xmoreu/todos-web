import { useAuthStore } from "@/auth/store/useAuthStore"
import { FiArrowLeft, FiLogOut, FiUsers } from "react-icons/fi"
import { useNavigate } from "react-router-dom"
import { useUITodosStore } from "../stores/useUITodosStore"

const TodosHeader = () => {
  const navigate = useNavigate()
  const { headerTitle, currentScreen, currentList } = useUITodosStore()
  const { logOut, user } = useAuthStore()


  const canGoBack = currentScreen === 'ITEMS'
  const canShare = () => {
    console.log(user)
    console.log(currentList)
    if (currentScreen != 'ITEMS') return false
    if (!currentList) return false
    if (!user) return false
    if (currentList.user.id != user.id) return false
    return true

  }
  const handleLogOut = () => {
    logOut()
    navigate('/')
  }
  const handleShare = () => {
    navigate('/todos/share')
  }
  return (
       <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl bg-blue-600 text-white px-4 py-3 
           flex items-center justify-between shadow-md z-50">

      {/* Izquierda: botón atrás + título */}
      <div className="flex items-center gap-3">
        {
          canGoBack && (
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-white hover:text-gray-200"
            >
              <FiArrowLeft size={22} />
            </button>
          )
        }


        <h1 className="md:text-xl font-semibold line-clamp-1 max-w-full">
          {headerTitle}
        </h1>


      </div>

      {/* Derecha: Share + Logout */}
      <div className="flex items-center gap-4">
        {
          canShare() && (
            <button
              onClick={handleShare}
              className="text-white hover:text-gray-200"
            >
              <FiUsers size={22} />
            </button>
          )
        }


        <button
          onClick={handleLogOut}
          className="text-white hover:text-gray-200"
        >
          <FiLogOut size={22} />
        </button>
      </div>
    </header>
   
  )
}

export default TodosHeader
