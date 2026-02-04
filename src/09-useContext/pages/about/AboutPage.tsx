import { UserContext } from "@/09-useContext/context/UserContextProvider"
import { Button } from "@/components/ui/button";
import { use } from "react";
import { Link } from "react-router"

export const AboutPage = () => {
  const { isAuthenticated } = use(UserContext);
  return (
    <div className="flex - flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold">About Page</h1>
        <hr />
        <div className="flex flex-col gap-2">
          
            {
              isAuthenticated && <Link to="/profile" className="hover:text-blue-500 underline text-2xl">Perfil</Link>
            }

          
            {
              isAuthenticated ? (
                <Button variant={"destructive"}> Salir</Button>
              ) : (
                <Link to="/login" className="hover:text-blue-500 underline text-2xl">Iniciar sesion</Link>
              )
            }
        </div>
    </div>
  )
}
