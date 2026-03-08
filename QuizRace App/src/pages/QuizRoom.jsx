import React, { useState, useEffect, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from "@/utils";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import WaitingRoom from "../components/quiz/WaitingRoom";
import QuestionPlay from "../components/quiz/QuestionPlay";
import RankingBoard from "../components/quiz/RankingBoard";
import TeacherDashboard from "../components/quiz/TeacherDashboard";

export default function QuizRoom() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get('sessionId');
  const role = urlParams.get('role') || 'student';

  const [session, setSession] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [user, setUser] = useState(null);
  const [hasJoined, setHasJoined] = useState(false);
  const [showRanking, setShowRanking] = useState(false);

  // Load data
  const loadSession = useCallback(async () => {
    if (!sessionId) return;
    const s = await base44.entities.QuizSession.filter({ id: sessionId });
    if (s.length > 0) {
      setSession(s[0]);
      if (!quiz && s[0].quiz_id) {
        const q = await base44.entities.Quiz.filter({ id: s[0].quiz_id });
        if (q.length > 0) setQuiz(q[0]);
      }
    }
  }, [sessionId, quiz]);

  useEffect(() => {
    base44.auth.me().then(u => setUser(u)).catch(() => {});
    loadSession();
  }, []);

  // Poll for updates
  useEffect(() => {
    const interval = setInterval(loadSession, 2000);
    return () => clearInterval(interval);
  }, [loadSession]);

  // Join as student
  useEffect(() => {
    if (!session || !user || role !== 'student' || hasJoined) return;
    const alreadyJoined = session.players?.some(p => p.user_id === user.id);
    if (alreadyJoined) {
      setHasJoined(true);
      return;
    }

    const joinRoom = async () => {
      const updatedPlayers = [...(session.players || []), {
        user_id: user.id,
        name: user.full_name || 'Player',
        email: user.email,
        score: 0,
        avatar: user.avatar || {},
      }];
      await base44.entities.QuizSession.update(session.id, { players: updatedPlayers });
      setHasJoined(true);
      await loadSession();
    };
    joinRoom();
  }, [session, user, role, hasJoined]);

  // Teacher: start quiz
  const handleStart = async () => {
    await base44.entities.QuizSession.update(session.id, { status: 'in_progress', current_question_index: 0 });
    await loadSession();
  };

  // Student: answer question
  const handleAnswer = async (answerData) => {
    if (!user || !session) return;
    const fullAnswer = { ...answerData, user_id: user.id };
    const updatedAnswers = [...(session.answers || []), fullAnswer];

    // Update player score
    const updatedPlayers = (session.players || []).map(p => {
      if (p.user_id === user.id) {
        return { ...p, score: p.score + answerData.points_earned };
      }
      return p;
    });

    await base44.entities.QuizSession.update(session.id, { answers: updatedAnswers, players: updatedPlayers });
    await loadSession();
  };

  // Teacher: next question
  const handleNextQuestion = async () => {
    const nextIndex = (session.current_question_index || 0) + 1;
    setShowRanking(true);
    setTimeout(async () => {
      await base44.entities.QuizSession.update(session.id, {
        status: 'in_progress',
        current_question_index: nextIndex,
      });
      setShowRanking(false);
      await loadSession();
    }, 5000);
  };

  // Teacher: finish quiz
  const handleFinish = async () => {
    const sorted = [...(session.players || [])].sort((a, b) => b.score - a.score);
    const bonusPoints = [20, 10, 5];

    // Save history & award bonus points
    for (let i = 0; i < sorted.length; i++) {
      const bonus = i < 3 ? bonusPoints[i] : 0;
      await base44.entities.QuizHistory.create({
        quiz_id: session.quiz_id,
        session_id: session.id,
        quiz_title: quiz?.title || 'Quiz',
        score: sorted[i].score,
        rank: i + 1,
        total_players: sorted.length,
        points_earned: bonus,
        user_email: sorted[i].email,
      });

      // Update user points
      if (bonus > 0) {
        const users = await base44.entities.User.filter({ email: sorted[i].email });
        if (users.length > 0) {
          const currentPoints = users[0].points || 0;
          await base44.entities.User.update(users[0].id, { points: currentPoints + bonus });
        }
      }
    }

    await base44.entities.QuizSession.update(session.id, { status: 'finished' });
    await loadSession();
  };

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-pulse text-muted-foreground">Loading quiz room...</div>
      </div>
    );
  }

  const questions = quiz?.questions || [];
  const currentQuestion = questions[session.current_question_index || 0];
  const isTeacher = role === 'teacher';

  // Finished state
  if (session.status === 'finished') {
    return (
      <div className="space-y-6">
        <RankingBoard players={session.players || []} isFinal={true} />
        <div className="text-center">
          <Button onClick={() => navigate(createPageUrl('Home'))} className="gap-2">
            <Home className="h-4 w-4" /> Back to Home
          </Button>
        </div>
      </div>
    );
  }

  // Waiting state
  if (session.status === 'waiting') {
    return <WaitingRoom session={session} isTeacher={isTeacher} onStart={handleStart} />;
  }

  // Show mid-quiz ranking
  if (showRanking && isTeacher) {
    return <RankingBoard players={session.players || []} isFinal={false} />;
  }

  // In progress
  if (session.status === 'in_progress' && currentQuestion) {
    if (isTeacher) {
      return (
        <TeacherDashboard
          session={session}
          quiz={quiz}
          onNextQuestion={handleNextQuestion}
          onFinish={handleFinish}
        />
      );
    }

    // Check if student already answered
    const alreadyAnswered = (session.answers || []).some(
      a => a.user_id === user?.id && a.question_id === currentQuestion.id
    );

    if (alreadyAnswered) {
      return (
        <div className="max-w-lg mx-auto text-center py-16">
          <div className="animate-pulse text-muted-foreground">
            <p className="text-lg font-medium">Answer submitted!</p>
            <p className="text-sm mt-2">Waiting for the next question...</p>
          </div>
        </div>
      );
    }

    return (
      <QuestionPlay
        question={currentQuestion}
        questionIndex={session.current_question_index || 0}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
      />
    );
  }

  return null;
}