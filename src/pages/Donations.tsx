import { Heart, CreditCard, Landmark, ArrowRight } from "lucide-react";

export default function Donations() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">Support Our Mosque</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          "Those who spend their wealth in the way of Allah is like a seed of grain which grows seven spikes; in each spike is a hundred grains." (Qur'an 2:261)
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Donation Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">Make a Donation</h2>
            
            <div className="space-y-8">
              {/* Donation Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Donation Type</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Sadaqah', 'Zakat', 'Lillah'].map((type) => (
                    <button key={type} className={`py-3 rounded-xl font-medium border-2 transition-all ${type === 'Sadaqah' ? 'border-mosque-green bg-mosque-green/5 text-mosque-green' : 'border-gray-200 text-gray-600 hover:border-mosque-green/50'}`}>
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Select Amount</label>
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {['£10', '£20', '£50', '£100'].map((amount) => (
                    <button key={amount} className={`py-3 rounded-xl font-medium border-2 transition-all ${amount === '£50' ? 'border-mosque-green bg-mosque-green text-white' : 'border-gray-200 text-gray-600 hover:border-mosque-green/50'}`}>
                      {amount}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">£</span>
                  <input 
                    type="number" 
                    placeholder="Other Amount" 
                    className="w-full border-2 border-gray-200 rounded-xl pl-8 pr-4 py-4 focus:outline-none focus:border-mosque-green font-medium text-lg"
                  />
                </div>
              </div>

              {/* Frequency */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">Frequency</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="frequency" defaultChecked className="w-5 h-5 text-mosque-green focus:ring-mosque-green accent-mosque-green" />
                    <span className="font-medium text-gray-700">One-time</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="frequency" className="w-5 h-5 text-mosque-green focus:ring-mosque-green accent-mosque-green" />
                    <span className="font-medium text-gray-700">Monthly</span>
                  </label>
                </div>
              </div>

              {/* Submit */}
              <button className="w-full bg-mosque-gold hover:bg-mosque-gold-light text-mosque-green font-bold text-lg py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                <Heart className="w-5 h-5 fill-current" />
                Donate Now via Stripe
              </button>
              
              <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1">
                <CreditCard className="w-4 h-4" /> Secure payment processing
              </p>
            </div>
          </div>

          {/* Info & Bank Details */}
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-4xl font-bold text-gray-900 mb-6">Why Donate?</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                Your contributions are vital to keeping the doors of Sadakat Community Centre open. We rely entirely on the generosity of our community to cover running costs, maintain the building, and fund our educational and social programs.
              </p>
              <ul className="space-y-4">
                {[
                  "Mosque Maintenance & Utilities",
                  "Educational Programs for Youth & Adults",
                  "Community Welfare & Food Bank",
                  "Dawah & Outreach Activities"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-mosque-green/10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-mosque-green" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-mosque-green text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
              <Landmark className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10" />
              <h3 className="font-serif text-2xl font-bold mb-6 relative z-10">Bank Transfer Details</h3>
              <p className="text-white/80 mb-6 relative z-10">You can also set up a standing order or make a direct bank transfer using the details below:</p>
              
              <div className="space-y-4 relative z-10">
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
                  <div className="text-sm text-mosque-gold mb-1 uppercase tracking-wider font-semibold">Account Name</div>
                  <div className="font-mono text-lg tracking-wider">Sadakat Community Trust</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
                    <div className="text-sm text-mosque-gold mb-1 uppercase tracking-wider font-semibold">Sort Code</div>
                    <div className="font-mono text-lg tracking-wider">12-34-56</div>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
                    <div className="text-sm text-mosque-gold mb-1 uppercase tracking-wider font-semibold">Account No</div>
                    <div className="font-mono text-lg tracking-wider">12345678</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
