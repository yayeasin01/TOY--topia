import { Link } from 'react-router-dom';
export default function Hero(){
  return (
    <section className="relative overflow-hidden rounded-3xl bg-base-100 shadow-xlsoft p-6 md:p-10">
      <div className="absolute inset-0 hero-blob opacity-60"></div>
      <div className="relative grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Discover joyful <span className="text-primary">toys</span> from local sellers</h1>
          <p className="mt-3 opacity-80">Playful, safe and creative toys for every little dreamer.</p>
          <div className="mt-5 flex gap-3">
            <Link to="#popular" className="btn btn-primary">Shop Popular</Link>
            <Link to="/favorites" className="btn btn-outline">My Favorites</Link>
          </div>
        </div>
        <div className="flex justify-center">
          <img className="w-72 md:w-96 drop-shadow" src="https://i.ibb.co/YbG2gQ9/lego.png" alt="hero toy"/>
        </div>
      </div>
    </section>
  );
}
