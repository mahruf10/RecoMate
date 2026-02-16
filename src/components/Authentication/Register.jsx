import React, { useContext } from 'react';
import registerlottie from '../../assets/Login Leady.json';
import Lottie from 'lottie-react';
import { AuthContext } from './AuthProvider';
import { useNavigate } from 'react-router-dom';
import { updateProfile } from 'firebase/auth';

const Register = () => {
 const {register}=useContext(AuthContext)
 const Navigate=useNavigate()
 const handleSubmit = (e) => {
  e.preventDefault();

  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const password = form.password.value;
  const image = form.image.value;

  register(email, password)
    .then(result => {
      return updateProfile(result.user, {
        displayName: name,
        photoURL: image,
      });
    })
    .then(() => {
      Navigate('/login');  
    })
    .catch(err => console.log(err.message));
};


  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">

        <Lottie
          animationData={registerlottie}
          className="w-80"
        />

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <h1 className="text-5xl font-bold p-5">Register now!</h1>

          <div className="card-body">
            <form onSubmit={handleSubmit} className="fieldset">
              <label className="label">Name</label>
              <input name='name' type="text" className="input" placeholder="Name" />
              <label className="label">Profile Pic</label>
              <input name='image' type="url" className="input" placeholder="Photo URL" />

              <label className="label">Email</label>
              <input name='email' type="email" className="input" placeholder="Email" />

              <label className="label">Password</label>
              <input name='password' type="password" className="input" placeholder="Password" />

              <button className="btn btn-neutral mt-4">Register</button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;
