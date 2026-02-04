import { UserContext } from "@/09-useContext/context/UserContextProvider"
import { Button } from "@/components/ui/button"
import { use, useContext } from "react"
import {Link} from "react-router"


export const ProfilePage = () => {
  const {user, logout} = use(UserContext); 

  return (
    <div className="flex flex-col items-center justify-center min-h-center">
        <h1 className="text-4xl">Perfil del usuario</h1>
        <hr />
        <pre className="my-4">{JSON.stringify({user}, null, 2)}</pre>
        <Link to={"/about"}>
          <Button variant="destructive" onClick={logout}>Salir</Button>
        </Link>
    </div>
  )
}
