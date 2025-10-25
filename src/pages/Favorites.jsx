import { Helmet } from 'react-helmet-async';
export default function Favorites(){
  return (
    <div className="container mx-auto p-4">
      <Helmet><title>ToyTopia | Favorites</title></Helmet>
      <div className="bg-base-100 rounded-2xl shadow-xlsoft p-6">
        <h2 className="text-2xl font-bold mb-2">My Favorites</h2>
        <p className="text-sm opacity-70">Demo page: future saved items will appear here.</p>
      </div>
    </div>
  );
}
