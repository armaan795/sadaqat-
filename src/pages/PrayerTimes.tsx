import { Clock, Calendar as CalendarIcon, MapPin } from "lucide-react";
import PrayerTimesWidget from "../components/PrayerTimesWidget";

export default function PrayerTimes() {
  return (
    <div className="bg-mosque-sand min-h-screen pb-20">
      {/* Header */}
      <div className="bg-mosque-green text-white py-20 text-center">
        <h1 className="font-serif text-5xl font-bold mb-4">Prayer Times</h1>
        <p className="text-mosque-gold text-lg max-w-2xl mx-auto px-4">
          "Indeed, prayer has been decreed upon the believers a decree of specified times." (Qur'an 4:103)
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Widget & Info */}
          <div className="lg:col-span-1 space-y-8">
            <PrayerTimesWidget />
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <CalendarIcon className="w-6 h-6 text-mosque-green" />
                Jummah Times
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <span className="text-gray-600 font-medium">1st Khutbah</span>
                  <span className="font-bold text-mosque-green text-lg">1:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">2nd Khutbah (Summer)</span>
                  <span className="font-bold text-mosque-green text-lg">2:00 PM</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-6 bg-gray-50 p-4 rounded-lg">
                Please arrive early as parking is limited. Brothers are requested to park considerately.
              </p>
            </div>
          </div>

          {/* Right Column: Full Timetable */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center flex-wrap gap-4">
                <h2 className="font-serif text-3xl font-bold text-gray-900">Monthly Timetable</h2>
                <button className="bg-mosque-green text-white px-6 py-2 rounded-lg font-medium hover:bg-mosque-green-light transition-colors">
                  Download PDF
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                      <th className="p-4 font-semibold border-b">Date</th>
                      <th className="p-4 font-semibold border-b">Fajr</th>
                      <th className="p-4 font-semibold border-b">Sunrise</th>
                      <th className="p-4 font-semibold border-b">Dhuhr</th>
                      <th className="p-4 font-semibold border-b">Asr</th>
                      <th className="p-4 font-semibold border-b">Maghrib</th>
                      <th className="p-4 font-semibold border-b">Isha</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-800">
                    {/* Generating dummy data for a week */}
                    {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                      <tr key={day} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="p-4 font-medium">Oct {day}</td>
                        <td className="p-4">05:30</td>
                        <td className="p-4 text-gray-500">06:45</td>
                        <td className="p-4">12:15</td>
                        <td className="p-4">15:45</td>
                        <td className="p-4 font-semibold text-mosque-green">18:00</td>
                        <td className="p-4">19:30</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-6 bg-gray-50 text-sm text-gray-600 text-center">
                * Times are subject to slight variations based on moon sighting and local adjustments.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
