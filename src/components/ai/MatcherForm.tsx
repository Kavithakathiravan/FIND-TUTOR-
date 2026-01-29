'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getTutorRecommendations, MatcherState } from '@/lib/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Wand2, UserCheck, LoaderCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const initialState: MatcherState = null;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending} variant="accent">
      {pending ? (
        <>
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Matching...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Find My Tutor
        </>
      )}
    </Button>
  );
}

export default function MatcherForm() {
    const [state, formAction] = useFormState(getTutorRecommendations, initialState);
    const { toast } = useToast();

    useEffect(() => {
        if (state?.message && state.errors) {
            toast({
                title: 'Oops!',
                description: 'Please check the form for errors.',
                variant: 'destructive',
            });
        }
    }, [state, toast]);


    return (
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Tell Us What You Need</CardTitle>
                    <CardDescription>The more detail you provide, the better the match.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="learningGoals" className="font-medium">Your Learning Goals</label>
                            <Textarea
                                id="learningGoals"
                                name="learningGoals"
                                placeholder="e.g., 'I want to improve my calculus grade from a B to an A' or 'Prepare for the AP Physics exam'"
                                rows={5}
                                required
                                className="text-base"
                                aria-invalid={!!state?.errors?.learningGoals}
                                aria-describedby="learningGoals-error"
                            />
                            {state?.errors?.learningGoals && <p id="learningGoals-error" className="text-sm text-destructive">{state.errors.learningGoals[0]}</p>}
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="subjectRequirements" className="font-medium">Tutor Preferences</label>
                            <Textarea
                                id="subjectRequirements"
                                name="subjectRequirements"
                                placeholder="e.g., 'A tutor with a PhD in Mathematics' or 'Someone experienced with teaching students with ADHD'"
                                rows={5}
                                required
                                className="text-base"
                                aria-invalid={!!state?.errors?.subjectRequirements}
                                aria-describedby="subjectRequirements-error"
                            />
                            {state?.errors?.subjectRequirements && <p id="subjectRequirements-error" className="text-sm text-destructive">{state.errors.subjectRequirements[0]}</p>}
                        </div>
                        <SubmitButton />
                    </form>
                </CardContent>
            </Card>

            <div className="lg:sticky top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={state?.recommendations ? 'results' : 'placeholder'}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {state?.recommendations ? (
                      <Card className="w-full shadow-lg bg-primary/10 border-primary">
                          <CardHeader>
                              <CardTitle className="flex items-center gap-2">
                                  <UserCheck className="text-primary" />
                                  Tutor Recommendations
                              </CardTitle>
                          </CardHeader>
                          <CardContent>
                              <ul className="space-y-2 list-disc list-inside">
                                  {state.recommendations.map((rec, index) => (
                                      <li key={index} className="text-foreground">{rec}</li>
                                  ))}
                              </ul>
                          </CardContent>
                      </Card>
                  ) : (
                      <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg h-full flex flex-col justify-center items-center min-h-[400px]">
                          <Wand2 className="mx-auto h-12 w-12 mb-4" />
                          <h3 className="font-semibold text-lg text-foreground">Recommendations Appear Here</h3>
                          <p>Fill out the form and let our AI work its magic!</p>
                      </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
        </div>
    );
}
