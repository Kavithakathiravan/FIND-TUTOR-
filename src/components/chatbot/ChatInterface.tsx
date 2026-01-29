'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { sendMessage, ChatState } from '@/lib/actions';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LoaderCircle, Send, User, Bot } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { nanoid } from 'nanoid';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';


export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

const INITIAL_STATE: ChatState = {
    messages: [{
        id: nanoid(),
        role: 'model',
        content: 'Which subject do you want to chat with me?'
    }],
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending} variant="accent">
      {pending ? (
        <LoaderCircle className="h-5 w-5 animate-spin" />
      ) : (
        <Send className="h-5 w-5" />
      )}
       <span className="sr-only">Send message</span>
    </Button>
  );
}

export default function ChatInterface() {
  const { user } = useAuth();
  const [state, formAction] = useFormState(sendMessage, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.messages]);

  return (
    <div className="flex flex-col h-[70vh] max-w-3xl mx-auto bg-card border rounded-lg shadow-lg">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence>
          {state.messages.map((message, index) => (
            <motion.div
              key={message.id}
              layout
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -50 }}
              transition={{
                opacity: { duration: 0.2 },
                layout: {
                  type: "spring",
                  bounce: 0.4,
                  duration: index * 0.05 + 0.2,
                },
              }}
              className={cn(
                "flex items-start gap-4 max-w-[85%]",
                message.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              )}
            >
              <Avatar className="shadow">
                 {message.role === 'user' ? (
                   <AvatarFallback>{user?.displayName?.charAt(0) || 'U'}</AvatarFallback>
                 ) : (
                    <AvatarFallback className="bg-primary text-primary-foreground"><Bot /></AvatarFallback>
                 )}
              </Avatar>
              <div className={cn(
                "rounded-lg px-4 py-3 text-card-foreground",
                message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
              )}>
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
         <div ref={messagesEndRef} />
      </div>
      <div className="p-4 bg-background/50 border-t">
        <form
          ref={formRef}
          action={async (formData) => {
            formAction(formData);
            formRef.current?.reset();
          }}
          className="flex items-center gap-2"
        >
          <Input
            name="message"
            placeholder={state.subject ? `Ask about ${state.subject}...` : "Tell me a subject..."}
            className="flex-1 text-base"
            autoComplete="off"
            required
          />
          <SubmitButton />
        </form>
        {state.error && <p className="text-destructive text-sm mt-2">{state.error}</p>}
      </div>
    </div>
  );
}
