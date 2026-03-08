import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, Plus, Trash2, Save, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const POINT_OPTIONS = [1, 2, 3, 5, 10];
const TIME_OPTIONS = [10, 15, 20, 30, 45, 60, 90, 120];

export default function QuestionEditor({ questionType, onSave, onCancel, editingQuestion }) {
  const isTrueFalse = questionType === 'true_false';
  
  const [questionText, setQuestionText] = useState(editingQuestion?.question_text || '');
  const [choices, setChoices] = useState(
    editingQuestion?.choices || 
    (isTrueFalse 
      ? [
          { id: '1', text: 'True', is_correct: false },
          { id: '2', text: 'False', is_correct: false },
        ]
      : [
          { id: '1', text: '', is_correct: false },
          { id: '2', text: '', is_correct: false },
          { id: '3', text: '', is_correct: false },
          { id: '4', text: '', is_correct: false },
        ])
  );
  const [allowMultiSelect, setAllowMultiSelect] = useState(editingQuestion?.allow_multi_select || questionType === 'multi_select');
  const [points, setPoints] = useState(String(editingQuestion?.points || 1));
  const [timeLimit, setTimeLimit] = useState(String(editingQuestion?.time_limit || 30));

  const choiceColors = ['bg-red-50 border-red-200', 'bg-blue-50 border-blue-200', 'bg-amber-50 border-amber-200', 'bg-emerald-50 border-emerald-200', 'bg-purple-50 border-purple-200', 'bg-pink-50 border-pink-200'];

  const toggleCorrect = (index) => {
    const updated = [...choices];
    if (!allowMultiSelect && questionType !== 'multi_select') {
      updated.forEach((c, i) => c.is_correct = i === index);
    } else {
      updated[index].is_correct = !updated[index].is_correct;
    }
    setChoices(updated);
  };

  const addChoice = () => {
    setChoices([...choices, { id: String(Date.now()), text: '', is_correct: false }]);
  };

  const removeChoice = (index) => {
    if (choices.length <= 2) return;
    setChoices(choices.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!questionText.trim()) return;
    if (!choices.some(c => c.is_correct)) return;

    onSave({
      id: editingQuestion?.id || String(Date.now()),
      type: questionType,
      question_text: questionText,
      choices,
      allow_multi_select: allowMultiSelect,
      points: Number(points),
      time_limit: Number(timeLimit),
    });
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={onCancel} className="gap-2 text-muted-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to questions
      </Button>

      <Card className="p-6 space-y-6">
        {/* Question Text */}
        <div>
          <Label className="text-base font-bold mb-2 block">Question</Label>
          <Textarea
            placeholder="Type your question here..."
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            className="text-lg min-h-[100px] resize-none"
          />
        </div>

        {/* Choices */}
        <div className="space-y-3">
          <Label className="text-base font-bold">Choices</Label>
          {choices.map((choice, index) => (
            <motion.div
              key={choice.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                choice.is_correct ? 'border-primary bg-primary/5 shadow-md' : choiceColors[index % choiceColors.length]
              }`}
            >
              <button
                onClick={() => toggleCorrect(index)}
                className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                  choice.is_correct
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                }`}
              >
                <Check className="h-4 w-4" />
              </button>
              {isTrueFalse ? (
                <span className="font-semibold text-foreground flex-1">{choice.text}</span>
              ) : (
                <Input
                  value={choice.text}
                  onChange={(e) => {
                    const updated = [...choices];
                    updated[index].text = e.target.value;
                    setChoices(updated);
                  }}
                  placeholder={`Choice ${index + 1}`}
                  className="flex-1 border-none bg-transparent shadow-none focus-visible:ring-0 text-base"
                />
              )}
              {!isTrueFalse && choices.length > 2 && (
                <Button variant="ghost" size="icon" onClick={() => removeChoice(index)} className="shrink-0 text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </motion.div>
          ))}
          {!isTrueFalse && (
            <Button variant="outline" onClick={addChoice} className="w-full gap-2 border-dashed">
              <Plus className="h-4 w-4" /> Add Choice
            </Button>
          )}
        </div>

        {/* Settings Row */}
        <div className="flex flex-wrap items-end gap-4 pt-4 border-t border-border">
          {!isTrueFalse && (
            <div className="flex items-center gap-3">
              <Switch
                checked={allowMultiSelect}
                onCheckedChange={setAllowMultiSelect}
                id="multi-select"
              />
              <Label htmlFor="multi-select" className="text-sm">Allow multi-select</Label>
            </div>
          )}

          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Points</Label>
            <Select value={points} onValueChange={setPoints}>
              <SelectTrigger className="w-24">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {POINT_OPTIONS.map(p => (
                  <SelectItem key={p} value={String(p)}>{p} pts</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Time Limit</Label>
            <Select value={timeLimit} onValueChange={setTimeLimit}>
              <SelectTrigger className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TIME_OPTIONS.map(t => (
                  <SelectItem key={t} value={String(t)}>{t} sec</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="ml-auto">
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 px-6">
              <Save className="h-4 w-4" /> Save Question
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}