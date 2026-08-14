import { createContext,useState } from "react";

const AuthContext=createContext();

function AuthContextProvider({children}){
    const [isLoggedIn,setIsLoggedIn]=useState(
        !!localStorage.getItem("token")
    )

    return (
    <AuthContext.Provider value={{isLoggedIn,setIsLoggedIn}}>
        {children}
    </AuthContext.Provider>
    )
}

export {AuthContext,AuthContextProvider};