import { UserContext } from "@/09-useContext/context/UserContextProvider";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useContext, useState } from "react";

import {Link, useNavigate} from "react-router";
import { toast } from "sonner";

export const LoginPage = () => {

  const [userId, setUserId] = useState("");

  const { login } = useContext(UserContext);
  const navigation = useNavigate();
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement> ) => {
      event.preventDefault();
      
      const respuesta = login(+userId);
      if (!respuesta) {
        toast.error("Usuario no encontrado", {
          description: "pongo un ID valido",
          duration: 5e3,
          position: "top-right",
          action: {
            label: "Cerrar",
            onClick: () => toast.dismiss()
          }
        })
        return
      }
      navigation("/profile")
  } 



  return (
    <div className="flex flex-col items-center min-h-screen">
        <h1 className="text-4xl font-bold">Iniciar sesion</h1>
        <hr />
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-10">
            <Input type="number" placeholder="ID del usuario"
             value={userId} onChange={event => setUserId(event.target.value)}/>
            <Button type="submit">Login</Button>
        </form>
        <Link to="/about">
            <Button variant="ghost" >Volver a la pagina principal</Button>
        </Link>
    </div>
  )
}
