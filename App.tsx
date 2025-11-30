import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { ItineraryView } from './components/ItineraryView';
import { Itinerary, TripSearchParams } from './types';
import { generateItinerary } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: TripSearchParams) => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateItinerary(params);
      setItinerary(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setItinerary(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (itinerary) {
    return <ItineraryView data={itinerary} onReset={handleReset} />;
  }

  return (
    <div className="min-h-screen bg-black font-sans text-zinc-100 selection:bg-emerald-500 selection:text-white">
      {/* Toast Error */}
      {error && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 animate-bounce-in">
          <div className="bg-red-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-red-400/20">
            <AlertCircle className="w-5 h-5" />
            <span className="font-medium">{error}</span>
            <button onClick={() => setError(null)} className="ml-2 opacity-80 hover:opacity-100">✕</button>
          </div>
        </div>
      )}

      <Hero onSearch={handleSearch} isLoading={loading} />
      
      {/* Features / Footer Section for Landing Page */}
      <div className="bg-black border-t border-zinc-800 py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center mx-auto text-emerald-400 text-2xl">⚡</div>
                <h3 className="text-xl font-bold text-white">Instant Planning</h3>
                <p className="text-zinc-400">Get a comprehensive trip plan in seconds, not hours.</p>
            </div>
            <div className="space-y-4">
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center mx-auto text-emerald-400 text-2xl">💰</div>
                <h3 className="text-xl font-bold text-white">Smart Budgeting</h3>
                <p className="text-zinc-400">Realistic cost estimates for every activity and day.</p>
            </div>
            <div className="space-y-4">
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center mx-auto text-emerald-400 text-2xl">🌍</div>
                <h3 className="text-xl font-bold text-white">Global Coverage</h3>
                <p className="text-zinc-400">From Tokyo to Toronto, we know the best spots.</p>
            </div>
        </div>
        <footer className="mt-20 text-center text-zinc-600 text-sm">
            <p>© {new Date().getFullYear()} VoyageAI. Built with Gemini 2.5 Flash.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;