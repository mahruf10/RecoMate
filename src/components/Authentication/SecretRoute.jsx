import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router-dom';
const SecretRoute = ({children}) => {
    const {user,loading}=useContext(AuthContext)
    const location=useLocation()
    console.log(location);
    if(loading){
        return <p>Wait a minute </p>
    }
    if(user){
        return children;
    }
    return (
     <Navigate to='/login' state={location}></Navigate>
    );
};

export default SecretRoute;