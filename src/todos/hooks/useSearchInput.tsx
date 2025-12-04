

import  { useEffect, useState } from 'react'


interface Props{
    searchDelay:number 
    minimalSearchLength:number

}
const useSearchInput = ({searchDelay,minimalSearchLength}:Props) => {

    const [searchText, setSearchText] = useState('')
    const [debouncedText, setDebouncedText] = useState("");

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (searchText.length <= minimalSearchLength) {
                setDebouncedText('')
                return
            }
            setDebouncedText(searchText)

        }, searchDelay);

        return () => {

            clearTimeout(timeout)
        }
    }, [searchText])

    return {
        searchText,
        setSearchText,
        debouncedText
    }
}

export default useSearchInput
