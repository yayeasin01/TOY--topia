import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
import useAuth from '../hooks/useAuth';
import { useState } from 'react';
export default function Login(){
  const { loginEmail, loginGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email,setEmail] = useState('');
  const onSubmit = async (e)=>{
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = f.get('email');
    const password = f.get('password');
    try{
      await loginEmail(email, password);
      Swal.fire({ icon:'success', title:'Logged in!' });
      navigate(location.state?.from?.pathname || '/');
    }catch(err){ Swal.fire({ icon:'error', title:'Error', text: err.message }); }
  };
  return (
    <div className="container mx-auto p-4 max-w-md">
      <Helmet><title>ToyTopia | Login</title></Helmet>
      <div className="bg-base-100 rounded-2xl shadow-xlsoft p-6">
        <form onSubmit={onSubmit} className="space-y-3">
          <h2 className="text-2xl font-bold">Welcome Back</h2>
          <input name="email" type="email" placeholder="Email" className="input input-bordered w-full" required onChange={e=>setEmail(e.target.value)} />
          <input name="password" type="password" placeholder="Password" className="input input-bordered w-full" required />
          <button className="btn btn-primary w-full">Login</button>
          <button type="button" onClick={loginGoogle} className="btn btn-outline w-full">Continue with Google</button>
          <div className="text-sm flex justify-between">
            <Link to="/register" className="link">Create account</Link>
            <Link to="/forgot" state={{ email }} className="link">Forgot password?</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
