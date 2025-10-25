import useAuth from '../hooks/useAuth';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
import { useState } from 'react';
export default function MyProfile(){
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const onSubmit = async (e)=>{
    e.preventDefault();
    try{
      await updateUser({ displayName: name, photoURL });
      Swal.fire({ icon:'success', title:'Profile Updated' });
    }catch(err){ Swal.fire({ icon:'error', title:'Error', text: err.message }); }
  };
  return (
    <div className="container mx-auto p-4 max-w-xl">
      <Helmet><title>ToyTopia | My Profile</title></Helmet>
      <div className="bg-base-100 rounded-2xl shadow-xlsoft p-6">
        <div className="flex items-center gap-4">
          <img src={user?.photoURL || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFW3RRUZ80j2pDEM9ZAFyhL1RE65eAGuvftQ&s'} alt="me" className="w-16 h-16 rounded-full ring-2 ring-primary/40"/>
          <div>
            <h2 className="text-2xl font-bold">{user?.displayName || 'User'}</h2>
            <p className="text-sm">{user?.email}</p>
          </div>
        </div>
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <input value={name} onChange={(e)=>setName(e.target.value)} className="input input-bordered w-full" placeholder="Name" />
          <input value={photoURL} onChange={(e)=>setPhotoURL(e.target.value)} className="input input-bordered w-full" placeholder="Photo URL" />
          <button className="btn btn-primary">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
