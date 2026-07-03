import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateItinerary = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: 'general',
    budget: '$',
  });

  // State to manage the dynamic itinerary schedule timeline
  const [days, setDays] = useState([
    { 
      dayNumber: 1, 
      activities: [{ time: '', title: '', description: '', location: '' }] 
    }
  ]);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handle shifts for high-level textual parameters
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add a new day block to the timeline array
  const addDay = () => {
    setDays([
      ...days, 
      { 
        dayNumber: days.length + 1, 
        activities: [{ time: '', title: '', description: '', location: '' }] 
      }
    ]);
  };

  // Remove a day block completely from the timeline array
  const removeDay = (dayIndex) => {
    if (days.length === 1) return; // Always keep at least Day 1
    const updatedDays = days.filter((_, idx) => idx !== dayIndex);
    // Re-index remaining days sequentially
    const reIndexedDays = updatedDays.map((day, idx) => ({
      ...day,
      dayNumber: idx + 1
    }));
    setDays(reIndexedDays);
  };

  // Append an activity block container into a target day slot
  const addActivity = (dayIndex) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].activities.push({ time: '', title: '', description: '', location: '' });
    setDays(updatedDays);
  };

  // Remove an activity row inside a targeted day block
  const removeActivity = (dayIndex, activityIndex) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].activities.splice(activityIndex, 1);
    setDays(updatedDays);
  };

  // Synchronize inputs dynamically across specific nested activity slots
  const handleActivityChange = (dayIndex, activityIndex, field, value) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].activities[activityIndex][field] = value;
    setDays(updatedDays);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Safely fetch user session object from localStorage
      const storedData = localStorage.getItem('userInfo');
      
      if (!storedData) {
        setError('Session missing or expired. Please log out and log back in.');
        setLoading(false);
        return;
      }

      let token;
      try {
        // Parse the JSON string and extract the nested token value
        const parsedData = JSON.parse(storedData);
        token = parsedData?.token;
      } catch (parseError) {
        setError('Session storage configuration error. Please clean browser cache and log back in.');
        setLoading(false);
        return;
      }

      if (!token) {
        setError('Authorization token missing from your active session. Please log in again.');
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };

      // Package up state parameters alongside our structural timeline data schedule array
      const submissionPayload = {
        ...formData,
        days: days
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/itineraries`, submissionPayload, config);
      
      // Route over to your overview explorer upon successful persistence
      navigate('/explore');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save itinerary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Plan a New Trip</h1>
        <p className="text-gray-500 mb-8">Fill out the details to create your travel itinerary.</p>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Metadata Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Trip Title</label>
              <input 
                name="title" required value={formData.title} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="E.g., Goa Luxury Escapade"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea 
                name="description" rows="3" required value={formData.description} onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Describe your trip goals..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input 
                  name="location" required value={formData.location} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Goa, India"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="general">General</option>
                  <option value="adventure">Adventure</option>
                  <option value="spiritual">Spiritual</option>
                  <option value="luxury">Luxury</option>
                  <option value="family">Family</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
                <select name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="$">$ (Budget)</option>
                  <option value="$$">$$ (Moderate)</option>
                  <option value="$$$">$$$ (Luxury)</option>
                </select>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Dynamic Interactive Timeline Schedule Builder */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Itinerary Schedule</h2>
              <button 
                type="button" 
                onClick={addDay} 
                className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-100 transition"
              >
                + Add Day
              </button>
            </div>

            {days.map((day, dayIndex) => (
              <div key={dayIndex} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-gray-800 text-lg">Day {day.dayNumber}</h3>
                  <div className="flex items-center gap-4">
                    <button 
                      type="button" 
                      onClick={() => addActivity(dayIndex)} 
                      className="text-xs text-blue-600 font-bold hover:text-blue-700 transition"
                    >
                      + Add Activity
                    </button>
                    {days.length > 1 && (
                      <button 
                        type="button" 
                        onClick={() => removeDay(dayIndex)} 
                        className="text-xs text-red-500 font-semibold hover:text-red-600 transition"
                      >
                        Delete Day
                      </button>
                    )}
                  </div>
                </div>

                {day.activities.map((activity, activityIndex) => (
                  <div key={activityIndex} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4 relative">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Activity #{activityIndex + 1}</span>
                      {day.activities.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => removeActivity(dayIndex, activityIndex)} 
                          className="text-xs text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Time</label>
                        <input 
                          type="text" placeholder="e.g., 10:00 AM" required 
                          value={activity.time} 
                          onChange={(e) => handleActivityChange(dayIndex, activityIndex, 'time', e.target.value)} 
                          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 outline-none focus:border-blue-500" 
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-gray-600 mb-1">Activity Title</label>
                        <input 
                          type="text" placeholder="e.g., Visit Baga Beach" required 
                          value={activity.title} 
                          onChange={(e) => handleActivityChange(dayIndex, activityIndex, 'title', e.target.value)} 
                          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 outline-none focus:border-blue-500" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Landmark / Location</label>
                        <input 
                          type="text" placeholder="e.g., North Goa" required 
                          value={activity.location} 
                          onChange={(e) => handleActivityChange(dayIndex, activityIndex, 'location', e.target.value)} 
                          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 outline-none focus:border-blue-500" 
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-gray-600 mb-1">Short Description</label>
                        <input 
                          type="text" placeholder="e.g., Relaxing walk on the sandy shore..." required
                          value={activity.description} 
                          onChange={(e) => handleActivityChange(dayIndex, activityIndex, 'description', e.target.value)} 
                          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 outline-none focus:border-blue-500" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Submission Control */}
          <button 
            type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition shadow-lg disabled:bg-blue-400 shadow-blue-500/10"
          >
            {loading ? 'Creating...' : 'Create Itinerary'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateItinerary;