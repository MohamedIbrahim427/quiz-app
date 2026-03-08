import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Flashcards() {
  const { data: quizzes } = useQuery({
    queryKey: ['flashcard-quizzes'],
    queryFn: () => base44.entities.Quiz.filter({ status: 'active' }),
    initialData: [],
  });

  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const questions = selectedQuiz?.questions || [];
  const current = questions[currentIndex];

  if (!selectedQuiz) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-extrabold text-foreground">Flashcards</h1>
        <p className="text-muted-foreground">Review questions from completed quizzes</p>

        {quizzes.length === 0 ? (
          <Card className="p-12 text-center">
            <Layers className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-bold text-foreground text-lg">No flashcards available</h3>
            <p className="text-muted-foreground mt-1">Create a quiz to generate flashcards!</p>
          </Card>
        ) : (
          <div className="grid gap-3">
            {quizzes.map(quiz => (
              <Card
                key={quiz.id}
                onClick={() => { setSelectedQuiz(quiz); setCurrentIndex(0); setFlipped(false); }}
                className="p-5 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <h3 className="font-bold text-foreground">{quiz.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{quiz.questions?.length || 0} cards</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => setSelectedQuiz(null)} className="gap-2">
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
        <span className="text-sm text-muted-foreground font-medium">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      {/* Card */}
      <div className="perspective-1000" style={{ perspective: '1000px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentIndex}-${flipped}`}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card
              onClick={() => setFlipped(!flipped)}
              className="min-h-[300px] p-8 flex flex-col items-center justify-center cursor-pointer hover:shadow-xl transition-shadow"
            >
              {!flipped ? (
                <div className="text-center">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Question</p>
                  <h2 className="text-2xl font-bold text-foreground">{current?.question_text}</h2>
                  <p className="text-sm text-muted-foreground mt-6">Tap to reveal answer</p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-xs uppercase tracking-wider text-primary mb-4">Answer</p>
                  <div className="space-y-2">
                    {current?.choices?.filter(c => c.is_correct).map(c => (
                      <div key={c.id} className="text-xl font-bold text-primary">{c.text}</div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="icon"
          disabled={currentIndex === 0}
          onClick={() => { setCurrentIndex(i => i - 1); setFlipped(false); }}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => setFlipped(false)}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          disabled={currentIndex >= questions.length - 1}
          onClick={() => { setCurrentIndex(i => i + 1); setFlipped(false); }}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}