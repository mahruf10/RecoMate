import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from './Authentication/AuthProvider';
import Swal from 'sweetalert2';

const Navbar = () => {
  const {user,logout}=useContext(AuthContext)
const links = [
  <NavLink 
    key="home" 
    to="/" 
    
  >
    Home
  </NavLink>,

  <NavLink 
    key="queries" 
    to="/queries" 
    className={({ isActive }) => isActive ? "active-link" : ""}
  >
    Queries
  </NavLink>

];

const handlelogout=()=>{
 logout()
 .then(()=>{
  Swal.fire({
  title: "User Logged Out",
  showClass: {
    popup: `
      animate__animated
      animate__fadeInUp
      animate__faster
    `
  },
  hideClass: {
    popup: `
      animate__animated
      animate__fadeOutDown
      animate__faster
    `
  }
});

 })
}
      const activeClass =
    "text-pink-500 font-semibold border-b-2 border-pink-500";
    
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm w-11/12 mx-auto">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
    
  <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/">Home</NavLink>
  <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/queries">Queries</NavLink>

  {user && (
    <>
      <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/recom_me">Recommendations For Me</NavLink>
      <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/myQueries">My Queries</NavLink>
      <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/myrecom">My Recommendations</NavLink>
    </>
  )}

</ul>

    </div>
    <a className="btn btn-ghost text-xl">RecoMate</a>
  </div>
  <div className="navbar-center hidden lg:flex ">
    <ul className="menu menu-horizontal px-1 gap-5">
   
  <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/">Home</NavLink>
  <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/queries">Queries</NavLink>

  {user && (
    <>
      <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/recom_me">Recommendations For Me</NavLink>
      <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/myQueries">My Queries</NavLink>
      <NavLink className={({ isActive }) => isActive ? activeClass : ""} to="/myrecom">My Recommendations</NavLink>
    </>
  )}
    </ul>
  </div>
  <div className="navbar-end">
   {
    user ? <button onClick={handlelogout} className="btn">Logout</button>: 
    <NavLink to={'/login'}> <button className="btn">Login </button> </NavLink>
   }
  
  </div>
</div>
        </div>
    );
};

export default Navbar;