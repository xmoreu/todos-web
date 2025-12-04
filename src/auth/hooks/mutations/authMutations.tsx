import { useMutation } from "@tanstack/react-query";
import { authActions } from "../../actions/authActions";




export const useRegister = () => {

    
    return useMutation({
        mutationFn: authActions.registerAction,
        
    })

}

export const useLogin = () => {

    return useMutation({
        mutationFn: authActions.loginAction,
        
    })

}