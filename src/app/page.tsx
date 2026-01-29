"use client";

import { useState, useMemo, useEffect } from 'react';
import type { Tutor } from '@/lib/types';
import { tutors as allTutors, subjects, priceRanges, availability as allAvailabilityOptions } from '@/lib/data';
import FilterControls from '@/components/tutors/FilterControls';
import TutorCard from '@/components/tutors/TutorCard';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimatePresence, motion } from 'framer-motion';

export default function Home() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');

  useEffect(() => {
    // In a real app, this would be an API call.
    // We add a small delay to simulate network latency.
    const timer = setTimeout(() => {
      setTutors(allTutors);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const filteredTutors = useMemo(() => {
    let result = tutors;

    if (searchQuery) {
      result = result.filter(tutor =>
        tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tutor.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (subjectFilter !== 'all') {
      result = result.filter(tutor => tutor.subjects.includes(subjectFilter));
    }
    
    if (availabilityFilter !== 'all') {
      result = result.filter(tutor => tutor.availability.includes(availabilityFilter));
    }

    if (priceFilter !== 'all') {
      const [min, max] = priceFilter.split('-').map(Number);
      result = result.filter(tutor => {
        if (max) {
          return tutor.price >= min && tutor.price <= max;
        }
        return tutor.price >= min;
      });
    }

    return result;
  }, [searchQuery, subjectFilter, availabilityFilter, priceFilter, tutors]);

  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Find Your Perfect Tutor
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Connect with expert tutors for personalized learning.
        </motion.p>
      </div>

      <FilterControls
        subjects={subjects}
        availabilityOptions={allAvailabilityOptions}
        priceRanges={priceRanges}
        onSearchChange={setSearchQuery}
        onSubjectChange={setSubjectFilter}
        onAvailabilityChange={setAvailabilityFilter}
        onPriceChange={setPriceFilter}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <AnimatePresence>
          {filteredTutors.length > 0 ? (
            filteredTutors.map((tutor, i) => {
              const image = getImage(tutor.imageId);
              return (
                <TutorCard
                  key={tutor.id}
                  tutor={tutor}
                  imageUrl={image?.imageUrl}
                  imageHint={image?.imageHint}
                  index={i}
                />
              );
            })
          ) : (
            tutors.length > 0 && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center text-muted-foreground py-16">
                  No tutors found matching your criteria.
              </motion.p>
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
