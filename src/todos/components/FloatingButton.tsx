import { FiPlus } from "react-icons/fi"


interface Props{
    onClick:()=>void
}
const FloatingButton = ({onClick}:Props) => {
  return (
     <button
        onClick={onClick}
        className="fixed md:right-[25%] bottom-6 right-6 bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700"
      >
        <FiPlus size={24} />
      </button>
  )
}

export default FloatingButton
