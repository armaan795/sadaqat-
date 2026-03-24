import { MapPin, Phone, Mail, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          We are here to help. Reach out to us for any inquiries, support, or feedback.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-mosque-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Sadakat Community Centre<br />
                      123 Faith Road<br />
                      London, UK<br />
                      AB12 3CD
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-mosque-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Phone</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Main Office: +44 20 1234 5678<br />
                      Imam's Office: +44 20 1234 5679
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-mosque-green/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-mosque-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Email</h3>
                    <p className="text-gray-600 leading-relaxed">
                      General Inquiries: info@sadakat.org.uk<br />
                      Events: events@sadakat.org.uk
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">WhatsApp</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Message us directly on WhatsApp for quick responses.<br />
                      <a href="https://wa.me/442012345678" className="text-mosque-green font-semibold hover:underline">+44 20 1234 5678</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-3xl h-64 w-full overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500">
                <MapPin className="w-10 h-10 mb-2 opacity-50" />
                <span className="font-medium">Google Maps Integration</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            <h2 className="font-serif text-3xl font-bold text-gray-900 mb-8">Send a Message</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-mosque-green transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-mosque-green transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-mosque-green transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                <select 
                  id="subject" 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-mosque-green transition-colors bg-white"
                >
                  <option>General Inquiry</option>
                  <option>Classes & Education</option>
                  <option>Events</option>
                  <option>Donations</option>
                  <option>Services (Nikah, Janazah)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-mosque-green transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="button"
                className="w-full bg-mosque-green hover:bg-mosque-green-light text-white font-bold text-lg py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
