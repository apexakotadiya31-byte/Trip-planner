import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, Compass } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Safe way to get the initial: 
  // It checks if user exists, then user.name, then grabs charAt(0)
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <PlaneTakeoff className="h-8 w-8 text-blue-600 group-hover:text-blue-700 transition" />
              <span className="font-bold text-xl text-gray-900 tracking-tight">ITINERAA</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-6">
            <Link to="/explore" className="flex items-center gap-1 text-gray-600 hover:text-blue-600 font-medium transition">
              <Compass className="h-5 w-5" /> Explore
            </Link>

            {user ? (
              <>
                <Link to="/create-itinerary" className="text-gray-600 hover:text-blue-600 font-medium transition">
                  Create Trip
                </Link>
                <Link to="/my-trips" className="text-gray-600 hover:text-blue-600 font-medium transition">
                  My Trips
                </Link>
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                      {/* Using the safe variable we created above */}
                      {userInitial}
                    </div>
                  </div>
                  <button onClick={handleLogout} className="text-sm text-red-600 hover:text-red-700 font-medium transition">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
                <Link to="/login" className="text-gray-600 hover:text-gray-900 font-medium transition">Log in</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition shadow-md shadow-blue-500/20">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;