import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

// Mock prayer times for demonstration
const PRAYER_TIMES = {
  Fajr: "05:30",
  Sunrise: "06:45",
  Dhuhr: "12:15",
  Asr: "15:45",
  Maghrib: "18:00",
  Isha: "19:30",
  Jummah: "13:00",
};

export default function PrayerTimesWidget() {
  const [nextPrayer, setNextPrayer] = useState({ name: "", time: "", countdown: "" });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();
      
      let next = null;
      let minDiff = Infinity;

      for (const [name, timeStr] of Object.entries(PRAYER_TIMES)) {
        if (name === "Jummah" || name === "Sunrise") continue;
        
        const [hours, minutes] = timeStr.split(":").map(Number);
        const prayerTime = hours * 60 + minutes;
        
        let diff = prayerTime - currentTime;
        if (diff < 0) diff += 24 * 60; // Next day

        if (diff < minDiff) {
          minDiff = diff;
          next = { name, time: timeStr };
        }
      }

      if (next) {
        const hoursLeft = Math.floor(minDiff / 60);
        const minutesLeft = minDiff % 60;
        setNextPrayer({
          name: next.name,
          time: next.time,
          countdown: `${hoursLeft}h ${minutesLeft}m`,
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-mosque-green text-white p-6 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-bold mb-2 relative z-10">Next Salah</h3>
        <p className="text-mosque-gold text-lg font-medium mb-1 relative z-10">{nextPrayer.name}</p>
        <div className="flex items-center justify-center gap-2 text-3xl font-bold relative z-10">
          <Clock className="w-6 h-6 text-mosque-gold" />
          {nextPrayer.countdown}
        </div>
        <p className="text-sm text-white/80 mt-2 relative z-10">Iqamah at {nextPrayer.time}</p>
      </div>
      
      <div className="p-6">
        <h4 className="text-center font-semibold text-gray-800 mb-4 pb-4 border-b">Today's Prayer Times</h4>
        <div className="space-y-3">
          {Object.entries(PRAYER_TIMES).map(([name, time]) => (
            <div 
              key={name} 
              className={`flex justify-between items-center p-2 rounded-lg ${
                name === nextPrayer.name ? "bg-mosque-green/5 font-semibold text-mosque-green" : "text-gray-600"
              }`}
            >
              <span className={name === "Jummah" ? "text-mosque-gold font-bold" : ""}>{name}</span>
              <span className="font-mono">{time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
