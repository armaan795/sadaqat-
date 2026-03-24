import { HeartHandshake, FileText, PhoneCall, Users, ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">Community Services</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          Providing essential religious and social services to support our community through all stages of life.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Nikah */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                <HeartHandshake className="w-7 h-7 text-mosque-green" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-gray-900">Nikah (Marriage)</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              We offer Islamic marriage ceremonies conducted by our Imam. The service includes pre-marital advice, the Nikah ceremony, and the issuance of an Islamic marriage certificate.
            </p>
            <ul className="space-y-3 mb-8 text-gray-700 font-medium">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Both parties must be present</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Two adult Muslim male witnesses required</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Wali (guardian) for the bride must be present</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Photo ID required for all parties</li>
            </ul>
            <button className="mt-auto inline-flex items-center gap-2 text-mosque-green font-bold hover:text-mosque-green-light transition-colors border-b-2 border-mosque-green pb-1 self-start">
              Book a Nikah <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Janazah */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                <Users className="w-7 h-7 text-mosque-green" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-gray-900">Janazah (Funeral)</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              In times of bereavement, we provide full support including washing (Ghusl), shrouding (Kafan), funeral prayer (Salatul Janazah), and assistance with burial arrangements.
            </p>
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-xl">
              <p className="text-red-800 font-semibold mb-1">Emergency Contact</p>
              <p className="text-red-700">For immediate funeral assistance, please call our 24/7 dedicated line: <br/><span className="font-bold text-lg">07700 900 123</span></p>
            </div>
            <button className="mt-auto inline-flex items-center gap-2 text-mosque-green font-bold hover:text-mosque-green-light transition-colors border-b-2 border-mosque-green pb-1 self-start">
              Learn More <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Counselling */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                <PhoneCall className="w-7 h-7 text-mosque-green" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-gray-900">Counselling</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Confidential Islamic counselling services for individuals, couples, and families. Our Imam provides guidance based on Islamic principles to help navigate personal, marital, or spiritual challenges.
            </p>
            <ul className="space-y-3 mb-8 text-gray-700 font-medium">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Marital Dispute Resolution</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Youth Guidance & Mentorship</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Spiritual Advice (Fatwa)</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-mosque-gold" /> Bereavement Support</li>
            </ul>
            <button className="mt-auto inline-flex items-center gap-2 text-mosque-green font-bold hover:text-mosque-green-light transition-colors border-b-2 border-mosque-green pb-1 self-start">
              Request an Appointment <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Shahadah */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                <FileText className="w-7 h-7 text-mosque-green" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-gray-900">Shahadah</h2>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              If you are interested in learning about Islam or are ready to declare your faith, we are here to support you. We provide a welcoming environment for taking your Shahadah and offer ongoing support for new Muslims.
            </p>
            <div className="bg-mosque-green/5 p-6 rounded-xl mb-8 border border-mosque-green/10">
              <p className="text-mosque-green font-medium italic">
                "There is no deity worthy of worship except Allah, and Muhammad is the Messenger of Allah."
              </p>
            </div>
            <button className="mt-auto inline-flex items-center gap-2 text-mosque-green font-bold hover:text-mosque-green-light transition-colors border-b-2 border-mosque-green pb-1 self-start">
              Contact Us <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
