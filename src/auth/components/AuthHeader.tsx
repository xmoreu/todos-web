import { useUIAuthState } from "../store/useUIAuth"

const AuthHeader = () => {

    const {headerTitle}=useUIAuthState()
  return (
  
      <header className="w-full bg-blue-600 text-white px-4 py-3 flex items-center justify-between shadow-md">
        <h1 className="text-xl font-semibold">{headerTitle}</h1>
        {/* <Button className="bg-white text-blue-600 hover:bg-gray-200 " onClick={() => alert("Logout")}>Logout</Button> */}
      </header>
  )
}

export default AuthHeader
