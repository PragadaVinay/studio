
'use client';

import { useEffect, useState, useMemo } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import Image from 'next/image';
import { getTravelPlan } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ResultsDisplay } from '@/components/results-display';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase, Coins, MapPin, Search } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { Separator } from '@/components/ui/separator';
import { TravelAgencies } from '@/components/travel-agencies';
import { CURRENCY_SYMBOL } from '@/lib/constants';
import type { BudgetTravelRecommendationOutput } from '@/ai/flows/budget-travel-recommendation';

const initialState = {
  results: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={pending}>
      {pending ? (
        <>
          <Spinner className="mr-2 h-4 w-4 animate-spin" />
          Searching...
        </>
      ) : (
        <>
          <Search className="mr-2 h-4 w-4" />
          Search
        </>
      )}
    </Button>
  );
}

function InitialContent() {
    return (
        <div className="container mx-auto max-w-6xl py-12 px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">How It Works</h2>
                <p className="text-muted-foreground mt-2">Plan your trip in three simple steps.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center">
                    <div className="bg-primary/20 rounded-full p-4 mb-4">
                        <MapPin className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 font-headline">1. Enter Your Route</h3>
                    <p className="text-muted-foreground">Provide your source and destination to get started.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-primary/20 rounded-full p-4 mb-4">
                        <Briefcase className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 font-headline">2. Get All Options</h3>
                    <p className="text-muted-foreground">We find the best routes, transport, hotels, and restaurants for you.</p>
                </div>
                <div className="flex flex-col items-center">
                     <div className="bg-primary/20 rounded-full p-4 mb-4">
                        <Coins className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 font-headline">3. Filter by Budget</h3>
                    <p className="text-muted-foreground">Use the AI-powered budget filter to find options that fit your finances.</p>
                </div>
            </div>
            <Separator className="my-12" />
            <TravelAgencies />
        </div>
    );
}

export default function HomePage() {
  const [state, formAction] = useFormState(getTravelPlan, initialState);
  const [budget, setBudget] = useState('');
  const [filteredRecommendations, setFilteredRecommendations] = useState<BudgetTravelRecommendationOutput['recommendations'] | null>(null);
  
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.error,
      });
    }
  }, [state.error, toast]);
  
  useEffect(() => {
    if (state.results) {
        setFilteredRecommendations(state.results.aiRecommendations);
    }
  }, [state.results]);

  const handleBudgetFilter = () => {
    if (!state.results || !budget) {
        setFilteredRecommendations(state.results?.aiRecommendations ?? null);
        return;
    }
    const budgetValue = parseFloat(budget);
    const filtered = state.results.aiRecommendations.filter(rec => rec.cost <= budgetValue);
    setFilteredRecommendations(filtered);
  };
  
  const resultsWithFilter = useMemo(() => {
    if (!state.results) return null;
    return {
      ...state.results,
      aiRecommendations: filteredRecommendations ?? state.results.aiRecommendations,
    };
  }, [state.results, filteredRecommendations]);


  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');
  const hasResults = !!resultsWithFilter;

  return (
    <>
      <section className={`relative text-white transition-all duration-500 ease-in-out ${hasResults ? 'h-48' : 'h-[50vh]'}`}>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
          {!hasResults && (
            <>
              <h1 className="text-4xl md:text-5xl font-bold font-headline drop-shadow-lg">TravelWise</h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">Your smart travel companion for seamless journeys</p>
            </>
          )}
        </div>
      </section>

      <div className="relative z-20 -mt-16 mb-8">
        <Card className="container mx-auto max-w-4xl shadow-2xl">
          <CardContent className="p-4 sm:p-6">
            <form action={formAction} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="source">From</Label>
                <Input id="source" name="source" placeholder="e.g., New Delhi" required />
              </div>
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="destination">To</Label>
                <Input id="destination" name="destination" placeholder="e.g., Mumbai" required />
              </div>
              <div className="md:col-span-1">
                <SubmitButton />
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

       {state.pending && (
          <div className="flex flex-col items-center justify-center text-center gap-4 py-16">
            <Spinner className="h-12 w-12 text-primary" />
            <p className="text-muted-foreground font-semibold">Finding the best routes for you...</p>
          </div>
        )}

      {hasResults && (
         <div className="container mx-auto max-w-4xl mb-8">
            <Card className="bg-secondary/30 border-dashed">
                <CardContent className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="budget">Filter AI Picks by Max Budget ({CURRENCY_SYMBOL})</Label>
                            <Input 
                                id="budget" 
                                name="budget" 
                                type="number" 
                                placeholder="e.g., 25000" 
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                            />
                        </div>
                        <Button onClick={handleBudgetFilter} className="w-full">
                            <Coins className="mr-2 h-4 w-4" />
                            Apply Budget
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      )}

      <div className="container mx-auto max-w-6xl py-8 px-4">
        {hasResults && <ResultsDisplay results={resultsWithFilter} />}
        {!hasResults && !state.pending && <InitialContent />}
      </div>
       <footer className="w-full mt-auto py-6 bg-secondary/50">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} TravelWise. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}
