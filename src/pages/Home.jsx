import { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import Slider from '../components/Slider';
import ToyCard from '../components/ToyCard';
import { Helmet } from 'react-helmet-async';
export default function Home(){
  const [toys, setToys] = useState([]);
  useEffect(()=>{ fetch('/toys.json').then(r=>r.json()).then(setToys); },[]);
  return (
    <div className="container mx-auto px-3">
      <Helmet><title>ToyTopia | Home</title></Helmet>
      <div className="my-6"><Hero/></div>
      <Slider/>
      <section id="popular" className="my-10">
        <h2 className="text-2xl font-bold mb-4">Popular Toys</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {toys.map(t => <ToyCard key={t.toyId} toy={t} />)}
        </div>
      </section>
      <section className="my-10 bg-base-100 p-6 rounded-2xl shadow-xlsoft">
        <h3 className="text-xl font-semibold mb-2">Shop by Category</h3>
        <div className="flex flex-wrap gap-2">
          {['Building Blocks','Vehicles','Dolls','STEM','Outdoors','Plush'].map(c => (
            <span key={c} className="badge badge-lg">{c}</span>
          ))}
        </div>
      </section>
      <section className="my-10">
        <h3 className="text-xl font-semibold mb-2">Why support local toy sellers?</h3>
        <ul className="list-disc ml-5 text-sm space-y-1">
          <li>Unique, handmade toys you won’t find in big stores.</li>
          <li>Boosts neighborhood economy and creators.</li>
          <li>Eco-friendly, often small-batch production.</li>
        </ul>
      </section>
    </div>
  );
}
