import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
import useAuth from '../hooks/useAuth';
import { useState } from 'react';
const passOK = (p)=> /[A-Z]/.test(p) && /[a-z]/.test(p) && p.length>=6;
export default function Register(){
  const { registerEmail, updateUser, loginGoogle } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const onSubmit = async (e)=>{
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = f.get('name');
    const email = f.get('email');
    const photoURL = f.get('photoURL');
    const password = f.get('password');
    if(!passOK(password)){
      return Swal.fire({ icon:'error', title:'Weak password', text:'Min 6 chars, 1 uppercase, 1 lowercase' });
    }
    try{
      await registerEmail(email, password);
      await updateUser({ displayName: name, photoURL });
      Swal.fire({ icon:'success', title:'Registered!' });
      navigate('/');
    }catch(err){ Swal.fire({ icon:'error', title:'Error', text: err.message }); }
  };
  return (
    <div className="container mx-auto p-4 max-w-md">
      <Helmet><title>ToyTopia | Register</title></Helmet>
      <div className="bg-base-100 rounded-2xl shadow-xlsoft p-6">
        <form onSubmit={onSubmit} className="space-y-3">
          <h2 className="text-2xl font-bold">Create Account</h2>
          <input name="name" placeholder="Name" className="input input-bordered w-full" required />
          <input name="email" type="email" placeholder="Email" className="input input-bordered w-full" required />
          <input name="photoURL" placeholder="Photo URL" className="input input-bordered w-full" />
          <div className="relative">
            <input name="password" type={show? 'text':'password'} placeholder="Password" className="input input-bordered w-full" required />
            <button type="button" onClick={()=>setShow(s=>!s)} className="absolute right-3 top-3 text-sm">{show? 'Hide':'Show'}</button>
          </div>
          <button className="btn btn-primary w-full">Register</button>
          <button type="button" onClick={loginGoogle} className="btn btn-outline w-full">Continue with Google</button>
          <p className="text-sm">Already have an account? <Link to="/login" className="link">Login</Link></p>
        </form>
      </div>
    </div>
  );
}
