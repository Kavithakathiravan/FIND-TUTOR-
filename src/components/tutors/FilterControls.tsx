"use client"

import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

type FilterControlsProps = {
  subjects: string[];
  availabilityOptions: string[];
  priceRanges: { value: string; label: string }[];
  onSearchChange: (value: string) => void;
  onSubjectChange: (value: string) => void;
  onAvailabilityChange: (value: string) => void;
  onPriceChange: (value: string) => void;
};

export default function FilterControls({
  subjects,
  availabilityOptions,
  priceRanges,
  onSearchChange,
  onSubjectChange,
  onAvailabilityChange,
  onPriceChange
}: FilterControlsProps) {
  return (
    <div className="p-4 bg-card rounded-lg shadow-md border">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name or subject..."
            className="pl-10"
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search for tutors"
          />
        </div>
        <Select onValueChange={onSubjectChange} defaultValue="all">
          <SelectTrigger aria-label="Filter by subject">
            <SelectValue placeholder="Filter by subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {subjects.map((subject) => (
              <SelectItem key={subject} value={subject}>
                {subject}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select onValueChange={onAvailabilityChange} defaultValue="all">
          <SelectTrigger aria-label="Filter by availability">
            <SelectValue placeholder="Filter by availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Availabilities</SelectItem>
            {availabilityOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select onValueChange={onPriceChange} defaultValue="all">
          <SelectTrigger aria-label="Filter by price range">
            <SelectValue placeholder="Filter by price" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Price</SelectItem>
            {priceRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
