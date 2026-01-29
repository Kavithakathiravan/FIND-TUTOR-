export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  avatarId: string;
}

export interface Tutor {
  id: string;
  name: string;
  qualifications: string;
  experience: string;
  subjects: string[];
  availability: string[];
  price: number;
  reviews: Review[];
  imageId: string;
  bio: string;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}
