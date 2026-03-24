import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const UPCOMING_EVENTS = [
  {
    id: 1,
    title: "Annual Community Iftar",
    date: "Saturday, 15th Ramadan",
    time: "6:00 PM - 9:00 PM",
    location: "Main Hall, Sadakat Centre",
    description: "Join us for our annual community Iftar. Break your fast with fellow community members. Food will be provided, but you are welcome to bring a dish to share.",
    image: "https://images.unsplash.com/photo-1541535881962-3bb380b08458?q=80&w=800&auto=format&fit=crop",
    category: "Community"
  },
  {
    id: 2,
    title: "Youth Halaqah: Navigating Modern Challenges",
    date: "Every Friday",
    time: "After Maghrib",
    location: "Youth Lounge",
    description: "A weekly discussion circle for youth aged 14-25. We tackle contemporary issues facing young Muslims in the West, providing guidance from the Qur'an and Sunnah.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop",
    category: "Youth"
  },
  {
    id: 3,
    title: "Tafseer of Surah Al-Kahf",
    date: "Sunday, 23rd Oct",
    time: "10:00 AM - 12:00 PM",
    location: "Prayer Hall",
    description: "An in-depth study of Surah Al-Kahf with Sheikh Abdullah. Understanding the stories, lessons, and relevance to our daily lives.",
    image: "https://images.unsplash.com/photo-1609599006353-e629aaab31ce?q=80&w=800&auto=format&fit=crop",
    category: "Education"
  }
];

export default function Events() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">Upcoming Events</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          Join our vibrant community gatherings, lectures, and special programs.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          {['All Events', 'Community', 'Education', 'Youth', 'Sisters'].map((filter) => (
            <button key={filter} className={`px-6 py-2 rounded-full font-medium transition-colors ${filter === 'All Events' ? 'bg-mosque-green text-white' : 'bg-white text-gray-600 hover:bg-mosque-green/10 border border-gray-200'}`}>
              {filter}
            </button>
          ))}
        </div>

        {/* Events List */}
        <div className="space-y-8">
          {UPCOMING_EVENTS.map((event) => (
            <div key={event.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row group hover:shadow-lg transition-all">
              <div className="md:w-1/3 relative overflow-hidden h-64 md:h-auto">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-mosque-gold text-mosque-green px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {event.category}
                </div>
              </div>
              <div className="p-8 md:w-2/3 flex flex-col justify-center">
                <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4 group-hover:text-mosque-green transition-colors">{event.title}</h2>
                
                <div className="flex flex-wrap gap-6 mb-6">
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <Calendar className="w-5 h-5 text-mosque-green" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <Clock className="w-5 h-5 text-mosque-green" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 font-medium">
                    <MapPin className="w-5 h-5 text-mosque-green" />
                    {event.location}
                  </div>
                </div>
                
                <p className="text-gray-600 leading-relaxed mb-8">
                  {event.description}
                </p>
                
                <div className="mt-auto">
                  <button className="inline-flex items-center gap-2 text-mosque-green font-bold hover:text-mosque-green-light transition-colors border-b-2 border-mosque-green pb-1">
                    Register Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
