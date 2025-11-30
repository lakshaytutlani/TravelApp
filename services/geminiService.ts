import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Itinerary, TripSearchParams } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const itinerarySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    destinationName: { type: Type.STRING, description: "City or region name" },
    country: { type: Type.STRING },
    summary: { type: Type.STRING, description: "A brief exciting overview of the trip" },
    currency: { type: Type.STRING, description: "Local currency name/symbol" },
    totalEstimatedCost: {
      type: Type.OBJECT,
      properties: {
        min: { type: Type.NUMBER, description: "Minimum estimated cost excluding flights" },
        max: { type: Type.NUMBER, description: "Maximum estimated cost excluding flights" },
        currencyCode: { type: Type.STRING, description: "Currency code (e.g. USD, EUR)" },
      },
      required: ["min", "max", "currencyCode"],
    },
    travelTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-5 essential travel tips for this destination"
    },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dayNumber: { type: Type.INTEGER },
          theme: { type: Type.STRING, description: "Short theme for the day (e.g., 'Historical Wonders')" },
          accommodation: { type: Type.STRING, description: "Suggested area or type of hotel to stay" },
          dailyTotalEstimate: { type: Type.STRING, description: "Estimated daily spend per person" },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING, description: "e.g., 'Morning', '10:00 AM', 'Late Night'" },
                title: { type: Type.STRING, description: "Name of the activity or place" },
                description: { type: Type.STRING, description: "2-3 sentences describing what to do here" },
                location: { type: Type.STRING, description: "Specific neighborhood or address if applicable" },
                costEstimate: { type: Type.STRING, description: "Cost for this specific activity" },
              },
              required: ["time", "title", "description", "location", "costEstimate"],
            },
          },
        },
        required: ["dayNumber", "theme", "accommodation", "dailyTotalEstimate", "activities"],
      },
    },
  },
  required: ["destinationName", "country", "summary", "currency", "totalEstimatedCost", "days", "travelTips"],
};

export const generateItinerary = async (params: TripSearchParams): Promise<Itinerary> => {
  const model = "gemini-2.5-flash"; // Using Flash for speed and good structured output capabilities

  const prompt = `Create a detailed ${params.days}-day travel itinerary for a trip to ${params.destination}.
  
  Travel Style: ${params.travelStyle}
  Budget Level: ${params.budget}
  Travel Season/Weather: ${params.travelSeason}
  Preferred Transportation: ${params.transportation}

  Please provide a realistic day-by-day breakdown including specific activities, locations, and cost estimates.
  The cost estimates should be realistic for the specified budget level (excluding international flights).
  Take the season and transportation preference into account when suggesting activities and locations.
  Provide the response in pure JSON format matching the schema provided.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: itinerarySchema,
        temperature: 0.4, // Lower temperature for more grounded/realistic plans
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text from Gemini");
    }

    return JSON.parse(text) as Itinerary;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate itinerary. Please try again.");
  }
};