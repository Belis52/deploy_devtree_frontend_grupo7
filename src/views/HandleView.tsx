import { Navigate, useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getUserByHandle } from '../api/DevTreeAPI'
import HandleData from '../components/HandleData'
import { User } from '../types'

export default function HandleView() {

    const params = useParams()
    const handle = params.handle!
    const queryClient = useQueryClient()

    const authUser = queryClient.getQueryData(['user']) as User | undefined
    
    const isOwnProfile = authUser && authUser.handle === handle

    if (isOwnProfile) {
        return <HandleData data={authUser} /> 
    }

    const { data: profileData, error, isLoading } = useQuery({
        queryKey: ['publicProfile', handle], 
        queryFn: () => getUserByHandle(handle),
        retry: 1
    })

    if(isLoading) return <p className='text-center text-white'>Cargando...</p>
    if(error) {
        console.error("Error al cargar perfil:", error)
        return <Navigate to={'/404'} />
    }

    if(isLoading) return <p className='text-center text-white'>Cargando...</p>
    if(error) {
        console.error("Error al cargar perfil:", error)
        return <Navigate to={'/404'} />
    }
    
    if(profileData) return <HandleData data={profileData as User} /> 
    
    return <p className='text-center text-white'>Cargando...</p>
}
