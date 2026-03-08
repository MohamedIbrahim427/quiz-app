import React from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from "@/utils";
import { Card } from "@/components/ui/card";
import { ClipboardList, Presentation, Video, FileText, Layers, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const QUIZ_TYPES = [
  {
    id: 'assessment',
    title: 'Assessment',
    description: 'Quick & interactive questions',
    icon: ClipboardList,
    color: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-50',
    enabled: true,
  },
  {
    id: 'presentation',
    title: 'Presentation',
    description: 'Slides with questions and whiteboard',
    icon: Presentation,
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-50',
    enabled: false,
  },
  {
    id: 'video',
    title: 'Video',
    description: 'Questions at key points in the video',
    icon: Video,
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
    enabled: false,
  },
  {
    id: 'passage',
    title: 'Passage',
    description: 'Questions based on a passage',
    icon: FileText,
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    enabled: false,
  },
  {
    id: 'flashcards',
    title: 'Flashcards',
    description: 'Questions on front, answers on back',
    icon: Layers,
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    enabled: false,
  },
];

export default function CreateQuiz() {
  const navigate = useNavigate();

  const handleSelect = (type) => {
    if (!type.enabled) return;
    navigate(createPageUrl('QuizBuilder') + `?type=${type.id}`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-foreground">Create a New Quiz</h1>
        <p className="text-muted-foreground">Choose a format to get started</p>
      </div>

      <div className="grid gap-4">
        {QUIZ_TYPES.map((type, i) => (
          <motion.div
            key={type.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card
              onClick={() => handleSelect(type)}
              className={`p-5 flex items-center gap-5 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-0.5 border border-border group ${
                !type.enabled ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${type.color} shadow-lg`}>
                <type.icon className="h-7 w-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-foreground">{type.title}</h3>
                <p className="text-sm text-muted-foreground">{type.description}</p>
                {!type.enabled && <span className="text-xs text-muted-foreground mt-1 inline-block">(Coming Soon)</span>}
              </div>
              {type.enabled && (
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}