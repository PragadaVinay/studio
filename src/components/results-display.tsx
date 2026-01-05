
'use client';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { TravelPlan, Hotel, Restaurant } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { formatDuration, formatDistance } from '@/lib/utils';
import { Badge } from './ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, Bus, Train, Plane, Car, Hotel as HotelIcon, Utensils, Lightbulb, AlertCircle } from 'lucide-react';
import { ReviewForm, ReviewsList } from './reviews';
import { CURRENCY_SYMBOL } from '@/lib/constants';

const StarRating = ({ rating, className }: { rating: number; className?: string }) => (
    <div className={`flex items-center gap-0.5 ${className}`}>
        {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-accent fill-accent' : 'text-gray-300'}`} />
        ))}
        <span className="ml-1 text-xs text-muted-foreground">({rating.toFixed(1)})</span>
    </div>
);

const NotAvailable = ({ message }: { message: string }) => (
    <div className="flex flex-col items-center justify-center text-center p-8 text-muted-foreground bg-secondary/30 rounded-lg">
        <AlertCircle className="h-8 w-8 mb-2" />
        <p className="font-semibold">{message}</p>
    </div>
)


export function ResultsDisplay({ results }: { results: TravelPlan }) {
  const { car, bus, train, flight, aiRecommendations, hotels, restaurants, reviews } = results;

  return (
    <Tabs defaultValue="ai" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto">
        <TabsTrigger value="ai"><Lightbulb className="mr-2 h-4 w-4" />AI Picks</TabsTrigger>
        <TabsTrigger value="transport"><Car className="mr-2 h-4 w-4" />Transport</TabsTrigger>
        <TabsTrigger value="hotels"><HotelIcon className="mr-2 h-4 w-4" />Hotels</TabsTrigger>
        <TabsTrigger value="restaurants"><Utensils className="mr-2 h-4 w-4" />Restaurants</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>

      <TabsContent value="ai" className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>AI Budget Recommendations</CardTitle>
            <CardDescription>Our AI has analyzed your trip to suggest the best value options. Use the filter above to narrow down by budget.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiRecommendations.length > 0 ? (
                aiRecommendations.map((rec, index) => (
                <Card key={index} className="bg-secondary/50">
                    <CardContent className="p-4">
                    <p className="font-semibold text-primary-foreground">{rec.summary}</p>
                    <div className="text-sm text-muted-foreground mt-2 grid grid-cols-2 gap-2">
                        <span><strong>Transport:</strong> {rec.transportation}</span>
                        <span><strong>Accommodation:</strong> {rec.accommodation}</span>
                        <span><strong>Activities:</strong> {rec.activities}</span>
                        <span><strong>Estimated Cost:</strong> {CURRENCY_SYMBOL}{rec.cost.toFixed(2)}</span>
                    </div>
                    </CardContent>
                </Card>
                ))
            ) : (
                <NotAvailable message="No AI recommendations match your filter. Try a higher budget." />
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="transport" className="mt-4 space-y-4">
         {car ? (
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Car className="h-6 w-6 text-primary"/>
                        <CardTitle>By Car</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex justify-between items-center">
                    <div>
                    <p><strong>Distance:</strong> {formatDistance(car.distance)}</p>
                    <p><strong>Travel Time:</strong> {formatDuration(car.time)}</p>
                    </div>
                    <p className="text-lg font-bold">{CURRENCY_SYMBOL}{car.cost.min.toFixed(0)} - {CURRENCY_SYMBOL}{car.cost.max.toFixed(0)} <span className="text-sm font-normal text-muted-foreground">Est. Fuel</span></p>
                </CardContent>
            </Card>
         ) : <NotAvailable message="Driving route could not be calculated."/>}
        
        {[
          { title: 'By Flight', icon: <Plane className="h-6 w-6 text-primary"/>, data: flight, type: 'flight' },
          { title: 'By Train', icon: <Train className="h-6 w-6 text-primary"/>, data: train, type: 'train' },
          { title: 'By Bus', icon: <Bus className="h-6 w-6 text-primary"/>, data: bus, type: 'bus' },
        ].map(transport => (
            <Card key={transport.title}>
                <CardHeader><div className="flex items-center gap-2">{transport.icon}<CardTitle>{transport.title}</CardTitle></div></CardHeader>
                <CardContent className="space-y-2">
                {transport.data && transport.data.length > 0 ? transport.data.map((option: any) => (
                    <div key={option.id} className="flex justify-between items-center border-b pb-2 last:border-b-0">
                    <div>
                        <p className="font-semibold">{option.provider}</p>
                        <p className="text-sm text-muted-foreground">Duration: {formatDuration(option.duration)}
                        {transport.type === 'bus' && ` | Stops: ${option.stops}`}
                        {transport.type === 'train' && ` | Class: ${option.class}`}
                        {transport.type === 'flight' && <Badge variant={option.direct ? "default" : "secondary"} className="ml-2">{option.direct ? 'Direct' : 'Connecting'}</Badge>}
                        </p>
                    </div>
                    <p className="text-lg font-bold">{CURRENCY_SYMBOL}{option.cost.min} - {CURRENCY_SYMBOL}{option.cost.max}</p>
                    </div>
                )) : (
                    <NotAvailable message={`${transport.title} options are not available for this route.`} />
                )}
                </CardContent>
            </Card>
        ))}

      </TabsContent>

      <TabsContent value="hotels" className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Hotel Suggestions</CardTitle>
            <CardDescription>Recommended hotels at your destination.</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4">
            {hotels.length > 0 ? hotels.map((hotel: Hotel) => {
              const image = PlaceHolderImages.find(img => img.id === hotel.imageUrlId);
              return (
                <Card key={hotel.id}>
                    {image && <Image src={image.imageUrl} alt={image.description} width={600} height={400} className="rounded-t-lg object-cover aspect-[3/2]" data-ai-hint={image.imageHint} />}
                  <CardHeader>
                    <CardTitle className="text-lg">{hotel.name}</CardTitle>
                     <StarRating rating={hotel.rating} />
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold">{CURRENCY_SYMBOL}{hotel.pricePerNight.min} - {CURRENCY_SYMBOL}{hotel.pricePerNight.max} <span className="text-sm font-normal text-muted-foreground">/ night</span></p>
                  </CardContent>
                </Card>
              )
            }) : (
                <div className="md:col-span-3">
                    <NotAvailable message="No hotel suggestions available." />
                </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="restaurants" className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Restaurant Suggestions</CardTitle>
            <CardDescription>Popular places to eat near your destination.</CardDescription>
          </CardHeader>
           <CardContent className="grid md:grid-cols-3 gap-4">
            {restaurants.length > 0 ? restaurants.map((resto: Restaurant) => {
              const image = PlaceHolderImages.find(img => img.id === resto.imageUrlId);
              return (
                <Card key={resto.id}>
                    {image && <Image src={image.imageUrl} alt={image.description} width={600} height={400} className="rounded-t-lg object-cover aspect-[3/2]" data-ai-hint={image.imageHint} />}
                  <CardHeader>
                    <CardTitle className="text-lg">{resto.name}</CardTitle>
                     <StarRating rating={resto.rating} />
                  </CardHeader>
                  <CardContent>
                     <div className="flex justify-between items-center">
                        <Badge variant="outline">{resto.cuisine}</Badge>
                        <p className="font-semibold text-muted-foreground">{resto.priceRange}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            }) : (
                 <div className="md:col-span-3">
                    <NotAvailable message="No restaurant suggestions available." />
                </div>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="reviews" className="mt-4">
        <div className="grid md:grid-cols-2 gap-8">
            <div>
                <ReviewsList reviews={results.reviews} />
            </div>
            <div>
                <ReviewForm />
            </div>
        </div>
      </TabsContent>

    </Tabs>
  );
}
