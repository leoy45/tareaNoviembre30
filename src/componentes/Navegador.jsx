import { Link } from "react-router-dom"

export default function Navegador(){
    return(
        <>
        <nav>
            <Link to = "/"> Primero </Link>
            <Link to = "Segundo"> Segundo </Link>
            <Link to = "Tercero"> Tercero </Link>
            <Link to = "Cuarto"> Cuarto </Link>
            <Link to = "Quinto"> Quinto </Link>
        </nav>
        </>
    )
}