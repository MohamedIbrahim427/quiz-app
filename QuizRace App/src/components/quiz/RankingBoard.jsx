import React from 'react';
import { Card } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";
import { motion } from "framer-motion";
import AvatarRenderer from "../avatar/AvatarRenderer";

const RANK_COLORS = [
  { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300', icon: Trophy },
  { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-300', icon: Medal },
  { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-300', icon: Award },
];

export default function RankingBoard({ players, isFinal = false }) {
  const sorted = [...players].sort((a, b) => b.score - a.score);

  if (isFinal) {
    const top3 = sorted.slice(0, 3);
    const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3;
    const podiumHeights = ['h-28', 'h-40', 'h-20'];
    const podiumBgs = ['bg-slate-200', 'bg-amber-200', 'bg-orange-200'];
    const bonusPoints = [10, 20, 5];

    return (
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <h1 className="text-3xl font-extrabold text-foreground">Final Results</h1>

        {/* Podium */}
        <div className="flex items-end justify-center gap-3 mt-8">
          {podiumOrder.map((player, i) => {
            if (!player) return null;
            const actualRank = i === 0 ? 2 : i === 1 ? 1 : 3;
            const rankConfig = RANK_COLORS[actualRank - 1];
            const Icon = rankConfig.icon;
            
            return (
              <motion.div
                key={player.user_id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className={`relative mb-2 p-1 rounded-full border-4 ${rankConfig.border}`}>
                  <AvatarRenderer avatar={player.avatar} size={i === 1 ? 72 : 56} />
                  <div className={`absolute -top-2 -right-2 w-7 h-7 rounded-full ${rankConfig.bg} flex items-center justify-center`}>
                    <Icon className={`h-4 w-4 ${rankConfig.text}`} />
                  </div>
                </div>
                <p className="font-bold text-foreground text-sm">{player.name}</p>
                <p className="text-xs text-muted-foreground">{player.score} pts</p>
                <p className="text-xs font-bold text-primary mt-1">+{bonusPoints[actualRank - 1]} bonus</p>
                <div className={`${podiumBgs[i]} ${podiumHeights[i]} w-24 rounded-t-xl mt-2 flex items-center justify-center`}>
                  <span className="text-2xl font-extrabold text-foreground/40">#{actualRank}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Rest of players */}
        {sorted.length > 3 && (
          <Card className="p-4">
            {sorted.slice(3).map((player, i) => (
              <div key={player.user_id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <span className="w-8 text-center font-bold text-muted-foreground">#{i + 4}</span>
                <AvatarRenderer avatar={player.avatar} size={32} />
                <span className="font-medium text-foreground flex-1">{player.name}</span>
                <span className="font-bold text-foreground">{player.score} pts</span>
              </div>
            ))}
          </Card>
        )}
      </div>
    );
  }

  // Mid-quiz ranking
  return (
    <div className="max-w-lg mx-auto">
      <Card className="p-6">
        <h3 className="font-bold text-lg text-foreground text-center mb-4">Leaderboard</h3>
        <div className="space-y-2">
          {sorted.map((player, i) => {
            const rankConfig = RANK_COLORS[i] || { bg: 'bg-muted', text: 'text-muted-foreground' };
            return (
              <motion.div
                key={player.user_id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-center gap-3 p-3 rounded-xl ${i < 3 ? rankConfig.bg : 'bg-muted/30'}`}
              >
                <span className={`w-8 text-center font-extrabold ${rankConfig.text}`}>#{i + 1}</span>
                <AvatarRenderer avatar={player.avatar} size={36} />
                <span className="font-medium text-foreground flex-1">{player.name}</span>
                <span className="font-bold text-foreground">{player.score} pts</span>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}