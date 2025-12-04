import { searchUsersAction } from "@/todos/actions/search-users.action";
import { useQuery } from "@tanstack/react-query";

interface Props {
    searchText: string
}
const useSearchUsers = ({ searchText }: Props) => {
    return useQuery({
        queryKey: ["users", searchText],
        queryFn: () => searchUsersAction(searchText),
        enabled: searchText.length >= 3,
            staleTime: 0,

    });
}


export default useSearchUsers
