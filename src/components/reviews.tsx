
'use client';

import { useFormStatus } from "react-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import type { Review } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { submitReview } from "@/lib/actions";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? "Submitting..." : "Submit Review"}
        </Button>
    )
}

export function ReviewForm() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Leave a Review</CardTitle>
                <CardDescription>Share your experience with our services.</CardDescription>
            </CardHeader>
            <form action={submitReview}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Your Name</Label>
                        <Input id="name" name="name" placeholder="John Doe" required/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="rating">Rating</Label>
                        <Input id="rating" name="rating" type="number" min="1" max="5" placeholder="1-5" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="comment">Comment</Label>
                        <Textarea id="comment" name="comment" placeholder="Tell us about your experience..." required />
                    </div>
                </CardContent>
                <CardFooter>
                    <SubmitButton />
                </CardFooter>
            </form>
        </Card>
    );
}

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-accent fill-accent' : 'text-gray-300'}`} />
        ))}
    </div>
);


export function ReviewsList({ reviews }: { reviews: Review[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>User Reviews</CardTitle>
                <CardDescription>See what others are saying.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {reviews.map(review => (
                    <div key={review.id} className="flex gap-4">
                        <Avatar>
                            <AvatarImage src={`https://api.dicebear.com/8.x/initials/svg?seed=${review.author}`} />
                            <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold">{review.author}</p>
                                <StarRating rating={review.rating} />
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
