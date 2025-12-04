import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/mutations/authMutations';
import { useAuthStore } from '../store/useAuthStore';
import { useUIAuthState } from '../store/useUIAuth';

const LoginPage = () => {
  const { setHeaderTitle } = useUIAuthState()

  const { login:saveLogin } = useAuthStore()
  const { mutate: login } = useLogin()

  const navigate = useNavigate()
  useEffect(() => {
    setHeaderTitle('Identificación')
  }, [])

  const [nameOrEmail, setNameOrEmail] = useState("xavi");
  const [password, setPassword] = useState("Abc123");
  const [errors, setErrors] = useState<{ nameOrEmail?: string; password?: string,apiError?:string }>({});

  const validate = () => {
    const newErrors: { nameOrEmail?: string; password?: string } = {};

    if (!nameOrEmail.trim()) {
      newErrors.nameOrEmail = "El nombre o email es obligatorio";
    }

    if (!password) {
      newErrors.password = "La contraseña es obligatoria";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {

      login({ nameOrEmail, password },
        {
          onSuccess: (loginResponse) => {
            saveLogin(loginResponse.user,loginResponse.token)
           
            navigate('/todos')
           

          },
          onError: () => {
              setErrors({ ...errors, apiError: "Error en la identificación, nombre o contraseña incorrectos" })
              const timer=setTimeout(() => {
                setErrors({...errors,apiError:''})
                clearTimeout(timer)
              }, 3000);

          }
        }
      )



    };


  }
  return (
    <form
      className="w-[95%] sm:w-[90%] md:w-[400px] lg:w-[500px] space-y-4 bg-white p-6 rounded shadow-md"
      onSubmit={handleSubmit}
    >
      <div>
        <label className="block font-medium mb-1">Nombre o Email</label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded"
          value={nameOrEmail}
          onChange={(e) => setNameOrEmail(e.target.value)}
        />
        {errors.nameOrEmail && <p className="text-red-500 text-sm mt-1">{errors.nameOrEmail}</p>}
      </div>

      <div>
        <label className="block font-medium mb-1">Contraseña</label>
        <input
          type="password"
          className="w-full border px-3 py-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 cursor-pointer"
      >
        Iniciar sesión
      </button>
        {errors.apiError && <p className="text-red-500 text-sm mt-1">{errors.apiError}</p>}

      <div>
        ¿No tienes cuenta?
        <Link to='/auth/register'>
          <span className='font-bold text-lg hover:text-green-700 text-green-950'>{'   '}Regístrate</span>
        </Link>
      </div>
    </form>
  )
}

export default LoginPage
