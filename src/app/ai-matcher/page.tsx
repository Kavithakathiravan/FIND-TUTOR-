'use client';

import MatcherForm from '@/components/ai/MatcherForm';
import { motion } from 'framer-motion';

export default function AiMatcherPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          AI Tutor Matcher
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Let our AI find the perfect tutor for you based on your unique needs.
        </motion.p>
      </div>
      <MatcherForm />
    </div>
  );
}
