import { getTutorById } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import BookingForm from '@/components/tutors/BookingForm';
import ReviewCard from '@/components/tutors/ReviewCard';
import { StarRating } from '@/components/tutors/StarRating';
import { Book, Briefcase, GraduationCap, Languages } from 'lucide-react';

export default async function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = await getTutorById(params.id);

  if (!tutor) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === tutor.imageId);
  const averageRating = tutor.reviews.length > 0
    ? tutor.reviews.reduce((acc, review) => acc + review.rating, 0) / tutor.reviews.length
    : 0;

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column (Tutor Info & Booking) */}
          <div className="lg:col-span-2">
            <div className="flex flex-col sm:flex-row gap-8">
              {image && (
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-lg border-4 border-card flex-shrink-0 mx-auto sm:mx-0">
                  <Image
                    src={image.imageUrl}
                    alt={`Portrait of ${tutor.name}`}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                    sizes="224px"
                  />
                </div>
              )}
              <div className="flex-grow text-center sm:text-left">
                <h1 className="font-headline text-4xl font-bold">{tutor.name}</h1>
                <p className="text-muted-foreground mt-1 text-lg">{tutor.qualifications}</p>
                <div className="flex items-center justify-center sm:justify-start gap-2 mt-3">
                  {averageRating > 0 && <StarRating rating={averageRating} />}
                  <span className="text-sm text-muted-foreground">({tutor.reviews.length} reviews)</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 justify-center sm:justify-start">
                  {tutor.subjects.map(subject => (
                    <Badge key={subject} variant="secondary" className="text-sm">{subject}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-8">
              <div>
                <h2 className="font-headline text-2xl font-semibold mb-3">About Me</h2>
                <p className="text-foreground/80 leading-relaxed">{tutor.bio}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary"><Briefcase /></div>
                  <div>
                    <h3 className="font-semibold">Experience</h3>
                    <p className="text-muted-foreground">{tutor.experience}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary"><GraduationCap /></div>
                  <div>
                    <h3 className="font-semibold">Availability</h3>
                    <p className="text-muted-foreground">{tutor.availability.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="font-headline text-2xl font-semibold mb-6">Student Reviews</h2>
              <div className="space-y-6">
                {tutor.reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column (Booking Card) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <BookingForm tutor={tutor} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
