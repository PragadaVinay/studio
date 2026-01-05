
import type { BudgetTravelRecommendationOutput } from "@/ai/flows/budget-travel-recommendation";

type PriceRange = {
    min: number;
    max: number;
}

export type CarOption = {
  distance: number; // in meters
  time: number; // in milliseconds
  cost: PriceRange;
};

export type BusOption = {
  id: string;
  provider: string;
  duration: number;
  cost: PriceRange;
  stops: number;
};

export type TrainOption = {
  id: string;
  provider: string;
  duration: number;
  cost: PriceRange;
  class: 'Economy' | 'Business' | 'First';
};

export type FlightOption = {
  id: string;
  provider: string;
  duration: number;
  cost: PriceRange;
  direct: boolean;
};

export type Hotel = {
  id: string;
  name: string;
  rating: number;
  pricePerNight: PriceRange;
  imageUrlId: string;
};

export type Restaurant = {
  id:string;
  name: string;
  rating: number;
  cuisine: string;
  priceRange: '₹₹₹₹' | '₹₹₹' | '₹₹' | '₹';
  imageUrlId: string;
};

export type TravelAgency = {
    id: string;
    name: string;
    rating: number;
    phone: string;
    email: string;
    imageUrlId: string;
}

export type Review = {
    id: string;
    author: string;
    rating: number;
    comment: string;
    serviceId: string; // ID of the hotel, agency, etc.
}


export type TravelPlan = {
  car: CarOption | null;
  bus: BusOption[];
  train: TrainOption[];
  flight: FlightOption[];
  aiRecommendations: BudgetTravelRecommendationOutput['recommendations'];
  hotels: Hotel[];
  restaurants: Restaurant[];
  agencies: TravelAgency[];
  reviews: Review[];
};
