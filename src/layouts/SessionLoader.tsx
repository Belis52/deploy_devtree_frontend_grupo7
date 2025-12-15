import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/DevTreeAPI";
import { User } from "../types";
import { Outlet } from "react-router-dom";

export default function SessionLoader() {
    const { isLoading } = useQuery<User>({
        queryKey: ['user'],
        queryFn: async (): Promise<User> => {
            const user = await getUser()
            if (!user) {
                throw new Error("No se pudo obtener el usuario autenticado.");
            }
            return user;
        },
        
        enabled: !!localStorage.getItem('AUTH_TOKEN'),
        retry: 1,
        staleTime: 60000 * 5
    })

    if(isLoading) return 'Cargando sesión...'
    
    return <Outlet />
}