import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
export default function Navbar(){
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async ()=>{ try{ await logout(); navigate('/'); }catch(e){} };
  return (
    <div className="sticky top-0 z-50 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 backdrop-blur border-b">
      <div className="navbar container mx-auto">
        <div className="flex-1">
          <Link to="/" className="text-2xl font-extrabold">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">ToyTopia</span>
          </Link>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal gap-2">
            <li><NavLink to="/" className={({isActive})=> isActive? 'active text-primary':''}>Home</NavLink></li>
            <li><NavLink to="/my-profile" className={({isActive})=> isActive? 'active text-primary':''}>My Profile</NavLink></li>
            <li><NavLink to="/favorites" className={({isActive})=> isActive? 'active text-primary':''}>Favorites</NavLink></li>
          </ul>
          <div className="ml-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="tooltip tooltip-bottom" data-tip={user.displayName || user.email}>
                  <img src={user.photoURL || 'https://i.ibb.co/2KpB3tT/user.png'} alt="user" className="w-9 h-9 rounded-full ring-2 ring-primary/40"/>
                </div>
                <button onClick={handleLogout} className="btn btn-sm btn-primary">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="btn btn-sm btn-secondary">Login</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
