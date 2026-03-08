import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Clock, Users, Star } from "lucide-react";
import { format } from "date-fns";

const RANK_ICONS = {
  1: { icon: Trophy, color: 'text-amber-500', bg: 'bg-amber-50' },
  2: { icon: Medal, color: 'text-slate-400', bg: 'bg-slate-50' },
  3: { icon: Award, color: 'text-orange-400', bg: 'bg-orange-50' },
};

export default function History() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(u => setUser(u)).catch(() => {});
  }, []);

  const { data: history, isLoading } = useQuery({
    queryKey: ['quiz-history', user?.email],
    queryFn: () => base44.entities.QuizHistory.filter({ user_email: user?.email }, '-created_date'),
    enabled: !!user?.email,
    initialData: [],
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-extrabold text-foreground">Quiz History</h1>

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <Card key={i} className="p-5 animate-pulse">
              <div className="h-5 bg-muted rounded w-1/3 mb-2" />
              <div className="h-4 bg-muted rounded w-1/2" />
            </Card>
          ))}
        </div>
      )}

      {!isLoading && history.length === 0 && (
        <Card className="p-12 text-center">
          <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-bold text-foreground text-lg">No quiz history yet</h3>
          <p className="text-muted-foreground mt-1">Join a quiz to see your results here!</p>
        </Card>
      )}

      <div className="space-y-3">
        {history.map(item => {
          const rankInfo = RANK_ICONS[item.rank];
          const RankIcon = rankInfo?.icon;

          return (
            <Card key={item.id} className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                {rankInfo ? (
                  <div className={`p-3 rounded-xl ${rankInfo.bg}`}>
                    <RankIcon className={`h-6 w-6 ${rankInfo.color}`} />
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-muted">
                    <span className="text-sm font-bold text-muted-foreground">#{item.rank}</span>
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{item.quiz_title}</h3>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" /> {item.score} pts
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {item.total_players} players
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {format(new Date(item.created_date), 'MMM d, yyyy')}
                    </span>
                  </div>
                </div>
                {item.points_earned > 0 && (
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    +{item.points_earned} bonus
                  </Badge>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}