import type { User } from "@/auth/models/User";
import {
    FiSearch
} from "react-icons/fi";
import CardSearchUser from "../components/CardSearchUser";
import CardSharedListUser from "../components/CardSharedListUser";
import { useSearchUsers } from "../hooks/list-hooks/todoListQueries";
import { useRemoveSharedListUser, useShareList } from "../hooks/share-lists-hooks/shareListsMutations";
import { useGetSharedListUsers } from "../hooks/share-lists-hooks/shareListsQueries";
import useSearchInput from "../hooks/useSearchInput";
import { useUITodosStore } from "../stores/useUITodosStore";

export default function TodoListSharePage() {

    const { currentList } = useUITodosStore()
    if (!currentList) return
    const { searchText, debouncedText, setSearchText } = useSearchInput({ minimalSearchLength: 3, searchDelay: 500 })

    const { data: searchedUsers } = useSearchUsers({ searchText: debouncedText })
    const { data: sharedListUsers } = useGetSharedListUsers({ listId: currentList.id })
    const { mutate: shareList } = useShareList()
    const { mutate: removeSharedListUser } = useRemoveSharedListUser()
    const handleTouchUser = (user: User) => {
        shareList({ listId: currentList.id, userToShareId: user.id })
        setSearchText('')
    }
    const handleUnshareList = (user: User) => {
        removeSharedListUser({ listId: currentList.id, userToRemoveId: user.id })
    }
    return (
        <div >

            {/* TÍTULO PRINCIPAL */}
            <h2 className="text-lg">
                Compartir lista{" "}
                <span className="text-green-600 font-bold">{currentList.title}</span>
            </h2>

            {/* BUSCADOR */}
            <div className="flex items-center gap-2">
                <input
                    className="border border-gray-300 rounded-lg p-2 flex-1"
                    placeholder="Busca un usuario con el que compartir lista"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    autoComplete="off"
                />

                <button className="p-2"
                    onClick={() => { }}
                >
                    <FiSearch size={22} />
                </button>
            </div>


            {searchedUsers && (
                <div className="flex flex-col border border-gray-200 rounded-md">
                    {searchedUsers.map((user) => (
                        <CardSearchUser
                        key={user.id}
                            user={user}
                            onTouchUser={handleTouchUser}
                        />
                    ))}
                </div>
            )
            }


            {/* TÍTULO DE USUARIOS COMPARTIDOS */}
            <h2 className="text-lg mt-4">Usuarios con los que se comparte</h2>

            {/* LISTA DE COMPARTIDOS */}
            {
                sharedListUsers && (
                    <div className="flex flex-col border border-gray-200 rounded-md bg-gray-50">
                        {sharedListUsers.map((user) => (
                            <CardSharedListUser
                            key={user.id}
                                user={user}
                                onClick={handleUnshareList}
                            />
                        ))}
                    </div>
                )
            }
            {/*  */}
        </div>
    );
}
