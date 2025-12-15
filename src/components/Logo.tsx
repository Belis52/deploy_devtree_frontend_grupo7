import { Link } from 'react-router-dom'

export default function Logo() {
    return (
    <Link to="/" className="inline-flex items-center">
      <img
        src="/logo3.png"
        alt="Logotipo Devtree"
        className="h-13 w-auto block"   // prueba h-8, h-9, h-10
      />
    </Link>
    )
}
