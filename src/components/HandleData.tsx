import { SocialNetwork, User, UserHandle } from "../types"
import FollowButton from "./FollowButton" // 💡 Importar el botón
import { useQueryClient } from "@tanstack/react-query"

type HandleDataProps = {
    data: UserHandle
}
export default function HandleData({ data }: HandleDataProps) {
    const queryClient = useQueryClient()
    
    const authUser = queryClient.getQueryData(['user']) as User | undefined;
    const loggedInHandle = authUser?.handle

    const followersCount = data.followers ? data.followers.length : 0
    const followingCount = data.following ? data.following.length : 0

    //const links: SocialNetwork[] = JSON.parse(data.links).filter((link: SocialNetwork) => link.enabled)

    let links: SocialNetwork[] = [];
    try {
        if (typeof data.links === 'string' && data.links) {
            links = JSON.parse(data.links).filter((item: SocialNetwork) => item.enabled);
        }
    } catch (e) {
        console.error("Error al parsear links del perfil:", e);
    }

    return (
        <div className="space-y-6 text-white">
            <p className="text-5xl text-center font-black">{data.handle}</p>
            {data.image && <img src={data.image} className="max-w-[250px] mx-auto" />}

            <div className="flex justify-center gap-6 text-lg font-semibold">
                <span>
                    {followersCount}
                    <span className="ml-1 font-normal text-gray-400">Seguidores</span>
                </span>
                <span>
                    {followingCount}
                    <span className="ml-1 font-normal text-gray-400">Siguiendo</span>
                </span>
            </div>

            {loggedInHandle && loggedInHandle !== data.handle && (
                <div className="flex justify-center pt-2">
                    <FollowButton
                        targetHandle={data.handle}
                        initialIsFollowing={data.isFollowing || false}
                    />
                </div>
            )}

            <p className="text-lg text-center font-bold">{data.description}</p>
            <div className="mt-20 flex flex-col gap-6">
                {links.length ?
                    links.map(link => (
                        <a
                            key={link.name}
                            className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <img src={`/social/icon_${link.name}.svg`} alt="imagen red social" className="w-12" />
                            <p className="text-black capitalize font-bold text-lg">Visita mi: {link.name}</p>
                        </a>
                    ))
                    : <p className="text-center">No hay enlaces en este perfil</p>}
            </div>

        </div>
    )
}
