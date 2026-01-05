
import type { BusOption, TrainOption, FlightOption, Hotel, Restaurant, TravelAgency, Review } from './types';

// Prices converted to INR (approximate) and shown as ranges
export const MOCK_BUS_OPTIONS: BusOption[] = [
  { id: 'bus1', provider: 'Red Bus', duration: 18 * 60 * 60 * 1000, cost: { min: 2200, max: 2800 }, stops: 3 },
  { id: 'bus2', provider: 'IntrCity', duration: 20 * 60 * 60 * 1000, cost: { min: 2000, max: 2500 }, stops: 4 },
];

export const MOCK_TRAIN_OPTIONS: TrainOption[] = [
  { id: 'train1', provider: 'Indian Railways', duration: 16 * 60 * 60 * 1000, cost: { min: 1500, max: 2200 }, class: 'Economy' },
  { id: 'train2', provider: 'Indian Railways', duration: 15 * 60 * 60 * 1000, cost: { min: 4200, max: 5000 }, class: 'Business' },
];

export const MOCK_FLIGHT_OPTIONS: FlightOption[] = [
  { id: 'flight1', provider: 'IndiGo', duration: 2 * 60 * 60 * 1000, cost: { min: 5000, max: 6000 }, direct: true },
  { id: 'flight2', provider: 'Vistara', duration: 2.5 * 60 * 60 * 1000, cost: { min: 6200, max: 7000 }, direct: false },
  { id: 'flight3', provider: 'SpiceJet', duration: 2.2 * 60 * 60 * 1000, cost: { min: 4500, max: 5500 }, direct: true },
];

export const MOCK_HOTELS: Hotel[] = [
  { id: 'hotel1', name: 'The Taj Mahal Palace', rating: 4.8, pricePerNight: { min: 14000, max: 18000 }, imageUrlId: 'hotel-1' },
  { id: 'hotel2', name: 'FabHotel', rating: 4.2, pricePerNight: { min: 4000, max: 5500 }, imageUrlId: 'hotel-2' },
  { id: 'hotel3', name: 'OYO Rooms', rating: 3.8, pricePerNight: { min: 2000, max: 3000 }, imageUrlId: 'hotel-3' },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  { id: 'resto1', name: 'Bukhara', rating: 4.9, cuisine: 'North Indian', priceRange: '₹₹₹₹', imageUrlId: 'restaurant-1' },
  { id: 'resto2', name: 'Saravana Bhavan', rating: 4.5, cuisine: 'South Indian', priceRange: '₹₹', imageUrlId: 'restaurant-2' },
  { id: 'resto3', name: 'Haldiram\'s', rating: 4.3, cuisine: 'Street Food', priceRange: '₹', imageUrlId: 'restaurant-3' },
];

export const MOCK_TRAVEL_AGENCIES: TravelAgency[] = [
    { id: 'agency1', name: 'MakeMyTrip', rating: 4.7, phone: '1-800-102-8747', email: 'contact@makemytrip.com', imageUrlId: 'agency-1' },
    { id: 'agency2', name: 'Goibibo', rating: 4.6, phone: '1-800-208-1060', email: 'support@goibibo.com', imageUrlId: 'agency-2' },
];

export const MOCK_REVIEWS: Review[] = [
    { id: 'review1', author: 'Priya', rating: 5, comment: 'MakeMyTrip made our family vacation to Kerala a breeze. Excellent service!', serviceId: 'agency1' },
    { id: 'review2', author: 'Rohan', rating: 5, comment: 'Goibibo gave me the best deals for my solo trip to Goa!', serviceId: 'agency2' },
    { id: 'review3', author: 'Aarav', rating: 4, comment: 'The Taj was an experience of a lifetime. Worth every penny.', serviceId: 'hotel1' },
    { id: 'review4', author: 'Saanvi', rating: 3, comment: 'The SpiceJet flight was on time but had hidden baggage fees.', serviceId: 'flight3' }
];
