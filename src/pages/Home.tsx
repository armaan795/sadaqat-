import { Link } from "react-router-dom";
import { ArrowRight, Heart, Calendar, BookOpen, Users, Star, Clock } from "lucide-react";
import PrayerTimesWidget from "../components/PrayerTimesWidget";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Mosque Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-mosque-green/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-mosque-green via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <span className="text-mosque-gold font-medium tracking-wider uppercase text-sm mb-4 block">
            Welcome to
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Sadakat Community Centre
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            Serving the Community Through Faith, Unity, and Knowledge. A welcoming space for all to learn, pray, and grow together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/donations" 
              className="bg-mosque-gold hover:bg-mosque-gold-light text-mosque-green font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Heart className="w-5 h-5" />
              Donate Now
            </Link>
            <Link 
              to="/prayer-times" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 text-lg"
            >
              View Prayer Times
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions & Prayer Times */}
      <section className="relative z-20 -mt-20 px-4 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-20 lg:mt-0">
            <Link to="/donations" className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-mosque-green/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Heart className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Donate</h3>
              <p className="text-gray-600 mb-4 text-sm">Support our mosque and community initiatives.</p>
              <span className="text-mosque-gold font-medium flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                Give Sadaqah <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            
            <Link to="/events" className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-mosque-green/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Events</h3>
              <p className="text-gray-600 mb-4 text-sm">Join our upcoming community gatherings.</p>
              <span className="text-mosque-gold font-medium flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                View Calendar <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link to="/classes" className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-mosque-green/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Classes</h3>
              <p className="text-gray-600 mb-4 text-sm">Qur'an, Tajweed, and Islamic studies for all ages.</p>
              <span className="text-mosque-gold font-medium flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                Enroll Now <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link to="/services" className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all group border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-mosque-green/5 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">Services</h3>
              <p className="text-gray-600 mb-4 text-sm">Nikah, Janazah, Counselling, and more.</p>
              <span className="text-mosque-gold font-medium flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
          
          <div className="lg:col-span-1 lg:-mt-24">
            <PrayerTimesWidget />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=1000&auto=format&fit=crop" 
              alt="Community Gathering" 
              className="rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-mosque-gold p-8 rounded-2xl shadow-xl hidden md:block max-w-xs">
              <p className="font-serif text-xl text-mosque-green font-bold leading-tight">
                "The mosques of Allah are only to be maintained by those who believe in Allah and the Last Day."
              </p>
              <p className="text-mosque-green/80 text-sm mt-4 font-medium">- Surah At-Tawbah 9:18</p>
            </div>
          </div>
          <div>
            <span className="text-mosque-gold font-bold tracking-wider uppercase text-sm mb-2 block">About Us</span>
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">A Beacon of Light in the Heart of the Community</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Sadakat Community Centre was established with a vision to create a vibrant, inclusive, and spiritually enriching environment for Muslims in the UK. We are more than just a place of worship; we are a hub for education, social welfare, and community cohesion.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our doors are open to everyone. Whether you are seeking knowledge, spiritual guidance, or simply a sense of belonging, you will find a welcoming family here at Sadakat.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-mosque-green font-semibold hover:text-mosque-green-light transition-colors border-b-2 border-mosque-green pb-1">
              Read Our Full Story <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-24 bg-mosque-green text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Heart className="w-12 h-12 text-mosque-gold mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Invest in Your Akhirah</h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            "Charity does not decrease wealth." Your generous donations help us maintain the house of Allah, run educational programs, and support those in need.
          </p>
          
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-3xl mx-auto text-gray-900">
            <h3 className="font-bold text-xl mb-6">Quick Donation</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {['£10', '£20', '£50', '£100'].map((amount) => (
                <button key={amount} className="border-2 border-gray-200 hover:border-mosque-green hover:bg-mosque-green/5 rounded-xl py-3 font-semibold text-lg transition-all">
                  {amount}
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="number" 
                placeholder="Custom Amount (£)" 
                className="flex-grow border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-mosque-green"
              />
              <Link to="/donations" className="bg-mosque-gold hover:bg-mosque-gold-light text-mosque-green font-bold px-8 py-3 rounded-xl transition-all whitespace-nowrap text-center">
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-mosque-sand">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-mosque-gold font-bold tracking-wider uppercase text-sm mb-2 block">Community</span>
              <h2 className="font-serif text-4xl font-bold text-gray-900">Upcoming Events</h2>
            </div>
            <Link to="/events" className="hidden sm:flex items-center gap-2 text-mosque-green font-semibold hover:text-mosque-green-light transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Weekly Tafseer Class", date: "Every Friday", time: "After Maghrib", image: "https://images.unsplash.com/photo-1609599006353-e629aaab31ce?q=80&w=800&auto=format&fit=crop" },
              { title: "Youth Halaqah", date: "Saturday, 15th Oct", time: "2:00 PM", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop" },
              { title: "Community Dinner", date: "Sunday, 23rd Oct", time: "6:30 PM", image: "https://images.unsplash.com/photo-1541535881962-3bb380b08458?q=80&w=800&auto=format&fit=crop" }
            ].map((event, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
                <div className="h-48 overflow-hidden relative">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-mosque-green">
                    {event.date}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                    <Clock className="w-4 h-4" /> {event.time}
                  </div>
                  <Link to="/events" className="text-mosque-green font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link to="/events" className="inline-flex items-center gap-2 text-mosque-green font-semibold hover:text-mosque-green-light transition-colors">
              View All Events <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-mosque-green mb-2">500+</div>
              <div className="text-gray-600 font-medium">Weekly Attendees</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-mosque-green mb-2">150</div>
              <div className="text-gray-600 font-medium">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-mosque-green mb-2">50+</div>
              <div className="text-gray-600 font-medium">Community Events</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif font-bold text-mosque-green mb-2">20</div>
              <div className="text-gray-600 font-medium">Years Serving</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-mosque-sand">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-mosque-gold font-bold tracking-wider uppercase text-sm mb-2 block">Testimonials</span>
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-12">What Our Community Says</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "A beautiful and peaceful environment. The Imam is very knowledgeable and the community is incredibly welcoming.", author: "Ahmed M." },
              { text: "My children love attending the weekend Qur'an classes. The teachers are patient and dedicated.", author: "Fatima S." },
              { text: "The community support during Ramadan was amazing. Truly a place that brings people together.", author: "Omar K." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
                <Star className="w-8 h-8 text-mosque-gold/20 absolute top-6 right-6 fill-current" />
                <p className="text-gray-600 italic mb-6 relative z-10">"{testimonial.text}"</p>
                <div className="font-bold text-gray-900">- {testimonial.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
