import {  createContext,useContext,useState } from "react";

const AuthContext = createContext(null)

export const AuthProvider = ({children}) =>{
    const [ user,setUser ] = useState(()=>{
        try {
          const savedUser = localStorage.getItem("user") 
          
          return savedUser ? JSON.parse(savedUser) : null
        } catch {
           return null 
        }
    })

    const [ token,setToken ] = useState(()=>{
        return  localStorage.getItem("accessToken") || null
    })

    const login = (userDate,accessToken)=>{
        localStorage.setItem("user",JSON.stringify(userDate))
        localStorage.setItem("accessToken",accessToken)

        setUser(userDate)
        setToken(accessToken)
    }

    const logout = ()=>{
        localStorage.removeItem("user")
        localStorage.removeItem("accessToken")

        setUser(null)
        setToken(null)
    }

    const isAuthenticated = Boolean(token);

    return (
        <AuthContext.Provider
          value={{ user,token,login,logout,isAuthenticated }}
        >
            { children }
        </AuthContext.Provider>
    )
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
};