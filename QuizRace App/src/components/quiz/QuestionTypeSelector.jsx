import React from 'react';
import { Card } from "@/components/ui/card";
import { CheckSquare, ListChecks, ToggleLeft } from "lucide-react";

const QUESTION_TYPES = [
  {
    id: 'multiple_choice',
    title: 'Multiple Choice',
    description: 'Choose one of the following',
    icon: CheckSquare,
    color: 'bg-violet-100 text-violet-600',
  },
  {
    id: 'multi_select',
    title: 'Multi Select',
    description: 'Choose one or more',
    icon: ListChecks,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'true_false',
    title: 'True or False',
    description: 'For facts',
    icon: ToggleLeft,
    color: 'bg-emerald-100 text-emerald-600',
  },
];

export default function QuestionTypeSelector({ onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {QUESTION_TYPES.map(type => (
        <Card
          key={type.id}
          onClick={() => onSelect(type.id)}
          className="p-5 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all border-2 border-transparent hover:border-primary/30 text-center"
        >
          <div className={`mx-auto w-14 h-14 rounded-2xl ${type.color} flex items-center justify-center mb-3`}>
            <type.icon className="h-7 w-7" />
          </div>
          <h3 className="font-bold text-foreground">{type.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
        </Card>
      ))}
    </div>
  );
}