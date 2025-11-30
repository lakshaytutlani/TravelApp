import React, { useState } from 'react';
import { TripSearchParams } from '../types';
import { Plane, Calendar, Wallet, Compass, CloudSun, Train } from 'lucide-react';

interface HeroProps {
  onSearch: (params: TripSearchParams) => void;
  isLoading: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onSearch, isLoading }) => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState<number>(5);
  const [travelStyle, setTravelStyle] = useState<TripSearchParams['travelStyle']>('balanced');
  const [budget, setBudget] = useState<TripSearchParams['budget']>('moderate');
  const [travelSeason, setTravelSeason] = useState<TripSearchParams['travelSeason']>('spring');
  const [transportation, setTransportation] = useState<TripSearchParams['transportation']>('public');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim() && days > 0) {
      onSearch({ destination, days, travelStyle, budget, travelSeason, transportation });
    }
  };

  return (
    <div className="relative w-full min-h-[90vh] flex items-center justify-center bg-black overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
          alt="Travel Background"
          className="w-full h-full object-cover opacity-30 grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-6 lg:px-8 flex flex-col items-center py-10">
        <div className="text-center mb-10 space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight">
            Design Your <span className="text-emerald-400 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500">Dream Journey</span>
          </h1>
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto font-light">
            AI-powered itineraries tailored to your style, budget, and dreams. Tell us where, and we'll plan the how.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Destination Input */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-emerald-400/90 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4" /> Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Kyoto, Japan"
                className="w-full bg-black/40 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                required
              />
            </div>

            {/* Days Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-emerald-400/90 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Duration (Days)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="w-full bg-black/40 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                required
              />
            </div>

             {/* Season Input */}
             <div className="space-y-2">
              <label className="text-sm font-medium text-emerald-400/90 uppercase tracking-wider flex items-center gap-2">
                <CloudSun className="w-4 h-4" /> Season
              </label>
              <select
                value={travelSeason}
                onChange={(e) => setTravelSeason(e.target.value as TripSearchParams['travelSeason'])}
                className="w-full bg-black/40 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="spring">Spring (Mar-May)</option>
                <option value="summer">Summer (Jun-Aug)</option>
                <option value="autumn">Autumn (Sep-Nov)</option>
                <option value="winter">Winter (Dec-Feb)</option>
              </select>
            </div>

            {/* Travel Style */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-emerald-400/90 uppercase tracking-wider flex items-center gap-2">
                <Plane className="w-4 h-4" /> Travel Style
              </label>
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value as TripSearchParams['travelStyle'])}
                className="w-full bg-black/40 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="balanced">Balanced</option>
                <option value="relaxed">Relaxed</option>
                <option value="adventure">Adventure</option>
                <option value="cultural">Cultural</option>
              </select>
            </div>

            {/* Transportation */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-emerald-400/90 uppercase tracking-wider flex items-center gap-2">
                <Train className="w-4 h-4" /> Transport
              </label>
              <select
                value={transportation}
                onChange={(e) => setTransportation(e.target.value as TripSearchParams['transportation'])}
                className="w-full bg-black/40 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="public">Public Transit</option>
                <option value="rental">Rental Car</option>
                <option value="taxi">Taxi / Rideshare</option>
                <option value="walking">Walking Heavy</option>
              </select>
            </div>

            {/* Budget */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-emerald-400/90 uppercase tracking-wider flex items-center gap-2">
                <Wallet className="w-4 h-4" /> Budget
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['budget', 'moderate', 'luxury'] as const).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`px-2 py-3 rounded-xl text-sm font-medium capitalize transition-all border ${
                      budget === b
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                        : 'bg-black/40 border-zinc-700 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 rounded-xl font-bold text-lg tracking-wide transition-all transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-3 ${
              isLoading
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-600 to-cyan-700 hover:from-emerald-500 hover:to-cyan-600 text-white shadow-lg shadow-emerald-900/40'
            }`}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Generating Itinerary...
              </>
            ) : (
              <>Generate My Itinerary</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};