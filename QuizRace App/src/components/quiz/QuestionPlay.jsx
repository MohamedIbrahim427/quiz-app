import React, { useState, useEffect } from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Star, Check, Send } from "lucide-react";
import { motion } from "framer-motion";

const CHOICE_COLORS = [
  'bg-red-500 hover:bg-red-600 border-red-600',
  'bg-blue-500 hover:bg-blue-600 border-blue-600',
  'bg-amber-500 hover:bg-amber-600 border-amber-600',
  'bg-emerald-500 hover:bg-emerald-600 border-emerald-600',
  'bg-purple-500 hover:bg-purple-600 border-purple-600',
  'bg-pink-500 hover:bg-pink-600 border-pink-600',
];

export default function QuestionPlay({ question, questionIndex, totalQuestions, onAnswer }) {
  const [selected, setSelected] = useState([]);
  const [timeLeft, setTimeLeft] = useState(question.time_limit || 30);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelected([]);
    setSubmitted(false);
    setTimeLeft(question.time_limit || 30);
  }, [question.id]);

  useEffect(() => {
    if (submitted || timeLeft <= 0) {
      if (timeLeft <= 0 && !submitted) handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, submitted]);

  const toggleChoice = (choiceId) => {
    if (submitted) return;
    if (question.allow_multi_select) {
      setSelected(prev => prev.includes(choiceId) ? prev.filter(id => id !== choiceId) : [...prev, choiceId]);
    } else {
      setSelected([choiceId]);
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    const correctIds = question.choices.filter(c => c.is_correct).map(c => c.id);
    const isCorrect = correctIds.length === selected.length && correctIds.every(id => selected.includes(id));
    onAnswer({
      question_id: question.id,
      selected_choices: selected,
      is_correct: isCorrect,
      points_earned: isCorrect ? question.points : 0,
      time_taken: (question.time_limit || 30) - timeLeft,
    });
  };

  const timerPercent = (timeLeft / (question.time_limit || 30)) * 100;
  const timerColor = timeLeft > 10 ? 'bg-primary' : timeLeft > 5 ? 'bg-amber-500' : 'bg-destructive';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Badge variant="secondary" className="text-sm font-semibold">
          Q{questionIndex + 1} / {totalQuestions}
        </Badge>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Star className="h-4 w-4 text-chart-4" />
            <span className="text-sm font-bold">{question.points} pts</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className={`text-lg font-bold ${timeLeft <= 5 ? 'text-destructive animate-pulse' : 'text-foreground'}`}>
              {timeLeft}s
            </span>
          </div>
        </div>
      </div>

      {/* Timer bar */}
      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${timerColor} rounded-full`}
          initial={{ width: '100%' }}
          animate={{ width: `${timerPercent}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Question */}
      <Card className="p-8 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">{question.question_text}</h2>
      </Card>

      {/* Choices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.choices.map((choice, i) => {
          const isSelected = selected.includes(choice.id);
          const showResult = submitted;
          
          return (
            <motion.button
              key={choice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => toggleChoice(choice.id)}
              disabled={submitted}
              className={`p-5 rounded-2xl text-white font-bold text-lg transition-all text-left relative ${
                CHOICE_COLORS[i % CHOICE_COLORS.length]
              } ${isSelected ? 'ring-4 ring-white/50 scale-[1.02]' : ''} ${
                showResult && choice.is_correct ? 'ring-4 ring-emerald-300' : ''
              } ${showResult && isSelected && !choice.is_correct ? 'opacity-50' : ''} disabled:cursor-not-allowed`}
            >
              <span>{choice.text}</span>
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-white/30 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Submit */}
      {!submitted && selected.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Button onClick={handleSubmit} className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Send className="h-5 w-5" /> Submit Answer
          </Button>
        </motion.div>
      )}

      {submitted && (
        <div className="text-center py-4">
          <p className="text-muted-foreground">Waiting for other players...</p>
        </div>
      )}
    </div>
  );
}