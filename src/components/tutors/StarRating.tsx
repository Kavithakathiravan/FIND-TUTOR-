import { Star } from 'lucide-react';

export const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center" aria-label={`Rating: ${rating} out of 5 stars`}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-5 w-5 fill-accent text-accent" />
      ))}
      {halfStar && (
        <div className="relative">
          <Star className="h-5 w-5 text-accent/50" />
          <div className="absolute top-0 left-0 overflow-hidden w-1/2">
            <Star className="h-5 w-5 fill-accent text-accent" />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-5 w-5 text-accent/50" />
      ))}
    </div>
  );
};
