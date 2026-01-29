'use client';

import ChatInterface from '@/components/chatbot/ChatInterface';
import { motion } from 'framer-motion';

export default function ChatbotPage() {
  return (
    <div className="container mx-auto px-4 py-8">
       <div className="text-center mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Subject Tutor Chatbot
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Your personal AI tutor. Start by telling it which subject you want help with.
        </motion.p>
      </div>
      <ChatInterface />
    </div>
  );
}
