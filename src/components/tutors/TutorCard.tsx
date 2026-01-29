import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Tutor } from '@/lib/types';
import { StarRating } from './StarRating';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

type TutorCardProps = {
  tutor: Tutor;
  imageUrl?: string;
  imageHint?: string;
  index: number;
};

export default function TutorCard({ tutor, imageUrl, imageHint, index }: TutorCardProps) {
  const averageRating = tutor.reviews.length > 0
    ? tutor.reviews.reduce((acc, review) => acc + review.rating, 0) / tutor.reviews.length
    : 0;
    
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
    >
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader className="p-0">
          {imageUrl && (
            <div className="aspect-[4/3] relative">
              <Image
                src={imageUrl}
                alt={`Photo of ${tutor.name}`}
                fill
                className="object-cover"
                data-ai-hint={imageHint}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <h3 className="font-headline text-2xl font-semibold mb-1">{tutor.name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{tutor.qualifications}</p>
          
          <div className="flex items-center gap-2 mb-4">
            {averageRating > 0 && <StarRating rating={averageRating} />}
            <span className="text-xs text-muted-foreground">({tutor.reviews.length} reviews)</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {tutor.subjects.slice(0, 3).map((subject) => (
              <Badge key={subject} variant="secondary">{subject}</Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center">
          <div className="font-bold text-lg">
            ${tutor.price}<span className="text-sm font-normal text-muted-foreground">/hr</span>
          </div>
          <Button asChild variant="accent">
            <Link href={`/tutors/${tutor.id}`}>
              View Profile
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
