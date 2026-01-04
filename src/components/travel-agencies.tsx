
'use client';
import { MOCK_TRAVEL_AGENCIES } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Star, Mail, Phone } from "lucide-react";
import { Button } from "./ui/button";

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-accent fill-accent' : 'text-gray-300'}`} />
        ))}
        <span className="ml-1 text-xs text-muted-foreground">({rating.toFixed(1)})</span>
    </div>
);


export function TravelAgencies() {
    const agencies = MOCK_TRAVEL_AGENCIES;

    return (
        <section>
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Trusted Travel Agencies</h2>
                <p className="text-muted-foreground mt-2">Get expert help for your next adventure.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                {agencies.map(agency => {
                    const image = PlaceHolderImages.find(img => img.id === agency.imageUrlId);
                    return (
                        <Card key={agency.id} className="overflow-hidden">
                            <div className="md:flex">
                                <div className="md:flex-shrink-0">
                                    {image && (
                                        <Image 
                                            src={image.imageUrl} 
                                            alt={image.description} 
                                            width={250} 
                                            height={250} 
                                            className="h-48 w-full object-cover md:h-full md:w-48"
                                            data-ai-hint={image.imageHint}
                                        />
                                    )}
                                </div>
                                <div className="flex flex-col flex-grow">
                                    <CardHeader>
                                        <CardTitle>{agency.name}</CardTitle>
                                        <StarRating rating={agency.rating} />
                                    </CardHeader>
                                    <CardContent className="flex-grow">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Phone className="h-4 w-4" />
                                            <span>{agency.phone}</span>
                                        </div>
                                         <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                                            <Mail className="h-4 w-4" />
                                            <span>{agency.email}</span>
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <Button asChild className="w-full bg-accent hover:bg-accent/80">
                                            <a href={`mailto:${agency.email}`}>Contact Agency</a>
                                        </Button>
                                    </CardFooter>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}
