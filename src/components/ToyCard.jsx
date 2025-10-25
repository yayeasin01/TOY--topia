import { Link } from 'react-router-dom';
export default function ToyCard({ toy }){
  return (
    <div className="card bg-base-100 shadow-xlsoft card-hover">
      <figure className="p-4"><img src={toy.pictureURL} alt={toy.toyName} className="h-40 object-contain"/></figure>
      <div className="card-body">
        <h3 className="card-title">{toy.toyName}</h3>
        <div className="flex gap-2 text-xs">
          <span className="badge badge-primary badge-outline">★ {toy.rating}</span>
          <span className="badge badge-secondary badge-outline">Qty {toy.availableQuantity}</span>
        </div>
        <p className="font-semibold mt-1">${toy.price}</p>
        <div className="card-actions justify-end">
          <Link to={`/toy/${toy.toyId}`} className="btn btn-primary btn-sm">View More</Link>
        </div>
      </div>
    </div>
  );
}
