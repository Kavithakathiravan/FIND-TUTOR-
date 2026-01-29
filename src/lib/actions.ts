'use server';

import { automatedTutorMatching, AutomatedTutorMatchingInput } from '@/ai/flows/automated-tutor-matching';
import { z } from 'zod';

const schema = z.object({
    learningGoals: z.string().min(10, "Please describe your learning goals in at least 10 characters."),
    subjectRequirements: z.string().min(10, "Please describe your subject requirements in at least 10 characters."),
});

export type FormState = {
  message: string;
  recommendations?: string[];
  errors?: {
    learningGoals?: string[];
    subjectRequirements?: string[];
  }
} | null;

export async function getTutorRecommendations(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
    const validatedFields = schema.safeParse({
        learningGoals: formData.get('learningGoals'),
        subjectRequirements: formData.get('subjectRequirements'),
    });

    if (!validatedFields.success) {
        return {
            message: "Failed to validate fields.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }
  
    const input: AutomatedTutorMatchingInput = validatedFields.data;

    try {
        const result = await automatedTutorMatching(input);
        if (result.tutorRecommendations && result.tutorRecommendations.length > 0) {
            return { message: "Here are your recommended tutors!", recommendations: result.tutorRecommendations };
        }
        return { message: "We couldn't find any specific recommendations. Try broadening your criteria." };
    } catch (e) {
        console.error(e);
        return { message: 'An error occurred while matching tutors. Please try again.' };
    }
}
