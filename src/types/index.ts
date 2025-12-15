export type User = {
    handle: string
    name: string
    email: string
    _id: string
    description: string
    image: string
    links: string
    // 💡 NUEVOS CAMPOS: Solo necesitamos las longitudes (counts)
    followers: string[] // Se espera un array de IDs (strings)
    following: string[] // Se espera un array de IDs (strings)
}
export type UserHandle = Pick<User, 'description' | 'handle' | 'image' |'links' | 'name'> &{
    // 💡 AÑADIR CONTEOS DE SEGUIDORES para el perfil público
    followers: string[] // Array de IDs (necesario para el populate/conteo)
    following: string[] // Array de IDs
    
    // 💡 CAMPO PARA INDICAR SI EL USUARIO AUTENTICADO SIGUE A ESTE PERFIL
    // Este campo lo añadiremos en el backend de forma dinámica
    isFollowing?: boolean // Opcional, ya que solo se devuelve si el usuario está autenticado
}
export type RegisterForm = Pick<User, 'handle' | 'email' | 'name'> & {
    password: string
    password_confirmation: string
}
export type LoginForm = Pick<User, 'email'> & {
    password: string
}
export type ProfileForm = Pick<User, 'handle' | 'description'>

export type SocialNetwork = {
    id: number
    name: string
    url: string
    enabled: boolean
}
export type DevTreeLink = Pick<SocialNetwork, 'name' | 'url' | 'enabled'>