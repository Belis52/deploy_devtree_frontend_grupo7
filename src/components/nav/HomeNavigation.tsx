import { Link } from 'react-router-dom'

export default function HomeNavigation() {
  return (
    <>
        <Link
            className='text-white p-2 uppercase font-black text-xs cursor-pointer'
            to='/auth/login'
        >Iniciar Sesión</Link>
    
        <Link
            className='bg-orange-300 text-neutral-500 p-2 uppercase font-black text-xs cursor-pointer rounded-lg'
            to='/auth/register'
        >Registrarme</Link>
    </>
  )
}
