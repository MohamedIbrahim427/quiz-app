import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, Pencil } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import AvatarRenderer from "../avatar/AvatarRenderer";

export default function ProfileCard({ user }) {
  const points = user?.points || 0;
  const avatar = user?.avatar || {};
  const name = user?.full_name || 'Student';

  return (
    <Card className="p-5 bg-card border border-border shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-10 translate-x-10" />
      <div className="flex items-center gap-4">
        <div className="relative">
          <AvatarRenderer avatar={avatar} size={72} />
          <Link to={createPageUrl('AvatarEditor')}>
            <Button size="icon" variant="ghost" className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-md">
              <Pencil className="h-3 w-3" />
            </Button>
          </Link>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-foreground text-lg truncate">{name}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="flex items-center gap-1 bg-accent px-3 py-1 rounded-full">
              <Coins className="h-4 w-4 text-chart-4" />
              <span className="font-bold text-accent-foreground text-sm">{points}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}