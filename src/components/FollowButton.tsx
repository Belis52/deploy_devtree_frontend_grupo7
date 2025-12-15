import { useMutation, useQueryClient } from '@tanstack/react-query'
import { followUserMutation, unfollowUserMutation } from '../api/DevTreeAPI'

interface FollowButtonProps {
    targetHandle: string
    initialIsFollowing: boolean
}

export default function FollowButton({ 
    targetHandle, 
    initialIsFollowing 
}: FollowButtonProps) {
    
    const queryClient = useQueryClient()

    const isFollowing = initialIsFollowing
    
    const followMutation = useMutation({
        mutationFn: followUserMutation,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user', targetHandle] })
            queryClient.invalidateQueries({ queryKey: ['user'] })
        },
        onError: (error) => {
            console.error('Error al seguir:', error.message)
        }
    })

    const unfollowMutation = useMutation({
        mutationFn: unfollowUserMutation,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user', targetHandle] })
            queryClient.invalidateQueries({ queryKey: ['user'] })
        },
        onError: (error) => {
            console.error('Error al dejar de seguir:', error.message)
        }
    })

    const handleClick = () => {
        if (isFollowing) {
            unfollowMutation.mutate(targetHandle)
        } else {
            followMutation.mutate(targetHandle)
        }
    }

    const isLoading = followMutation.isPending || unfollowMutation.isPending
    const buttonText = isFollowing ? 'Siguiendo' : 'Seguir'
    
    return (
        <button
            onClick={handleClick}
            disabled={isLoading}
            className={`
                px-4 py-2 font-semibold rounded-lg transition-colors 
                ${isFollowing 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-200 text-neutral-500 hover:bg-gray-300'
                }
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
            `}
        >
            {isLoading ? 'Cargando...' : buttonText}
        </button>
    );
}