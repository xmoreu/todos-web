import { Outlet } from 'react-router-dom'
import TodosHeader from '../components/TodosHeader'

const TodosLayout = () => {
  return (
    <>

      <TodosHeader />




      <main className="md:px-10 p-4 min-h-screen bg-gray-100 relative pt-16">
        <Outlet />
      </main>
    </>



  )
}

export default TodosLayout
