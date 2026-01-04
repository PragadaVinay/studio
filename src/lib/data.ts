import type { BusOption, TrainOption, FlightOption, Hotel, Restaurant, TravelAgency, Review } from './types';

export const MOCK_BUS_OPTIONS: BusOption[] = [
  { id: 'bus1', provider: 'Greyhound', duration: 48 * 60 * 60 * 1000, cost: 150, stops: 5 },
  { id: 'bus2', provider: 'MegaBus', duration: 52 * 60 * 60 * 1000, cost: 135, stops: 7 },
];

export const MOCK_TRAIN_OPTIONS: TrainOption[] = [
  { id: 'train1', provider: 'Amtrak', duration: 40 * 60 * 60 * 1000, cost: 350, class: 'Economy' },
  { id: 'train2', provider: 'Amtrak', duration: 38 * 60 * 60 * 1000, cost: 550, class: 'Business' },
];

export const MOCK_FLIGHT_OPTIONS: FlightOption[] = [
  { id: 'flight1', provider: 'Delta Airlines', duration: 5 * 60 * 60 * 1000, cost: 450, direct: true },
  { id: 'flight2', provider: 'United Airlines', duration: 7 * 60 * 60 * 1000, cost: 380, direct: false },
  { id: 'flight3', provider: 'Spirit Airlines', duration: 5.5 * 60 * 60 * 1000, cost: 250, direct: true },
];

export const MOCK_HOTELS: Hotel[] = [
  { id: 'hotel1', name: 'The Grand Hyatt', rating: 4.5, pricePerNight: 250, imageUrlId: 'hotel-1' },
  { id: 'hotel2', name: 'Boutique Charm Inn', rating: 4.8, pricePerNight: 180, imageUrlId: 'hotel-2' },
  { id: 'hotel3', name: 'Economy Lodge', rating: 3.5, pricePerNight: 80, imageUrlId: 'hotel-3' },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  { id: 'resto1', name: 'The Gilded Spoon', rating: 4.9, cuisine: 'French', priceRange: '$$$$', imageUrlId: 'restaurant-1' },
  { id: 'resto2', name: 'Cityside Cafe', rating: 4.2, cuisine: 'American', priceRange: '$$', imageUrlId: 'restaurant-2' },
  { id: 'resto3', name: 'Mama\'s Pizzeria', rating: 4.6, cuisine: 'Italian', priceRange: '$$', imageUrlId: 'restaurant-3' },
];

export const MOCK_TRAVEL_AGENCIES: TravelAgency[] = [
    { id: 'agency1', name: 'Global Trotters Inc.', rating: 4.7, phone: '1-800-555-0101', email: 'contact@globaltrotters.com', imageUrlId: 'agency-1' },
    { id: 'agency2', name: 'Adventure Planners', rating: 4.9, phone: '1-800-555-0102', email: 'support@adventureplanners.com', imageUrlId: 'agency-2' },
];

export const MOCK_REVIEWS: Review[] = [
    { id: 'review1', author: 'Alice', rating: 5, comment: 'Global Trotters planned my dream vacation to Italy. Flawless execution!', serviceId: 'agency1' },
    { id: 'review2', author: 'Bob', rating: 5, comment: 'Adventure Planners are the best for off-the-beaten-path trips. Highly recommend!', serviceId: 'agency2' },
    { id: 'review3', author: 'Charlie', rating: 4, comment: 'The Grand Hyatt was luxurious and comfortable. Great service.', serviceId: 'hotel1' },
    { id: 'review4', author: 'Diana', rating: 3, comment: 'The flight on Spirit was cheap but not very comfortable.', serviceId: 'flight3' }
];
