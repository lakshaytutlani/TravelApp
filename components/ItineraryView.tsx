import React from 'react';
import { Itinerary, DayPlan } from '../types';
import { MapPin, Sun, Moon, Utensils, BedDouble, Info, CheckCircle2, DollarSign } from 'lucide-react';

interface ItineraryViewProps {
  data: Itinerary;
  onReset: () => void;
}

const DayCard: React.FC<{ day: DayPlan }> = ({ day }) => {
  return (
    <div className="mb-12 relative pl-8 sm:pl-12 border-l-2 border-zinc-800 last:border-0 last:pb-0">
      {/* Timeline Dot */}
      <div className="absolute -left-[11px] top-0 flex items-center justify-center w-6 h-6 rounded-full bg-emerald-600 ring-4 ring-black shadow-sm z-10">
        <span className="text-xs font-bold text-white">{day.dayNumber}</span>
      </div>

      <div className="bg-zinc-900 rounded-2xl shadow-sm border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-all">
        <div className="bg-zinc-950/50 p-6 border-b border-zinc-800 flex flex-wrap justify-between items-start gap-4">
          <div>
            <h3 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
              <span className="text-emerald-500">Day {day.dayNumber}:</span> {day.theme}
            </h3>
            <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
               <BedDouble className="w-4 h-4" />
               <span className="font-medium text-zinc-300">Stay:</span> {day.accommodation}
            </div>
          </div>
          <div className="bg-emerald-900/30 text-emerald-400 border border-emerald-900/50 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
             <DollarSign className="w-3 h-3" /> {day.dailyTotalEstimate} est.
          </div>
        </div>

        <div className="p-6 space-y-6">
          {day.activities.map((activity, idx) => (
            <div key={idx} className="flex gap-4 group">
              <div className="w-16 flex-shrink-0 text-right pt-1">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide group-hover:text-emerald-500/80 transition-colors">{activity.time}</span>
              </div>
              <div className="flex-grow pb-6 border-b border-zinc-800 last:border-0 last:pb-0">
                <h4 className="font-bold text-zinc-200 text-lg group-hover:text-emerald-400 transition-colors">
                  {activity.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1 mb-2">
                  <MapPin className="w-3 h-3" /> {activity.location}
                  <span className="text-zinc-700">|</span>
                  <span className="text-emerald-500 font-medium">{activity.costEstimate}</span>
                </div>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ItineraryView: React.FC<ItineraryViewProps> = ({ data, onReset }) => {
  return (
    <div className="min-h-screen bg-black text-zinc-200">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-md border-b border-zinc-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
                <span className="font-bold text-xl tracking-tight text-white">VoyageAI</span>
            </div>
            <button
                onClick={onReset}
                className="text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors"
            >
                Start New Trip
            </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Trip Header Card */}
        <div className="mb-10 bg-zinc-900 rounded-3xl p-8 shadow-sm border border-zinc-800 relative overflow-hidden">
            {/* Darker glow effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-16 -mt-16 filter blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full -ml-16 -mb-16 filter blur-3xl opacity-50"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
                        {data.destinationName}, {data.country}
                    </h1>
                    <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                        {data.summary}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-4">
                         <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-sm font-medium border border-zinc-700">
                            <Utensils className="w-4 h-4 text-emerald-500" /> Great Food
                         </span>
                         <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-sm font-medium border border-zinc-700">
                            <Sun className="w-4 h-4 text-amber-500" /> Best Season: Spring
                         </span>
                         <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-800 text-zinc-300 text-sm font-medium border border-zinc-700">
                            <Moon className="w-4 h-4 text-indigo-500" /> Nightlife
                         </span>
                    </div>
                </div>

                <div className="bg-black/40 rounded-2xl p-6 border border-zinc-800 flex flex-col justify-center">
                    <div className="text-sm font-medium text-zinc-500 uppercase tracking-wide mb-2">Estimated Trip Cost</div>
                    <div className="text-3xl font-bold text-white mb-1">
                        {data.totalEstimatedCost.currencyCode} {data.totalEstimatedCost.min} - {data.totalEstimatedCost.max}
                    </div>
                    <div className="text-xs text-zinc-500">
                        *Excluding international flights. Based on current exchange rates for {data.currency}.
                    </div>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Column: Itinerary */}
            <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-white mb-6">Your Daily Plan</h2>
                <div className="pl-2">
                    {data.days.map((day) => (
                        <DayCard key={day.dayNumber} day={day} />
                    ))}
                </div>
            </div>

            {/* Right Column: Tips & Info */}
            <div className="space-y-8">
                <div className="bg-zinc-900 rounded-2xl p-6 shadow-sm border border-zinc-800 sticky top-24">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Info className="w-5 h-5 text-emerald-500" />
                        Travel Tips
                    </h3>
                    <ul className="space-y-3">
                        {data.travelTips.map((tip, idx) => (
                            <li key={idx} className="flex gap-3 text-sm text-zinc-400">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <div className="mt-8 pt-6 border-t border-zinc-800">
                        <h4 className="font-semibold text-white mb-2">Currency</h4>
                        <p className="text-sm text-zinc-400">Local currency is {data.currency}. Most places accept cards, but keep some cash for small vendors.</p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-zinc-800">
                         <div className="w-full h-48 rounded-xl overflow-hidden relative group border border-zinc-800">
                            <img 
                                src={`https://picsum.photos/seed/${data.destinationName.replace(/\s/g, '')}/400/300`}
                                alt={data.destinationName}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                                <p className="text-white font-medium text-sm">Explore {data.destinationName}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};