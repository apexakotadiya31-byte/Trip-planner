import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Clock, CircleDollarSign, Calendar, Navigation, ArrowLeft } from 'lucide-react';

const ItineraryDetails = () => {
  const { id } = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItinerary();
  }, [id]);

  const fetchItinerary = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/itineraries/${id}`);
      setItinerary(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load itinerary. It may have been deleted or does not exist.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-amber-600"></div>
      </div>
    );
  }

  if (error || !itinerary) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">{error || 'Itinerary not found'}</h2>
        <Link to="/explore" className="text-amber-600 font-semibold hover:underline flex items-center justify-center gap-2">
          <ArrowLeft className="h-5 w-5" /> Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="relative h-64 md:h-96 bg-gray-200">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&h=800&fit=crop" 
          alt={itinerary.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-6 left-6">
          <Link to="/explore" className="bg-white/20 hover:bg-white/40 backdrop-blur-md text-white px-4 py-2 rounded-full font-medium transition flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
            <div className="max-w-5xl mx-auto">
              <span className="inline-block bg-amber-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                {itinerary.category || 'General'}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{itinerary.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm md:text-base font-medium opacity-90">
                <div className="flex items-center gap-2"><MapPin className="h-5 w-5" /> {itinerary.location}</div>
                <div className="flex items-center gap-2"><Clock className="h-5 w-5" /> {itinerary.days?.length || 0} Days</div>
                {itinerary.budget && <div className="flex items-center gap-2"><CircleDollarSign className="h-5 w-5" /> {itinerary.budget}</div>}
              </div>
            </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Trip</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{itinerary.description}</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Calendar className="h-6 w-6 text-amber-600" /> Itinerary Schedule
              </h2>
              {!itinerary.days || itinerary.days.length === 0 ? (
                <p className="text-gray-500 italic">No daily schedule provided for this trip.</p>
              ) : (
                <div className="space-y-8 relative">
                   <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gray-100 hidden md:block"></div>
                   {itinerary.days.map((day, idx) => (
                      <div key={idx} className="relative z-10 md:pl-16">
                         <div className="absolute left-[15px] top-0 h-6 w-6 rounded-full border-4 border-white bg-amber-600 shadow-sm hidden md:block"></div>
                         <h3 className="text-xl font-bold text-gray-900 mb-4 md:-mt-1 flex items-center gap-2">
                             <div className="bg-amber-100 text-amber-700 h-8 w-8 rounded-full flex items-center justify-center text-sm mr-2 md:hidden">D{day.dayNumber || idx + 1}</div>
                             Day {day.dayNumber || idx + 1}
                         </h3>
                         <div className="space-y-4">
                           {day.activities && day.activities.length > 0 ? (
                             day.activities.map((activity, actIdx) => (
                               <div key={actIdx} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 hover:border-amber-200 transition-colors">
                                  <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-gray-800 text-lg">{activity.title}</h4>
                                    {activity.time && <span className="text-sm font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-md">{activity.time}</span>}
                                  </div>
                                  {activity.location && (
                                     <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                                       <Navigation className="h-4 w-4" /> {activity.location}
                                     </div>
                                  )}
                                  <p className="text-gray-600 text-sm leading-relaxed">{activity.description}</p>
                               </div>
                             ))
                           ) : (
                             <p className="text-gray-400 text-sm italic">No activities planned for this day.</p>
                           )}
                         </div>
                      </div>
                   ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-4">Trip Summary</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-sm">Destination</span>
                   <span className="font-semibold text-gray-800">{itinerary.location}</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-sm">Duration</span>
                   <span className="font-semibold text-gray-800">{itinerary.days?.length || 0} Days</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-sm">Style</span>
                   <span className="font-semibold text-gray-800 capitalize">{itinerary.category || 'General'}</span>
                 </div>
                 <div className="flex justify-between items-center">
                   <span className="text-gray-500 text-sm">Est. Budget</span>
                   <span className="font-semibold text-gray-800">{itinerary.budget || 'N/A'}</span>
                 </div>
                 <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                   <span className="text-gray-500 text-sm">Curated By</span>
                   <span className="font-bold text-gray-900">{itinerary.creator?.name || 'Community'}</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDetails;