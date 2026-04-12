import React, { useContext } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import loginanimation from "../../assets/login.json";
import Lottie from 'lottie-react';
import { AuthContext } from './AuthProvider';
import Swal from 'sweetalert2';

const Login = () => {
  const Navigate=useNavigate()
  const {login}=useContext(AuthContext)
  const location=useLocation()
  const from=location?.state.pathname || '/'
  console.log(from)
  const handleform=(e)=>{
    e.preventDefault()
    const form=e.target 
    const email=form.email.value 
    const password=form.password.value 
    login(email,password)
    .then(result=>{console.log(result.user)
      Swal.fire({
  title: "Successfully Login!",
  icon: "success",
  draggable: true
});
      Navigate(from)
    })
    .catch(error=>console.log(error.message))


  }
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
  <Lottie className='w-96' animationData={loginanimation}> </Lottie>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
         <h1 className="text-5xl font-bold p-5">Login now!</h1>
        <form onSubmit={handleform} className="fieldset">
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <p>Do you have an Account? <NavLink to={'/register'}><span className='underline hover:text-blue-300'>Register</span></NavLink></p>
        </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Login;