import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
export default function NotFound(){
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
      <Helmet><title>ToyTopia | 404</title></Helmet>
      <h1 className="text-5xl font-extrabold">404</h1>
      <p className="mt-2">Oops! Page not found.</p>
      <Link to="/" className="btn btn-primary mt-4">Go Home</Link>
    </div>
  );
}
