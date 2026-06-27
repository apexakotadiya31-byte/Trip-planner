require('dotenv').config();
const mongoose = require('mongoose');
const Itinerary = require('./models/Itinerary');

const seedData = [
  {
    title: "The Golden Triangle",
    description: "Experience the vibrant culture of India by exploring the historical sights of Delhi, witnessing the majestic Taj Mahal in Agra, and immersing in the royal heritage of Jaipur.",
    category: "general",
    location: "Delhi, India",
    budget: "$$",
    isPredefined: true,
    days: [
      {
        dayNumber: 1,
        activities: [
          { time: "09:00 AM", title: "Arrival in Delhi", description: "Arrive at New Delhi airport and check-in to your hotel.", location: "Delhi" },
          { time: "02:00 PM", title: "Explore Old Delhi", description: "Visit the Red Fort and enjoy a rickshaw ride in Chandni Chowk.", location: "Delhi" },
        ]
      },
      {
        dayNumber: 2,
        activities: [
          { time: "08:00 AM", title: "Drive to Agra", description: "Head out early for Agra via the Yamuna Expressway.", location: "Agra" },
          { time: "03:00 PM", title: "Taj Mahal View", description: "Experience the magnificent Taj Mahal during sunset.", location: "Taj Mahal, Agra" },
        ]
      },
      {
        dayNumber: 3,
        activities: [
          { time: "10:00 AM", title: "Agra Fort", description: "Explore the historical Agra Fort.", location: "Agra Fort" },
          { time: "02:00 PM", title: "Drive to Jaipur", description: "Head to the Pink City of India.", location: "Jaipur" },
        ]
      }
    ]
  },
  {
    title: "Kerala Backwaters & Tea Estates",
    description: "A serene getaway through the lush green tea gardens of Munnar and the tranquil backwaters of Alleppey in God's own country.",
    category: "family",
    location: "Kerala, India",
    budget: "$$$",
    isPredefined: true,
    days: [
      {
        dayNumber: 1,
        activities: [
          { time: "11:00 AM", title: "Munnar Tea Gardens", description: "Walk through the sprawling tea estates and visit the tea museum.", location: "Munnar" }
        ]
      },
      {
        dayNumber: 2,
        activities: [
          { time: "12:00 PM", title: "Houseboat Check-in", description: "Board a traditional house boat for an overnight cruise.", location: "Alleppey" }
        ]
      }
    ]
  },
  {
    title: "Goa Beach Carnival",
    description: "Relax, surf, and enjoy the nightlife with this perfect blend of beach hopping and historical site visits in Goa.",
    category: "luxury",
    location: "Goa, India",
    budget: "$$",
    isPredefined: true,
    days: [
      {
        dayNumber: 1,
        activities: [
          { time: "10:00 AM", title: "North Goa Beaches", description: "Start your day at Baga and Calangute beach.", location: "Baga Beach" },
          { time: "08:00 PM", title: "Tito's Lane", description: "Enjoy the vibrant nightlife and food.", location: "Baga" }
        ]
      },
      {
        dayNumber: 2,
        activities: [
          { time: "11:00 AM", title: "South Goa Tour", description: "Visit the peaceful Palolem beach.", location: "Palolem" },
          { time: "05:00 PM", title: "Sunset Cruise", description: "Take a beautiful sunset cruise on the Mandovi river.", location: "Panjim" }
        ]
      }
    ]
  },
  {
    title: "Himalayan Trekking Safari",
    description: "An adrenaline-pumping adventure through the Spiti Valley, camping under the stars, and exploring ancient monasteries.",
    category: "adventure",
    location: "Himachal Pradesh, India",
    budget: "$",
    isPredefined: true,
    days: [
      {
        dayNumber: 1,
        activities: [
          { time: "07:00 AM", title: "Depart Manali", description: "Start the scenic drive towards Rohtang Pass and Kaza.", location: "Manali" },
          { time: "04:00 PM", title: "Chandratal Lake", description: "Camp near the mesmerizing crescent-shaped lake.", location: "Chandratal" }
        ]
      },
      {
        dayNumber: 2,
        activities: [
          { time: "09:00 AM", title: "Key Monastery", description: "Visit the iconic Tibetan Buddhist monastery.", location: "Spiti Valley" }
        ]
      }
    ]
  }
];

const seedDB = async () => {
  const uri = process.env.MONGODB_URI;
  const connectionString = uri && !uri.includes('<REPLACE') ? uri : 'mongodb://127.0.0.1:27017/trip_planner';

  try {
    await mongoose.connect(connectionString);
    console.log('MongoDB successfully connected for Seeding');
    
    // Clear existing itineraries that are predefined
    await Itinerary.deleteMany({ isPredefined: true });
    
    // Insert new ones
    await Itinerary.insertMany(seedData);
    console.log('Database seeded with Indian itineraries!');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding DB:', error);
    process.exit(1);
  }
};

seedDB();
