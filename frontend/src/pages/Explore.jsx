import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import Link
import { Search, MapPin, Clock, CircleDollarSign, Bookmark } from 'lucide-react';

const Explore = () => {
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchItineraries();
  }, [search, category]);

  const fetchItineraries = async () => {
    try {
      setLoading(true);
      let query = `${import.meta.env.VITE_API_URL}/itineraries?`;
      if (search) query += `location=${search}&`;
      if (category) query += `category=${category}&`;
      
      const { data } = await axios.get(query);
      setItineraries(data);
    } catch (error) {
      console.error('Error fetching itineraries', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (id) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      if(!userInfo) return alert("Please login first to save trips!");
      
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/itineraries/${id}/save`, {}, {
        headers: { Authorization: `Bearer ${userInfo.token}` }
      });
      alert(data.message);
    } catch (error) {
      console.error(error);
      alert("Failed to save trip");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Explore Trips</h1>
          <p className="text-lg text-gray-600">Find the perfect itinerary for your next journey.</p>
        </div>
        
        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by location..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-4 py-2 w-full md:w-64 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
          >
            <option value="">All Categories</option>
            <option value="adventure">Adventure</option>
            <option value="family">Family</option>
            <option value="budget">Budget</option>
            <option value="luxury">Luxury</option>
            <option value="general">General</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : itineraries.length === 0 ? (
        <div className="text-center py-24 bg-gray-50 rounded-2xl border border-gray-100">
          <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No itineraries found</h3>
          <p className="text-gray-500">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {itineraries.map((itinerary) => (
             <div key={itinerary._id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="h-48 bg-gray-200 relative overflow-hidden">
                <img 
                  src={`https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop`} 
                  alt={itinerary.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 capitalize">
                  {itinerary.category || 'General'}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{itinerary.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{itinerary.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" /> {itinerary.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" /> {itinerary.days?.length || 0} Days
                  </div>
                  {itinerary.budget && (
                     <div className="flex items-center gap-1">
                       <CircleDollarSign className="h-4 w-4" /> {itinerary.budget}
                     </div>
                  )}
                </div>
                
                <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                  <span className="text-sm font-medium text-gray-700">By {itinerary.creator?.name || 'Community'}</span>
                  <div className="flex gap-3">
                    <button onClick={() => handleSave(itinerary._id)} className="text-gray-400 hover:text-blue-600 transition">
                      <Bookmark className="h-5 w-5" />
                    </button>
                    {/* UPDATED LINK */}
                    <Link 
                      to={`/itinerary/${itinerary._id}`} 
                      className="text-blue-600 hover:text-blue-700 text-sm font-semibold transition"
                    >
                      Details &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;