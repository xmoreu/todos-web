import { type PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'

export const AutenticationChecker = ({ children }: PropsWithChildren) => {
    const { isAuthenticated } = useAuthStore()
    if (!isAuthenticated()) {
        return (
            <Navigate to='/' />
        )

    }
    return (
        children
    )
}

export const NotAutenticationChecker = ({ children }: PropsWithChildren) => {
    const { isAuthenticated } = useAuthStore()
    if (isAuthenticated()) {
        return (
            <Navigate to='/auth' />
        )

    }
    return (
        children
    )
}


