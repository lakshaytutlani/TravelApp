export interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  costEstimate: string;
}

export interface DayPlan {
  dayNumber: number;
  theme: string;
  activities: Activity[];
  accommodation: string;
  dailyTotalEstimate: string;
}

export interface Itinerary {
  destinationName: string;
  country: string;
  summary: string;
  currency: string;
  totalEstimatedCost: {
    min: number;
    max: number;
    currencyCode: string;
  };
  days: DayPlan[];
  travelTips: string[];
}

export interface TripSearchParams {
  destination: string;
  days: number;
  travelStyle: 'relaxed' | 'balanced' | 'adventure' | 'cultural';
  budget: 'budget' | 'moderate' | 'luxury';
  travelSeason: 'spring' | 'summer' | 'autumn' | 'winter';
  transportation: 'public' | 'rental' | 'taxi' | 'walking';
}