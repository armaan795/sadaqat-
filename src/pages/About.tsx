import { Users, BookOpen, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">About Us</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          Discover our history, mission, and the people who make Sadakat Community Centre a home for all.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              At Sadakat Community Centre, our mission is to serve the religious, educational, and social needs of the Muslim community in the UK. We strive to foster a deeper understanding of Islam, promote unity, and contribute positively to the wider society.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              We believe in an inclusive approach, where everyone—regardless of their background or level of knowledge—feels welcome to learn, pray, and grow.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=600&auto=format&fit=crop" alt="Community" className="rounded-2xl shadow-lg w-full h-64 object-cover" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1564121211835-e88c852648ab?q=80&w=600&auto=format&fit=crop" alt="Mosque" className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-24">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-mosque-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Knowledge</h3>
              <p className="text-gray-600">Providing authentic Islamic education based on the Qur'an and Sunnah for all age groups.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-mosque-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Unity</h3>
              <p className="text-gray-600">Bringing people together to build a strong, supportive, and cohesive community.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-mosque-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-mosque-green" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">Service</h3>
              <p className="text-gray-600">Serving humanity through charitable initiatives, counselling, and social welfare programs.</p>
            </div>
          </div>
        </div>

        {/* Imam Introduction */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 bg-mosque-green p-12 flex flex-col justify-center text-white">
              <h2 className="font-serif text-4xl font-bold mb-2">Meet Our Imam</h2>
              <p className="text-mosque-gold text-lg font-medium mb-8">Sheikh Abdullah Rahman</p>
              <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Users className="w-12 h-12 text-mosque-gold" />
              </div>
            </div>
            <div className="md:col-span-3 p-12 flex flex-col justify-center">
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                Sheikh Abdullah has been serving the Sadakat Community Centre for over 10 years. He completed his Islamic studies at Al-Azhar University and holds a Master's degree in Islamic Jurisprudence.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                He is passionate about youth engagement, interfaith dialogue, and providing spiritual guidance to families. His Friday sermons are known for their relevance to contemporary issues faced by Muslims in the UK.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                "Our goal is to make the mosque a place of comfort, learning, and spiritual growth for every individual who walks through our doors."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
