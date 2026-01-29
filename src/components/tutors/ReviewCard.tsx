import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Review } from "@/lib/types";
import { StarRating } from "./StarRating";

type ReviewCardProps = {
  review: Review;
};

export default function ReviewCard({ review }: ReviewCardProps) {
  const avatarImage = PlaceHolderImages.find(img => img.id === review.avatarId);
  const initials = review.name.split(' ').map(n => n[0]).join('');

  return (
    <Card className="bg-card/50 border-none shadow-none">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar>
            {avatarImage && (
              <AvatarImage src={avatarImage.imageUrl} alt={review.name} data-ai-hint={avatarImage.imageHint} />
            )}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-semibold">{review.name}</h4>
              <StarRating rating={review.rating} />
            </div>
            <p className="text-muted-foreground leading-relaxed">"{review.comment}"</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
