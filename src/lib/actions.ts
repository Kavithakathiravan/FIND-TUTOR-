'use server';

import { automatedTutorMatching, AutomatedTutorMatchingInput } from '@/ai/flows/automated-tutor-matching';
import { subjectTutor, SubjectTutorInput } from '@/ai/flows/subject-tutor-flow';
import { Message } from '@/components/chatbot/ChatInterface';
import { z } from 'zod';
import { nanoid } from 'nanoid';

const matcherSchema = z.object({
    learningGoals: z.string().min(10, "Please describe your learning goals in at least 10 characters."),
    subjectRequirements: z.string().min(10, "Please describe your subject requirements in at least 10 characters."),
});

export type MatcherState = {
  message: string;
  recommendations?: string[];
  errors?: {
    learningGoals?: string[];
    subjectRequirements?: string[];
  }
} | null;

export async function getTutorRecommendations(
  prevState: MatcherState,
  formData: FormData
): Promise<MatcherState> {
    const validatedFields = matcherSchema.safeParse({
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


// Chatbot Action
const chatSchema = z.object({
    message: z.string().min(1, "Message cannot be empty."),
});

export type ChatState = {
    messages: Message[];
    subject?: string;
    error?: string;
};

const INITIAL_CHAT_STATE: ChatState = {
    messages: [{
        id: nanoid(),
        role: 'model',
        content: 'Which subject do you want to chat with me?'
    }],
    subject: undefined
};

const STOP_WORDS = ["STOP", "END", "EXIT", "CHANGE SUBJECT"];

export async function sendMessage(
  state: ChatState | undefined,
  formData: FormData
): Promise<ChatState> {
    const currentState = state ?? INITIAL_CHAT_STATE;

    const validatedFields = chatSchema.safeParse({
        message: formData.get('message'),
    });

    if (!validatedFields.success) {
        return {
            ...currentState,
            error: "Message cannot be empty."
        };
    }
    const { message: userInput } = validatedFields.data;

    const userMessage: Message = {
      id: nanoid(),
      role: 'user',
      content: userInput,
    };

    let newMessages = [...currentState.messages, userMessage];
    let newSubject = currentState.subject;

    // Handle setting the subject
    if (!currentState.subject) {
        newSubject = userInput;
        const modelMessage: Message = {
            id: nanoid(),
            role: 'model',
            content: `Great! I'll now act as a tutor for ${newSubject}. What would you like to discuss?`
        };
        newMessages.push(modelMessage);
        return { messages: newMessages, subject: newSubject };
    }
    
    // Handle resetting the subject
    if (STOP_WORDS.includes(userInput.toUpperCase().trim())) {
        const modelMessage: Message = {
            id: nanoid(),
            role: 'model',
            content: 'Which subject do you want to chat with me?'
        };
        newMessages.push(modelMessage);
        return { messages: newMessages, subject: undefined };
    }

    const history = newMessages.map(msg => ({
        role: msg.role,
        content: msg.content,
    }));
    
    const input: SubjectTutorInput = {
        history: history,
        subject: newSubject,
    };

    try {
        const result = await subjectTutor(input);
        const modelMessage: Message = {
            id: nanoid(),
            role: 'model',
            content: result.response,
        };
        newMessages.push(modelMessage);
        return {
            messages: newMessages,
            subject: newSubject,
        };
    } catch (e) {
        console.error(e);
        const errorMessage: Message = {
            id: nanoid(),
            role: 'model',
            content: 'An error occurred while getting a response. Please try again.',
        };
        newMessages.push(errorMessage);
        return {
            ...currentState,
            messages: newMessages,
        };
    }
}
