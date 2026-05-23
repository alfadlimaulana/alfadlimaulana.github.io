import { useMutation } from "@tanstack/react-query";
import { useAuthContext } from "./useAuthContext";
import api from "../lib/api";

export const useLogin = () => {
    const { dispatch } = useAuthContext();
    
    const mutation = useMutation({
        mutationFn: async (user: {username: string, password: string}) => {
            const res = await api.post('/login', user, {
                headers: {
                    "Content-Type": "application/json"
                }
            });
            return res.data.data;
        },
        onSuccess: (data) => {
            localStorage.setItem("user", JSON.stringify(data));
            dispatch({type: "LOGIN", payload: data});
        }
    });

    return {
        login: mutation.mutateAsync, 
        error: mutation.error ? (mutation.error as any).response?.data?.errors : null, 
        loading: mutation.isPending
    };
};