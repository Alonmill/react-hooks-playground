import { use, type JSX } from "react"
import { UserContext } from "../context/UserContextProvider"
import { Navigate } from "react-router"

interface Props {
    element: JSX.Element
}

export const PrivateRoute = ( {element}: Props) => {
  
  const { authState } = use(UserContext)
    if (authState === "checkin") {
        return <div>Loading...</div>
    }

    if (authState === "authenticated") {
        return element;
    }

    return <Navigate to="/login" replace/>
}
