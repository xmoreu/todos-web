import { MyLocalStorage } from "@/adapters/MyLocalStorage"
import { authActions } from "@/auth/actions/authActions"
import { useAuthStore } from "@/auth/store/useAuthStore"
import CenteredLoader from "@/components/custom/CenteredLoader"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"




const MainLayout = () => {
  const navigate = useNavigate()
  //Primer tinc que averiguar si tinc un token en el store i si el tinc intentar entrar el todolists
  const { login } = useAuthStore()
  useEffect(() => {

    checkToken()

  }, [])

  const checkToken = async () => {
    const token = MyLocalStorage.getItem('token-todos')
    if (!token) {
      navigate('/auth/login')
    }
    try {
      const response = await authActions.checkStatusAction()
      login(response.user, response.token)
      navigate('/todos')
    } catch (error) {
      navigate('/auth/login')
    }


  }



  return (
    <>
      <div>MainLayout</div>
      <CenteredLoader />
    </>

  )
}

export default MainLayout
