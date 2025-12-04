import React, { useEffect, useState } from 'react'
import { useUIAuthState } from '../store/useUIAuth';
import { Link, useNavigate } from 'react-router-dom';
import { useRegister } from '../hooks/mutations/authMutations';
import SimpleAlert from '../components/SimpleAlert';

const RegisterPage = () => {
  const { setHeaderTitle } = useUIAuthState()
  const { mutate: register } = useRegister()
const navigate =useNavigate()
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
const [showSuccess, setShowSuccess] = useState(false)
  useEffect(() => {
    setHeaderTitle('Registro')
  }, [])

  const validate = () => {
    const newErrors: typeof errors = {};

    // Nombre requerido
    if (!name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    }

    // Email requerido y válido
    if (!email) {
      newErrors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "El email no es válido";
    }

    // Password requerido y seguro
    if (!password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = "La contraseña debe tener al menos una mayúscula";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "La contraseña debe tener al menos un número";
    }

    // Confirm password requerido y igual
    if (!confirmPassword) {
      newErrors.confirmPassword = "Debes confirmar la contraseña";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {

      register({
        name, email, password
      }, {
        onSuccess() {
          setShowSuccess(true)
         
        },
        onError(){
          console.log("errrorrrrr")
        }
      })
      // Aquí podrías enviar los datos al backend
    }
  };

  const handleOk=()=>{
    setShowSuccess(false)
     navigate('/auth/login')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      {showSuccess && (
        <SimpleAlert onOk={handleOk}/>
      )}


      <form
        className="w-[95%] sm:w-[90%] md:w-[400px] lg:w-[500px] space-y-4 bg-white p-6 rounded shadow-md"
        onSubmit={handleSubmit}
      >
        <div>
          <label className="block font-medium mb-1">Nombre</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full border px-3 py-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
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

        <div>
          <label className="block font-medium mb-1">Confirmar Contraseña</label>
          <input
            type="password"
            className="w-full border px-3 py-2 rounded"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 cursor-pointer"
        >
          Registrarse
        </button>

        <div>
          ¿Ya tienes cuenta?
          <Link to='/auth/login'>

            <span className='font-bold text-lg hover:text-green-700   text-green-950'>{'   '}Identifícate</span>
          </Link>
        </div>
      </form>
    </main>
  );
};

export default RegisterPage;
