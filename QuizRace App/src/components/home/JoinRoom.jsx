import React, { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LogIn, Gamepad2 } from "lucide-react";

export default function JoinRoom({ onJoin }) {
  const [roomCode, setRoomCode] = useState('');

  return (
    <Card className="p-6 bg-card border border-border shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-xl bg-primary/10">
          <Gamepad2 className="h-5 w-5 text-primary" />
        </div>
        <h2 className="font-bold text-lg text-foreground">Join a Quiz</h2>
      </div>
      <p className="text-muted-foreground text-sm mb-4">Enter the room code shared by your teacher to join the quiz.</p>
      <div className="flex gap-2">
        <Input
          placeholder="Enter room code..."
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
          className="text-lg tracking-widest font-mono uppercase"
          maxLength={6}
        />
        <Button 
          onClick={() => onJoin(roomCode)} 
          disabled={roomCode.length < 4}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 gap-2 shrink-0"
        >
          <LogIn className="h-4 w-4" />
          Join
        </Button>
      </div>
    </Card>
  );
}