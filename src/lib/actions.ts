
'use server';

import { z } from 'zod';
import { budgetTravelRecommendation } from '@/ai/flows/budget-travel-recommendation';
import type { TravelPlan } from './types';
import { MOCK_BUS_OPTIONS, MOCK_TRAIN_OPTIONS, MOCK_FLIGHT_OPTIONS, MOCK_HOTELS, MOCK_RESTAURANTS, MOCK_TRAVEL_AGENCIES, MOCK_REVIEWS } from './data';
import { FUEL_PRICE_PER_LITER } from './constants';

const formSchema = z.object({
  source: z.string().min(1, 'Source is required.'),
  destination: z.string().min(1, 'Destination is required.'),
});

const API_KEY = '7f9afc46-a2ed-4c20-9913-07e08cb247f0';

type Point = { lat: number; lng: number };

async function geocode(location: string): Promise<Point | null> {
  try {
    const response = await fetch(`https://graphhopper.com/api/1/geocode?q=${encodeURIComponent(location)}&key=${API_KEY}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data.hits[0]?.point ?? null;
  } catch (error) {
    console.error(`Geocoding failed for ${location}:`, error);
    return null;
  }
}

export async function getTravelPlan(prevState: any, formData: FormData) {
  try {
    const validatedFields = formSchema.safeParse({
      source: formData.get('source'),
      destination: formData.get('destination'),
    });

    if (!validatedFields.success) {
      return { ...prevState, error: validatedFields.error.flatten().fieldErrors, results: null };
    }

    const { source, destination } = validatedFields.data;

    // Use a high budget to get all possible AI recommendations initially
    const highBudgetForInitialSearch = 999999;

    const [sourcePoint, destPoint, aiRecommendations] = await Promise.all([
      geocode(source),
      geocode(destination),
      budgetTravelRecommendation({ budget: highBudgetForInitialSearch, source, destination }),
    ]);

    if (!sourcePoint || !destPoint) {
      return { ...prevState, error: 'Could not find one or both locations. Please be more specific.', results: null };
    }

    const routeResponse = await fetch(
      `https://graphhopper.com/api/1/route?point=${sourcePoint.lat},${sourcePoint.lng}&point=${destPoint.lat},${destPoint.lng}&vehicle=car&key=${API_KEY}&calc_points=false&details=road_class&details=surface`
    );
    
    let carRouteData = null;
    if (routeResponse.ok) {
        const routeData = await routeResponse.json();
        const carRoute = routeData.paths[0];
        const fuelCostMin = (carRoute.distance / 1000) * 0.07 * FUEL_PRICE_PER_LITER;
        const fuelCostMax = (carRoute.distance / 1000) * 0.09 * FUEL_PRICE_PER_LITER;
        carRouteData = {
             distance: carRoute.distance, // in meters
             time: carRoute.time, // in milliseconds
             cost: { min: fuelCostMin, max: fuelCostMax },
        }
    }

    const results: TravelPlan = {
      car: carRouteData,
      bus: Math.random() > 0.3 ? MOCK_BUS_OPTIONS : [], // Simulate not always having options
      train: Math.random() > 0.3 ? MOCK_TRAIN_OPTIONS : [],
      flight: Math.random() > 0.3 ? MOCK_FLIGHT_OPTIONS : [],
      aiRecommendations: aiRecommendations.recommendations,
      hotels: MOCK_HOTELS,
      restaurants: MOCK_RESTAURANTS,
      agencies: MOCK_TRAVEL_AGENCIES,
      reviews: MOCK_REVIEWS,
    };

    return { ...prevState, error: null, results };
  } catch (error) {
    console.error('Error in getTravelPlan:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { ...prevState, error: `Server error: ${errorMessage}`, results: null };
  }
}

// This is a mock action. In a real app, this would save to a database.
export async function submitReview(formData: FormData) {
    console.log("Review submitted (mock):", {
        name: formData.get("name"),
        rating: formData.get("rating"),
        comment: formData.get("comment"),
    });
    // Here you would revalidate paths or handle redirection
}
