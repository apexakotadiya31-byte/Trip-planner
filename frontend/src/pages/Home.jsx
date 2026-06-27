import { Link } from 'react-router-dom';
import { ArrowRight, Map, Calendar, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=2021&q=80" 
            alt="Travel background" 
            className="w-full h-full object-cover opacity-50 mix-blend-overlay"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Discover Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Great Adventure</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Plan, customize, and share your perfect itineraries with TripPlanner. 
            The world is waiting for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/explore" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
              Explore Trips <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/create-itinerary" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition flex items-center justify-center">
              Plan a new Trip
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why TripPlanner?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to organize your travels in one place.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300">
              <div className="h-14 w-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                <Map className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Pre-made Guides</h3>
              <p className="text-gray-600">Access hundreds of predefined itineraries for popular destinations globally.</p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300">
              <div className="h-14 w-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
                <Calendar className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Timelines</h3>
              <p className="text-gray-600">Break down your trips day-by-day and hour-by-hour perfectly.</p>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300">
              <div className="h-14 w-14 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600 mb-6">
                <Heart className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Save & Share</h3>
              <p className="text-gray-600">Bookmark your favorite trips and share your own masterpieces with others.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
