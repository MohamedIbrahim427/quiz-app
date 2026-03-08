import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from "@/utils";
import { useQuery } from '@tanstack/react-query';
import { Sparkles, Trophy, Users, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import JoinRoom from "../components/home/JoinRoom";
import ProfileCard from "../components/home/ProfileCard";

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(u => setUser(u)).catch(() => {});
  }, []);

  const { data: sessions } = useQuery({
    queryKey: ['active-sessions'],
    queryFn: () => base44.entities.QuizSession.filter({ status: 'waiting' }),
    initialData: [],
  });

  const handleJoin = async (code) => {
    if (!code) return;
    const found = await base44.entities.QuizSession.filter({ room_code: code });
    if (found.length === 0) {
      toast.error("Room not found. Check the code and try again.");
      return;
    }
    const session = found[0];
    if (session.status === 'finished') {
      toast.error("This quiz has already ended.");
      return;
    }
    navigate(createPageUrl('QuizRoom') + `?sessionId=${session.id}&role=student`);
  };

  const stats = [
    { label: 'Active Quizzes', value: sessions.length, icon: Star, color: 'text-chart-4' },
    { label: 'Your Points', value: user?.points || 0, icon: Trophy, color: 'text-chart-1' },
  ];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-accent to-primary/5 p-8 md:p-12">
        <div className="absolute top-4 right-4 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-4 left-4 w-32 h-32 bg-accent/40 rounded-full blur-2xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Welcome to QuizArena</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">
            Learn, Compete & Win
          </h1>
          <p className="text-muted-foreground max-w-lg">
            Join live quiz rooms, challenge your friends, and climb the leaderboard. Ready to test your knowledge?
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <JoinRoom onJoin={handleJoin} />
        <ProfileCard user={user} />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="p-5 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}