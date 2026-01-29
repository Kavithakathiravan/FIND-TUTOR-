import type { Tutor } from './types';

export const tutors: Tutor[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    qualifications: 'Ph.D. in Mathematics',
    experience: '10+ years of university-level teaching.',
    subjects: ['Mathematics', 'Physics'],
    availability: ['Weekdays', 'Evenings'],
    price: 60,
    imageId: 'tutor1',
    bio: 'A passionate mathematician with a decade of experience in academia. I specialize in making complex concepts in calculus and algebra accessible and understandable. My teaching style is patient and tailored to each student\'s unique learning pace.',
    reviews: [
      { id: 1, name: 'Alex Johnson', rating: 5, comment: 'Dr. Reed is amazing! My calculus grades have improved dramatically.', avatarId: 'avatar1' },
      { id: 2, name: 'Samantha Lee', rating: 4.5, comment: 'Very knowledgeable and patient. Highly recommend for advanced physics.', avatarId: 'avatar2' },
    ],
  },
  {
    id: '2',
    name: 'Mr. Ben Carter',
    qualifications: 'M.S. in Computer Science',
    experience: '5 years as a software engineer and coding bootcamp instructor.',
    subjects: ['Computer Science', 'History'],
    availability: ['Weekends', 'Afternoons'],
    price: 50,
    imageId: 'tutor2',
    bio: 'From the complexities of history to the logic of code, I enjoy helping students connect the dots. With a background in software engineering, I bring a practical, hands-on approach to tutoring, especially for subjects like Python, Java, and web development.',
    reviews: [
      { id: 1, name: 'Michael Chen', rating: 5, comment: 'Ben made programming fun and easy to learn. I finally understand data structures!', avatarId: 'avatar3' },
    ],
  },
  {
    id: '3',
    name: 'Chloe Davis',
    qualifications: 'B.A. in English Literature',
    experience: 'Certified English teacher with 7 years in high schools.',
    subjects: ['English'],
    availability: ['Weekdays', 'Mornings'],
    price: 45,
    imageId: 'tutor3',
    bio: 'I believe that strong communication skills are the key to success. My goal is to help students find their voice through literature and writing. I specialize in essay writing, literary analysis, and SAT/ACT prep.',
    reviews: [
      { id: 1, name: 'Emily Rodriguez', rating: 5, comment: 'Chloe helped me so much with my college application essays. She\'s a fantastic writing coach.', avatarId: 'avatar4' },
      { id: 2, name: 'David Smith', rating: 5, comment: 'My confidence in writing has soared. Thank you!', avatarId: 'avatar1' },
    ],
  },
  {
    id: '4',
    name: 'Dr. Marcus Imari',
    qualifications: 'Ph.D. in Chemistry',
    experience: '15 years as a research scientist and professor.',
    subjects: ['Chemistry', 'Biology'],
    availability: ['Evenings', 'Weekends'],
    price: 75,
    imageId: 'tutor4',
    bio: 'The world of molecules is fascinating, and I love sharing that passion with my students. I have extensive experience in both organic and inorganic chemistry and can assist with lab work, exam prep, and research projects.',
    reviews: [
      { id: 1, name: 'Jessica Taylor', rating: 4, comment: 'Dr. Imari explains organic chemistry in a way that actually makes sense.', avatarId: 'avatar2' },
    ],
  },
  {
    id: '5',
    name: 'Sophie Dubois',
    qualifications: 'Native French Speaker, M.A. in Linguistics',
    experience: 'Language instructor for 8 years.',
    subjects: ['English'],
    availability: ['Mornings', 'Afternoons'],
    price: 40,
    imageId: 'tutor5',
    bio: 'Bonjour! Learning a new language is an adventure. As a native French speaker and linguistics enthusiast, I offer immersive and culturally rich lessons for all levels, from beginners to advanced speakers looking to perfect their accent.',
    reviews: [
        { id: 1, name: 'Liam Wilson', rating: 5, comment: 'Best language tutor I\'ve ever had. Lessons are always fun and engaging.', avatarId: 'avatar3'},
    ],
  },
  {
    id: '6',
    name: 'David Chen',
    qualifications: 'B.S. in Biology',
    experience: '4 years as a pre-med tutor and lab assistant.',
    subjects: ['Biology', 'Chemistry'],
    availability: ['Weekdays', 'Weekends'],
    price: 35,
    imageId: 'tutor6',
    bio: 'As a recent graduate on the pre-med track, I have a fresh and relatable perspective on the challenges of high school and early college science courses. I excel at breaking down MCAT-level biology and chemistry topics.',
    reviews: [
      { id: 1, name: 'Olivia Brown', rating: 4.5, comment: 'David was a huge help for my MCAT prep. He knows his stuff!', avatarId: 'avatar4' },
    ],
  },
];

export const getTutors = async (): Promise<Tutor[]> => {
  // Simulate API delay
  return new Promise(resolve => setTimeout(() => resolve(tutors), 500));
};

export const getTutorById = async (id: string): Promise<Tutor | undefined> => {
    // Simulate API delay
  return new Promise(resolve => setTimeout(() => resolve(tutors.find((tutor) => tutor.id === id)), 300));
};

export const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Computer Science"];
export const availability = ["Weekdays", "Weekends", "Mornings", "Afternoons", "Evenings"];
export const priceRanges = [
    { value: '0-40', label: '$0 - $40' },
    { value: '40-60', label: '$40 - $60' },
    { value: '60-80', label: '$60 - $80' },
    { value: '80-1000', label: '$80+' },
];
