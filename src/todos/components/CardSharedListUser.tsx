import type { User } from '@/auth/models/User'
import { FiXCircle } from 'react-icons/fi'



interface Props{
    user:User
    onClick:(user:User)=>void
}
const CardSharedListUser = ({user,onClick}:Props) => {
    return (
        <div
            key={user.id}
            className="flex justify-between items-center p-4 border-b last:border-b-0"
        >
            <div>
                <p className="font-bold">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            <FiXCircle
                onClick={() => onClick(user)}
                size={22}
                className="text-red-600 cursor-pointer"
            />
        </div>
    )
}

export default CardSharedListUser
