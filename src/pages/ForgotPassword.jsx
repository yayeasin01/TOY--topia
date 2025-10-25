import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
import useAuth from '../hooks/useAuth';
import { useState } from 'react';
export default function ForgotPassword(){
  const { resetPassword } = useAuth();
  const { state } = useLocation();
  const [email,setEmail] = useState(state?.email || '');
  const onSubmit = async (e)=>{
    e.preventDefault();
    try{
      await resetPassword(email);
      Swal.fire({ icon:'success', title:'Password reset email sent' });
      window.location.href = 'https://mail.google.com';
    }catch(err){ Swal.fire({ icon:'error', title:'Error', text: err.message }); }
  };
  return (
    <div className="container mx-auto p-4 max-w-md">
      <Helmet><title>ToyTopia | Reset Password</title></Helmet>
      <div className="bg-base-100 rounded-2xl shadow-xlsoft p-6">
        <form onSubmit={onSubmit} className="space-y-3">
          <h2 className="text-2xl font-bold">Reset Password</h2>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="input input-bordered w-full" required />
          <button className="btn btn-primary w-full">Send Reset Link</button>
        </form>
      </div>
    </div>
  );
}
