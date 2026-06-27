import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Explore from './pages/Explore';
import Login from './pages/Login';
import Register from './pages/Register';
import MyTrips from './pages/MyTrips';
import CreateItinerary from './pages/CreateItinerary';
import ItineraryDetails from './pages/ItineraryDetails'; // Ensure this is imported

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Navbar />
          
          <main className="flex-grow pt-16">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* ROUTE FOR DETAILS PAGE */}
              <Route path="/itinerary/:id" element={<ItineraryDetails />} />

              {/* Protected Routes */}
              <Route 
                path="/my-trips" 
                element={
                  <ProtectedRoute>
                    <MyTrips />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/create-itinerary" 
                element={
                  <ProtectedRoute>
                    <CreateItinerary />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/edit-itinerary/:id" 
                element={
                  <ProtectedRoute>
                    <CreateItinerary />
                  </ProtectedRoute>
                } 
              />
              
              {/* Catch-all - MUST BE LAST */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;