import { BookOpen, Users, ArrowRight } from "lucide-react";

export default function Classes() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">Educational Classes</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          "Seeking knowledge is an obligation upon every Muslim." (Sunan Ibn Majah)
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Class Cards */}
          {[
            {
              title: "Children's Maktab",
              icon: <Users className="w-8 h-8 text-mosque-green" />,
              desc: "Weekend Islamic school for children aged 5-15. Covering Qur'an recitation, basic Fiqh, Seerah, and Islamic character building.",
              schedule: "Sat & Sun: 10am - 1pm",
              fee: "£20/month"
            },
            {
              title: "Adult Tajweed",
              icon: <BookOpen className="w-8 h-8 text-mosque-green" />,
              desc: "Learn to recite the Qur'an correctly with proper pronunciation and rules of Tajweed. Separate classes for brothers and sisters.",
              schedule: "Tuesdays: 7pm - 8:30pm",
              fee: "Free"
            },
            {
              title: "Sisters' Halaqah",
              icon: <Users className="w-8 h-8 text-mosque-green" />,
              desc: "A dedicated weekly gathering for sisters to study Tafseer, Hadith, and discuss contemporary issues in a supportive environment.",
              schedule: "Wednesdays: 10am - 12pm",
              fee: "Free"
            },
            {
              title: "Arabic Language",
              icon: <BookOpen className="w-8 h-8 text-mosque-green" />,
              desc: "Beginner to intermediate level Arabic classes focusing on understanding the Qur'an and classical Islamic texts.",
              schedule: "Thursdays: 6pm - 8pm",
              fee: "£30/term"
            },
            {
              title: "New Muslim Course",
              icon: <Users className="w-8 h-8 text-mosque-green" />,
              desc: "A foundational course covering the basics of belief, prayer, purification, and navigating life as a new Muslim.",
              schedule: "Mondays: 6:30pm - 8pm",
              fee: "Free"
            },
            {
              title: "Youth Mentorship",
              icon: <Users className="w-8 h-8 text-mosque-green" />,
              desc: "Guidance, sports, and Islamic discussions for teenagers. Building strong Muslim identities in the modern world.",
              schedule: "Fridays: 5pm - 7pm",
              fee: "Free"
            }
          ].map((cls, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col">
              <div className="w-16 h-16 bg-mosque-green/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {cls.icon}
              </div>
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-4">{cls.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{cls.desc}</p>
              
              <div className="bg-gray-50 p-4 rounded-xl mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Schedule</span>
                  <span className="font-medium text-gray-900">{cls.schedule}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Fee</span>
                  <span className="font-medium text-mosque-green">{cls.fee}</span>
                </div>
              </div>
              
              <button className="w-full bg-mosque-green hover:bg-mosque-green-light text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                Enroll Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
