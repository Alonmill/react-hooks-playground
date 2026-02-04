import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import { users, type User } from "../data/user.mock.data";

type AuthStatus = "checkin" | "authenticated" | "no-authenticated";

interface UserContextProps {
    //state
    authState: AuthStatus;
    isAuthenticated: boolean;
    user: User | null;
    //methods
    login: (userId: number) => boolean;
    logout: () => void;
}

export const UserContext = createContext({} as UserContextProps)


export const UserContextProvider = ({children}: PropsWithChildren) => {
    const [authState, setAuthState] = useState<AuthStatus>("checkin");
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = (id: number) => {
        const user = users.find(u => u.id === id);
        if (!user) {
            console.log("User not found");
            setUser(null)
            setAuthState("no-authenticated")
            return false
        };
        setUser(user);
        setAuthState("authenticated");
        localStorage.setItem("userId", id.toString());
        return true
    }

    const handleLogout = () => {
        console.log("logout");
        setAuthState("no-authenticated");
        setUser(null);
        localStorage.removeItem("userId")
    }

    useEffect(() => {
        const storedUserId = localStorage.getItem("userId");
        if (storedUserId) {
            handleLogin(+storedUserId);
            return;
        }
        handleLogout();
    }, [])

  return <UserContext value={{
    authState: authState,
    isAuthenticated: authState === "authenticated",
    user: user,
    login: handleLogin,
    logout: handleLogout
  }}>
    {children}
  </UserContext>
}
