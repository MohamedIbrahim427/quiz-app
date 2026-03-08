import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Users, Play, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import AvatarRenderer from "../avatar/AvatarRenderer";

export default function WaitingRoom({ session, isTeacher, onStart }) {
  const players = session?.players || [];

  const copyCode = () => {
    navigator.clipboard.writeText(session.room_code);
    toast.success('Room code copied!');
  };

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      {/* Room Code */}
      <div className="space-y-3">
        <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">Room Code</p>
        <div
          onClick={copyCode}
          className="inline-flex items-center gap-3 bg-card border-2 border-primary/30 rounded-2xl px-8 py-5 cursor-pointer hover:border-primary transition-colors animate-pulse-glow"
        >
          <span className="text-5xl font-extrabold tracking-[0.3em] text-foreground font-mono">
            {session?.room_code}
          </span>
          <Copy className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">Share this code with your students</p>
      </div>

      {/* Players */}
      <Card className="p-6">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Users className="h-5 w-5 text-primary" />
          <span className="font-bold text-foreground">{players.length} Players Joined</span>
        </div>

        {players.length === 0 ? (
          <div className="py-8">
            <Loader2 className="h-8 w-8 text-muted-foreground animate-spin mx-auto mb-3" />
            <p className="text-muted-foreground">Waiting for players to join...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {players.map((player, i) => (
              <motion.div
                key={player.user_id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/50"
              >
                <AvatarRenderer avatar={player.avatar} size={48} />
                <span className="text-sm font-medium text-foreground truncate max-w-full">{player.name}</span>
              </motion.div>
            ))}
          </div>
        )}
      </Card>

      {isTeacher && (
        <Button
          onClick={onStart}
          disabled={players.length < 2}
          className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-xl shadow-primary/25 disabled:opacity-50"
        >
          <Play className="h-5 w-5" />
          {players.length < 2 ? `Need at least 2 players (${players.length}/2)` : `Start Quiz with ${players.length} players`}
        </Button>
      )}

      {!isTeacher && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Waiting for the teacher to start the quiz...</span>
        </div>
      )}
    </div>
  );
}