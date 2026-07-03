import { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Clock, Plus, Trash2, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyTrips = () => {
  const [createdTrips, setCreatedTrips] = useState([]);
  const [savedTrips, setSavedTrips] = useState([]);
  const [activeTab, setActiveTab] = useState('created'); // 'created' or 'saved'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTripsData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const storedData = localStorage.getItem('userInfo');
      if (!storedData) {
        setError('Please log in to view your dashboard panels.');
        setLoading(false);
        return;
      }

      const parsedData = JSON.parse(storedData);
      const token = parsedData?.token;

      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      // Concurrent fetch hitting your exact router endpoint paths
      const [createdRes, savedRes] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/itineraries/user/my-trips`, config),
        axios.get(`${import.meta.env.VITE_API_URL}/itineraries/user/saved-trips`, config)
      ]);

      setCreatedTrips(createdRes.data || []);
      setSavedTrips(savedRes.data || []);
    } catch (err) {
      console.error("Error syncing dashboard arrays:", err);
      setError(err.response?.data?.message || 'Failed to sync your trip dashboard registries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTripsData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        const parsedData = JSON.parse(localStorage.getItem('userInfo'));
        const token = parsedData?.token;

        await axios.delete(`${import.meta.env.VITE_API_URL}/itineraries/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Refresh our dataset
        fetchTripsData();
      } catch (error) {
        console.error("Error deleting trip:", error);
      }
    }
  };

  // Determine which list to show based on the active tab selection
  const visibleTrips = activeTab === 'created' ? createdTrips : savedTrips;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">My Trip Workspace</h1>
          <p className="text-lg text-gray-600">Track and manage your created timelines or bookmarked items.</p>
        </div>
        <Link to="/create-itinerary" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition flex items-center gap-2 shadow-lg shadow-blue-500/30">
          <Plus className="h-5 w-5" /> New Trip
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100 text-sm">
          {error}
        </div>
      )}

      {/* Tabs Layout Switcher */}
      <div className="flex border-b border-gray-200 mb-8 gap-8">
        <button
          onClick={() => setActiveTab('created')}
          className={`pb-4 text-lg font-bold transition-all relative ${
            activeTab === 'created' 
              ? 'text-blue-600 border-b-2 border-blue-600' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Created by Me ({createdTrips.length})
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`pb-4 text-lg font-bold transition-all relative ${
            activeTab === 'saved' 
              ? 'text-blue-600 border-b-2 border-blue-600' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Saved Bookmarks ({savedTrips.length})
        </button>
      </div>

      {/* Conditional Content Fallback View */}
      {visibleTrips.length === 0 ? (
        <div className="text-center py-24 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col items-center">
          {activeTab === 'created' ? (
            <MapPin className="h-16 w-16 text-gray-300 mb-4" />
          ) : (
            <Bookmark className="h-16 w-16 text-gray-300 mb-4" />
          )}
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {activeTab === 'created' ? 'No custom itineraries yet' : 'No bookmarked items yet'}
          </h3>
          <p className="text-gray-500 mb-6">
            {activeTab === 'created' ? 'Start designing your customized routes.' : 'Explore shared plans and bookmark elements.'}
          </p>
          {activeTab === 'created' && (
            <Link to="/create-itinerary" className="text-blue-600 font-semibold hover:underline">
              Create an itinerary &rarr;
            </Link>
          )}
        </div>
      ) : (
        /* Trips Grid Container */
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleTrips.map((itinerary) => (
            <div key={itinerary._id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{itinerary.title}</h3>
                  {activeTab === 'created' && (
                    <button onClick={() => handleDelete(itinerary._id)} className="text-gray-400 hover:text-red-500 transition">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{itinerary.description}</p>
                
                <div className="flex flex-col gap-2 text-sm text-gray-500 mb-6 bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gray-400" /> <span className="font-medium text-gray-700">{itinerary.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-400" /> <span>{itinerary.days?.length || 0} Days Planned</span>
                  </div>
                </div>
                
                <Link to={`/itinerary/${itinerary._id}`} className="block text-center w-full py-2 bg-blue-50 text-blue-600 rounded-lg font-semibold hover:bg-blue-100 transition">
                  View Full Timeline
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTrips;