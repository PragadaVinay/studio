
'use server';

import { z } from 'zod';
import { budgetTravelRecommendation } from '@/ai/flows/budget-travel-recommendation';
import type { TravelPlan } from './types';
import { MOCK_BUS_OPTIONS, MOCK_TRAIN_OPTIONS, MOCK_FLIGHT_OPTIONS, MOCK_HOTELS, MOCK_RESTAURANTS, MOCK_TRAVEL_AGENCIES, MOCK_REVIEWS } from './data';
import { FUEL_PRICE_PER_LITER } from './constants';

const formSchema = z.object({
  source: z.string().min(1, 'Source is required.'),
  destination: z.string().min(1, 'Destination is required.'),
  budget: z.coerce.number().positive('Budget must be a positive number.'),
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
      budget: formData.get('budget'),
    });

    if (!validatedFields.success) {
      return { ...prevState, error: validatedFields.error.flatten().fieldErrors, results: null, pending: false };
    }

    const { source, destination, budget } = validatedFields.data;

    const [sourcePoint, destPoint, aiRecommendations] = await Promise.all([
      geocode(source),
      geocode(destination),
      budgetTravelRecommendation({ budget, source, destination }),
    ]);

    if (!sourcePoint || !destPoint) {
      return { ...prevState, error: 'Could not find one or both locations. Please be more specific.', results: null, pending: false };
    }

    const routeResponse = await fetch(
      `https://graphhopper.com/api/1/route?point=${sourcePoint.lat},${sourcePoint.lng}&point=${destPoint.lat},${destPoint.lng}&vehicle=car&key=${API_KEY}&calc_points=false&details=road_class&details=surface`
    );
    if (!routeResponse.ok) {
      return { ...prevState, error: 'Failed to calculate route.', results: null, pending: false };
    }
    const routeData = await routeResponse.json();
    const carRoute = routeData.paths[0];

    // Simple fuel cost calculation (assumes 8L/100km and price from constants)
    const fuelCost = (carRoute.distance / 1000) * 0.08 * FUEL_PRICE_PER_LITER;

    const results: TravelPlan = {
      car: {
        distance: carRoute.distance, // in meters
        time: carRoute.time, // in milliseconds
        cost: fuelCost,
      },
      bus: MOCK_BUS_OPTIONS,
      train: MOCK_TRAIN_OPTIONS,
      flight: MOCK_FLIGHT_OPTIONS,
      aiRecommendations: aiRecommendations.recommendations,
      hotels: MOCK_HOTELS,
      restaurants: MOCK_RESTAURANTS,
      agencies: MOCK_TRAVEL_AGENCIES,
      reviews: MOCK_REVIEWS,
    };

    return { ...prevState, error: null, results, pending: false };
  } catch (error) {
    console.error('Error in getTravelPlan:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { ...prevState, error: `Server error: ${errorMessage}`, results: null, pending: false };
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
