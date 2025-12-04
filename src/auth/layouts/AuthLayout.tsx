import { Outlet } from 'react-router-dom'
import AuthHeader from '../components/AuthHeader'

const AuthLayout = () => {
    return (
        <>

           
                    <AuthHeader />


                    <main className="min-h-screen flex md:items-center items-start  justify-center bg-gray-100">
                        <Outlet />
                    </main>
               
        </>

    )
}

export default AuthLayout
