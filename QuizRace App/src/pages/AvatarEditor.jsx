import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Shuffle, Save, Lock, Coins, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from "@/utils";
import AvatarRenderer, { AVATAR_OPTIONS, AVATAR_COSTS, DEFAULT_AVATAR } from "../components/avatar/AvatarRenderer";

const PART_LABELS = {
  skin: { label: 'Skin', options: AVATAR_OPTIONS.skinColors, type: 'color', costs: AVATAR_COSTS.skin },
  hairStyle: { label: 'Hair', options: null, type: 'index', max: 6, costs: AVATAR_COSTS.hair },
  hairColor: { label: 'Hair Color', options: AVATAR_OPTIONS.hairColors, type: 'color', costs: null },
  body: { label: 'Body', options: AVATAR_OPTIONS.bodyItems, type: 'name', costs: AVATAR_COSTS.body },
  bodyColor: { label: 'Body Color', options: AVATAR_OPTIONS.bodyColors, type: 'color', costs: null },
  legs: { label: 'Legs', options: AVATAR_OPTIONS.legItems, type: 'name', costs: AVATAR_COSTS.legs },
  legColor: { label: 'Leg Color', options: AVATAR_OPTIONS.legColors, type: 'color', costs: null },
  shoes: { label: 'Shoes', options: AVATAR_OPTIONS.shoeItems, type: 'name', costs: AVATAR_COSTS.shoes },
  shoeColor: { label: 'Shoe Color', options: AVATAR_OPTIONS.shoeColors, type: 'color', costs: null },
  accessory: { label: 'Accessories', options: AVATAR_OPTIONS.accessories, type: 'name', costs: AVATAR_COSTS.accessories },
};

const TABS = ['skin', 'hairStyle', 'hairColor', 'body', 'bodyColor', 'legs', 'legColor', 'shoes', 'shoeColor', 'accessory'];
const TAB_GROUPS = [
  { label: 'Skin', tabs: ['skin'] },
  { label: 'Hair', tabs: ['hairStyle', 'hairColor'] },
  { label: 'Body', tabs: ['body', 'bodyColor'] },
  { label: 'Legs', tabs: ['legs', 'legColor'] },
  { label: 'Shoes', tabs: ['shoes', 'shoeColor'] },
  { label: 'Accessories', tabs: ['accessory'] },
];

export default function AvatarEditor() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [avatar, setAvatar] = useState(DEFAULT_AVATAR);
  const [activeGroup, setActiveGroup] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    base44.auth.me().then(u => {
      setUser(u);
      if (u.avatar) setAvatar({ ...DEFAULT_AVATAR, ...u.avatar });
    }).catch(() => {});
  }, []);

  const userPoints = user?.points || 0;

  const handleChange = (key, value) => {
    setAvatar(prev => ({ ...prev, [key]: value }));
  };

  const handleGenderToggle = () => {
    setAvatar(prev => ({ ...prev, gender: prev.gender === 'male' ? 'female' : 'male' }));
  };

  const handleRandom = () => {
    const randomAvatar = { ...avatar };
    TABS.forEach(key => {
      const part = PART_LABELS[key];
      if (part.type === 'color' && part.options) {
        randomAvatar[key] = Math.floor(Math.random() * part.options.length);
      } else if (part.type === 'name' && part.options) {
        randomAvatar[key] = Math.floor(Math.random() * part.options.length);
      } else if (part.type === 'index') {
        randomAvatar[key] = Math.floor(Math.random() * (part.max || 6));
      }
    });
    randomAvatar.gender = Math.random() > 0.5 ? 'male' : 'female';
    setAvatar(randomAvatar);
  };

  const handleSave = async () => {
    setSaving(true);
    await base44.auth.updateMe({ avatar });
    toast.success('Avatar saved!');
    setSaving(false);
  };

  const currentGroup = TAB_GROUPS[activeGroup];

  const renderOptions = (key) => {
    const part = PART_LABELS[key];
    if (!part) return null;

    if (part.type === 'color' && part.options) {
      return (
        <div className="flex flex-wrap gap-2">
          {part.options.map((color, i) => {
            const cost = part.costs ? part.costs[i] : 0;
            const locked = cost > userPoints;
            return (
              <button
                key={i}
                onClick={() => !locked && handleChange(key, i)}
                disabled={locked}
                className={`relative w-12 h-12 rounded-xl border-2 transition-all ${
                  avatar[key] === i ? 'border-primary scale-110 shadow-lg' : 'border-border hover:border-primary/50'
                } ${locked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                style={{ backgroundColor: color }}
              >
                {locked && <Lock className="h-3 w-3 text-foreground absolute top-0.5 right-0.5" />}
              </button>
            );
          })}
        </div>
      );
    }

    if (part.type === 'name' && part.options) {
      return (
        <div className="grid grid-cols-3 gap-2">
          {part.options.map((name, i) => {
            const cost = part.costs ? part.costs[i] : 0;
            const locked = cost > userPoints;
            return (
              <button
                key={i}
                onClick={() => !locked && handleChange(key, i)}
                disabled={locked}
                className={`p-3 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                  avatar[key] === i ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/30 text-foreground'
                } ${locked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                {name}
                {cost > 0 && (
                  <div className="flex items-center justify-center gap-1 mt-1">
                    {locked ? <Lock className="h-3 w-3" /> : <Coins className="h-3 w-3 text-chart-4" />}
                    <span className="text-xs">{cost}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      );
    }

    if (part.type === 'index') {
      return (
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: part.max || 6 }, (_, i) => {
            const cost = part.costs ? part.costs[i] : 0;
            const locked = cost > userPoints;
            return (
              <button
                key={i}
                onClick={() => !locked && handleChange(key, i)}
                disabled={locked}
                className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                  avatar[key] === i ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/30 text-foreground'
                } ${locked ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                Style {i + 1}
                {cost > 0 && (
                  <div className="flex items-center justify-center gap-1 mt-1">
                    {locked ? <Lock className="h-3 w-3" /> : <Coins className="h-3 w-3 text-chart-4" />}
                    <span className="text-xs">{cost}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(createPageUrl('Home'))}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-extrabold text-foreground">Edit Avatar</h1>
        <div className="ml-auto flex items-center gap-2">
          <Coins className="h-5 w-5 text-chart-4" />
          <span className="font-bold text-foreground">{userPoints} points</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
        {/* Preview */}
        <div className="space-y-4">
          <Card className="p-6 flex flex-col items-center">
            <AvatarRenderer avatar={avatar} size={160} />
            <Button variant="outline" onClick={handleGenderToggle} className="mt-4 w-full">
              {avatar.gender === 'male' ? '♂ Male' : '♀ Female'}
            </Button>
          </Card>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleRandom} className="flex-1 gap-2">
              <Shuffle className="h-4 w-4" /> Random
            </Button>
            <Button onClick={handleSave} disabled={saving} className="flex-1 gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Save className="h-4 w-4" /> Save
            </Button>
          </div>
        </div>

        {/* Options */}
        <Card className="p-5 space-y-5">
          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {TAB_GROUPS.map((group, i) => (
              <Button
                key={i}
                variant={activeGroup === i ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveGroup(i)}
                className={activeGroup === i ? 'bg-primary text-primary-foreground' : ''}
              >
                {group.label}
              </Button>
            ))}
          </div>

          {/* Current group options */}
          {currentGroup.tabs.map(tab => (
            <div key={tab} className="space-y-3">
              <Label className="font-bold text-foreground">{PART_LABELS[tab]?.label}</Label>
              {renderOptions(tab)}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}