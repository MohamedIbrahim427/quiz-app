import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, XCircle, Users, BarChart3 } from "lucide-react";
import AvatarRenderer from "../avatar/AvatarRenderer";

export default function TeacherDashboard({ session, quiz, onNextQuestion, onFinish }) {
  const currentIndex = session?.current_question_index || 0;
  const questions = quiz?.questions || [];
  const currentQuestion = questions[currentIndex];
  const players = session?.players || [];
  const answers = session?.answers || [];
  const isLastQuestion = currentIndex >= questions.length - 1;

  // Get answers for current question
  const currentAnswers = answers.filter(a => a.question_id === currentQuestion?.id);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Question Header */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="secondary" className="text-sm">Q{currentIndex + 1} / {questions.length}</Badge>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{currentAnswers.length}/{players.length} answered</span>
          </div>
        </div>
        <h2 className="text-xl font-bold text-foreground">{currentQuestion?.question_text}</h2>
      </Card>

      {/* Player Answers */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-foreground">Player Responses</h3>
        </div>
        <div className="space-y-2">
          {players.map(player => {
            const playerAnswer = currentAnswers.find(a => a.user_id === player.user_id);
            const answered = !!playerAnswer;

            return (
              <div key={player.user_id} className={`flex items-center gap-3 p-3 rounded-xl ${
                !answered ? 'bg-muted/30' : playerAnswer.is_correct ? 'bg-emerald-50' : 'bg-red-50'
              }`}>
                <AvatarRenderer avatar={player.avatar} size={36} />
                <span className="font-medium text-foreground flex-1">{player.name}</span>
                {answered ? (
                  <>
                    {playerAnswer.is_correct ? (
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500" />
                    )}
                    <span className="font-bold text-sm">{playerAnswer.points_earned} pts</span>
                  </>
                ) : (
                  <Badge variant="secondary" className="text-xs">Waiting...</Badge>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Next/Finish Button */}
      <Button
        onClick={isLastQuestion ? onFinish : onNextQuestion}
        disabled={currentAnswers.length < players.length}
        className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
      >
        {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        <ArrowRight className="h-5 w-5" />
      </Button>
    </div>
  );
}