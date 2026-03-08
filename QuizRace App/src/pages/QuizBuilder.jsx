import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from "@/utils";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Plus, Pencil, Trash2, GripVertical, Clock, Star } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import QuestionTypeSelector from "../components/quiz/QuestionTypeSelector";
import QuestionEditor from "../components/quiz/QuestionEditor";

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export default function QuizBuilder() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const quizType = urlParams.get('type') || 'assessment';

  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([]);
  const [editingMode, setEditingMode] = useState(null); // null | 'select_type' | 'editing'
  const [selectedType, setSelectedType] = useState(null);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setEditingMode('editing');
    setEditingQuestion(null);
  };

  const handleSaveQuestion = (question) => {
    const existingIndex = questions.findIndex(q => q.id === question.id);
    if (existingIndex >= 0) {
      const updated = [...questions];
      updated[existingIndex] = question;
      setQuestions(updated);
    } else {
      setQuestions([...questions, question]);
    }
    setEditingMode(null);
    setSelectedType(null);
    setEditingQuestion(null);
    toast.success('Question saved!');
  };

  const handleEditQuestion = (question) => {
    setSelectedType(question.type);
    setEditingQuestion(question);
    setEditingMode('editing');
  };

  const handleDeleteQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
    toast.success('Question deleted');
  };

  const handleStartQuiz = async () => {
    if (!title.trim()) { toast.error('Please add a quiz title'); return; }
    if (questions.length === 0) { toast.error('Add at least one question'); return; }

    const user = await base44.auth.me();
    const roomCode = generateRoomCode();

    const quiz = await base44.entities.Quiz.create({
      title,
      quiz_type: quizType,
      room_code: roomCode,
      status: 'active',
      questions,
    });

    const session = await base44.entities.QuizSession.create({
      quiz_id: quiz.id,
      room_code: roomCode,
      status: 'waiting',
      current_question_index: 0,
      players: [],
      answers: [],
      host_email: user.email,
    });

    navigate(createPageUrl('QuizRoom') + `?sessionId=${session.id}&role=teacher`);
  };

  const typeLabels = { multiple_choice: 'Multiple Choice', multi_select: 'Multi Select', true_false: 'True / False' };

  if (editingMode === 'editing' && selectedType) {
    return (
      <div className="max-w-3xl mx-auto">
        <QuestionEditor
          questionType={selectedType}
          editingQuestion={editingQuestion}
          onSave={handleSaveQuestion}
          onCancel={() => { setEditingMode(null); setSelectedType(null); setEditingQuestion(null); }}
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold text-foreground">Build Your Quiz</h1>
        <Input
          placeholder="Quiz title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-xl font-bold border-none bg-transparent shadow-none focus-visible:ring-0 px-0 placeholder:text-muted-foreground/50"
        />
      </div>

      {/* Question List */}
      <div className="space-y-3">
        <AnimatePresence>
          {questions.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Card className="p-4 flex items-center gap-3 group hover:shadow-md transition-shadow">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{q.question_text}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">{typeLabels[q.type]}</Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Star className="h-3 w-3" />{q.points} pts</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{q.time_limit}s</span>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="icon" onClick={() => handleEditQuestion(q)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteQuestion(q.id)} className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Question */}
      {editingMode === 'select_type' ? (
        <div className="space-y-3">
          <h3 className="font-bold text-foreground">Choose question type</h3>
          <QuestionTypeSelector onSelect={handleTypeSelect} />
        </div>
      ) : (
        <Button
          variant="outline"
          onClick={() => setEditingMode('select_type')}
          className="w-full gap-2 border-dashed h-14 text-base"
        >
          <Plus className="h-5 w-5" /> Add Question
        </Button>
      )}

      {/* Start Quiz */}
      {questions.length > 0 && (
        <Button onClick={handleStartQuiz} className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-xl shadow-primary/25">
          <Play className="h-5 w-5" /> Start Quiz ({questions.length} questions)
        </Button>
      )}
    </div>
  );
}