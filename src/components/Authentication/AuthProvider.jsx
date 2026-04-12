import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import React,{createContext, useEffect, useState,} from 'react';
import { auth } from '../../../firebase.config';
import axios from 'axios';
export const AuthContext=createContext(null)
const AuthProvider = ({children}) => {
    const [user,setuser]=useState([])
    const [loading,setloading]=useState(true)
    const register=(email,password)=>{
            setloading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const login=(email,password)=>{
        setloading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const logout=()=>{
        return signOut(auth)
    }
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,currentUser=>{
            console.log(currentUser)
             setuser(currentUser)
             setloading(false)
           if(currentUser?.email){
          const User={email:currentUser?.email}
          axios.post('https://products-server-ruby.vercel.app/jwt',User,{withCredentials:true})
          .then(res=>{
            console.log('logged in',res.data);
            
           
          })
           }
        })
        return ()=>{
     unsubscribe()
        } 
    },[])

    const authinfo={
        user,
        loading,
        register,
        login,
        logout
    }
    return (
     <AuthContext.Provider value={authinfo}>
        {children}
     </AuthContext.Provider>
    );
};

export default AuthProvider;