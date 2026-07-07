import { useDispatch } from "react-redux";
import {login , register,getMe} from "../service/auth.service"
import {setUser,setLoading,setError} from "../auth.slice"

export function useAuth(){
    const dispatch=useDispatch()

    async function handleRegister({username,email,password}){
        try{
            dispatch(setLoading(true))
            const response=await register({username,email,password})
        }catch(err){
            dispatch(setError(err.response?.data?.message || "Registration Failed"))
        }finally{
            dispatch(setLoading(false))
        }

    }

    async function handleLogin({email,password}){
        try{
            dispatch(setLoading(true))
            const data=await login({email,password})
            dispatch(setUser(data.user))
        }catch(err){
            dispatch(setError(err.response?.data?.message || "Login Failed"))
        }finally{
            dispatch(setLoading(false))
        }
    }

    
    async function handleGetMe(){
        try{
            dispatch(setLoading(true))
            const data=await getMe()
            dispatch(setUser(data.user))
        }catch(err){
            dispatch(setError(err.response?.data?.message || "Failed to fetch data"))
        }finally{
            dispatch(setLoading(false))
        }
    }

    return {
        handleRegister,
        handleLogin,
        handleGetMe
    }
}
