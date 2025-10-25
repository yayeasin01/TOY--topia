import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Swal from 'sweetalert2';
export default function ToyDetails(){
  const { id } = useParams();
  const [toy, setToy] = useState(null);
  useEffect(()=>{
    fetch('/toys.json').then(r=>r.json()).then(data => {
      const found = data.find(t => String(t.toyId) === String(id));
      setToy(found);
    });
  }, [id]);
  const title = useMemo(() => (toy ? `ToyTopia | ${toy.toyName}` : 'ToyTopia | Toy'), [toy]);
  const handleSubmit = (e)=>{
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get('name');
    const email = form.get('email');
    Swal.fire({ icon: 'success', title: 'Request Sent', text: `${name}, we will contact at ${email}.` });
  };
  if(!toy){ return <div className="container mx-auto p-4">Loading...</div>;}
  return (
    <div className="container mx-auto p-4">
      <Helmet><title>{title}</title></Helmet>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-base-100 rounded-2xl shadow-xlsoft p-4">
          <img src={toy.pictureURL} alt={toy.toyName} className="w-full h-80 object-contain"/>
        </div>
        <div className="bg-base-100 rounded-2xl shadow-xlsoft p-6">
          <h2 className="text-3xl font-bold">{toy.toyName}</h2>
          <p className="text-sm">Seller: {toy.sellerName} ({toy.sellerEmail})</p>
          <p className="mt-2">{toy.description}</p>
          <div className="mt-2 flex gap-2 text-xs">
            <span className="badge badge-primary badge-outline">★ {toy.rating}</span>
            <span className="badge badge-secondary badge-outline">Qty {toy.availableQuantity}</span>
          </div>
          <p className="mt-2 font-semibold text-lg">Price: ${toy.price}</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-3 max-w-sm">
            <h4 className="font-semibold">Try Now</h4>
            <input name="name" required placeholder="Name" className="input input-bordered w-full"/>
            <input name="email" required type="email" placeholder="Email" className="input input-bordered w-full"/>
            <button className="btn btn-primary w-full">Try Now</button>
          </form>
        </div>
      </div>
    </div>
  );
}
