

interface Props{
    onOk?:()=>void
}
const SimpleAlert = ({onOk}:Props) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded shadow-lg max-w-sm text-center">
                <h2 className="text-xl font-bold mb-2">Usuario registrado</h2>
                <p className="mb-4">Ahora puedes ir a login para iniciar sesión.</p>
                <button
                    onClick={onOk}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Ir a Login
                </button>
                
            </div>
        </div>
    )
}

export default SimpleAlert
