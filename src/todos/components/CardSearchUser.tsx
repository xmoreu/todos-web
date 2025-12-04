import type { User } from "@/auth/models/User";

interface Props {
  user: User;
  onTouchUser: (user: User) => void; // aunque no lo usaremos en la UI
}

const CardSearchUser = ({ user, onTouchUser }: Props) => {
  return (
    <div
      className="
        flex 
        flex-row 
        items-center 
        p-3 
        mx-1 
        my-1 
        bg-gray-50 
        rounded-lg 
        border 
        border-gray-300 
        cursor-pointer
        hover:bg-gray-100
      "
      onClick={() => onTouchUser(user)}
    >
      <span className="font-semibold w-36">{user.name}</span>

      <span className="flex-1 text-sm text-gray-600">{user.email}</span>
    </div>
  );
};

export default CardSearchUser;
