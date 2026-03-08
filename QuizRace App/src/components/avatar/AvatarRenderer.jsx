import React from 'react';

const SKIN_COLORS = ['#FDDCB5', '#F5C7A1', '#E8A87C', '#D08B5B', '#A0674B', '#6B4226'];
const HAIR_COLORS = ['#2C1B18', '#4A3728', '#8B6E4E', '#D4A76A', '#C13B3B', '#5B8DEF', '#9B59B6', '#2ECC71'];

const HAIR_STYLES = {
  male: ['buzz', 'short', 'spiky', 'curly', 'mohawk', 'long'],
  female: ['bob', 'long', 'ponytail', 'curly', 'pigtails', 'bun']
};

const BODY_ITEMS = ['tshirt', 'hoodie', 'jacket', 'vest', 'sweater', 'blazer'];
const BODY_COLORS = ['#7C3AED', '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#EC4899', '#6366F1', '#14B8A6'];
const LEG_ITEMS = ['jeans', 'shorts', 'skirt', 'pants', 'joggers', 'cargo'];
const LEG_COLORS = ['#1E3A5F', '#374151', '#92400E', '#064E3B', '#4C1D95', '#831843'];
const SHOE_ITEMS = ['sneakers', 'boots', 'sandals', 'loafers', 'highheels', 'slides'];
const SHOE_COLORS = ['#1F2937', '#FFFFFF', '#EF4444', '#3B82F6', '#F59E0B', '#10B981'];
const ACCESSORIES = ['none', 'glasses', 'cap', 'headband', 'earrings', 'scarf'];

export const AVATAR_OPTIONS = {
  skinColors: SKIN_COLORS,
  hairColors: HAIR_COLORS,
  hairStyles: HAIR_STYLES,
  bodyItems: BODY_ITEMS,
  bodyColors: BODY_COLORS,
  legItems: LEG_ITEMS,
  legColors: LEG_COLORS,
  shoeItems: SHOE_ITEMS,
  shoeColors: SHOE_COLORS,
  accessories: ACCESSORIES
};

export const AVATAR_COSTS = {
  skin: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  hair: { 0: 0, 1: 360, 2: 500, 3: 720, 4: 1200, 5: 1800 },
  body: { 0: 0, 1: 400, 2: 800, 3: 1200, 4: 2000, 5: 3000 },
  legs: { 0: 0, 1: 360, 2: 600, 3: 900, 4: 1500, 5: 2400 },
  shoes: { 0: 0, 1: 500, 2: 900, 3: 1400, 4: 2200, 5: 3600 },
  accessories: { 0: 0, 1: 700, 2: 1100, 3: 1800, 4: 3000, 5: 5700 }
};

export const DEFAULT_AVATAR = {
  gender: 'male',
  skin: 0,
  hairStyle: 0,
  hairColor: 0,
  body: 0,
  bodyColor: 0,
  legs: 0,
  legColor: 0,
  shoes: 0,
  shoeColor: 0,
  accessory: 0
};

export default function AvatarRenderer({ avatar = DEFAULT_AVATAR, size = 80 }) {
  const a = { ...DEFAULT_AVATAR, ...avatar };
  const skinColor = SKIN_COLORS[a.skin] || SKIN_COLORS[0];
  const hairColor = HAIR_COLORS[a.hairColor] || HAIR_COLORS[0];
  const bodyColor = BODY_COLORS[a.bodyColor] || BODY_COLORS[0];
  const legColor = LEG_COLORS[a.legColor] || LEG_COLORS[0];
  const shoeColor = SHOE_COLORS[a.shoeColor] || SHOE_COLORS[0];
  const hairStyle = a.hairStyle || 0;
  const accessory = a.accessory || 0;

  const scale = size / 80;

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
      {/* Background circle */}
      <circle cx="40" cy="40" r="38" fill="hsl(262, 83%, 95%)" stroke="hsl(262, 83%, 80%)" strokeWidth="2"/>
      
      {/* Shoes */}
      <ellipse cx="32" cy="72" rx="7" ry="4" fill={shoeColor}/>
      <ellipse cx="48" cy="72" rx="7" ry="4" fill={shoeColor}/>
      
      {/* Legs */}
      <rect x="29" y="56" width="8" height="16" rx="3" fill={legColor}/>
      <rect x="43" y="56" width="8" height="16" rx="3" fill={legColor}/>
      
      {/* Body */}
      <rect x="24" y="38" width="32" height="22" rx="6" fill={bodyColor}/>
      {BODY_ITEMS[a.body] === 'hoodie' && <path d="M24 44 Q40 52 56 44" stroke={bodyColor} strokeWidth="2" fill="none" opacity="0.4"/>}
      
      {/* Neck */}
      <rect x="36" y="34" width="8" height="6" rx="2" fill={skinColor}/>
      
      {/* Head */}
      <circle cx="40" cy="26" r="14" fill={skinColor}/>
      
      {/* Eyes */}
      <circle cx="35" cy="25" r="2" fill="#1F2937"/>
      <circle cx="45" cy="25" r="2" fill="#1F2937"/>
      <circle cx="35.5" cy="24.5" r="0.6" fill="white"/>
      <circle cx="45.5" cy="24.5" r="0.6" fill="white"/>
      
      {/* Mouth */}
      <path d="M36 31 Q40 34 44 31" stroke="#1F2937" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      
      {/* Hair */}
      {hairStyle === 0 && <path d="M26 22 Q28 12 40 12 Q52 12 54 22 L52 20 Q50 14 40 14 Q30 14 28 20 Z" fill={hairColor}/>}
      {hairStyle === 1 && <path d="M26 24 Q26 10 40 10 Q54 10 54 24 L52 18 Q50 12 40 12 Q30 12 28 18 Z" fill={hairColor}/>}
      {hairStyle === 2 && <>
        <path d="M26 24 Q26 10 40 10 Q54 10 54 24 L52 18 Q50 12 40 12 Q30 12 28 18 Z" fill={hairColor}/>
        <ellipse cx="34" cy="13" rx="2" ry="4" fill={hairColor} transform="rotate(-15 34 13)"/>
        <ellipse cx="40" cy="11" rx="2" ry="5" fill={hairColor}/>
        <ellipse cx="46" cy="13" rx="2" ry="4" fill={hairColor} transform="rotate(15 46 13)"/>
      </>}
      {hairStyle === 3 && <>
        <path d="M26 24 Q24 8 40 8 Q56 8 54 24" fill={hairColor}/>
        <circle cx="28" cy="20" r="4" fill={hairColor}/>
        <circle cx="52" cy="20" r="4" fill={hairColor}/>
        <circle cx="34" cy="12" r="3" fill={hairColor}/>
        <circle cx="46" cy="12" r="3" fill={hairColor}/>
      </>}
      {hairStyle === 4 && <>
        <path d="M36 22 Q36 6 40 6 Q44 6 44 22" fill={hairColor}/>
        <ellipse cx="40" cy="8" rx="4" ry="6" fill={hairColor}/>
      </>}
      {hairStyle === 5 && <>
        <path d="M26 24 Q24 8 40 8 Q56 8 54 24" fill={hairColor}/>
        <path d="M26 24 Q24 36 26 42" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path d="M54 24 Q56 36 54 42" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round"/>
      </>}
      
      {/* Accessories */}
      {ACCESSORIES[accessory] === 'glasses' && <>
        <circle cx="35" cy="25" r="4" stroke="#1F2937" strokeWidth="1.5" fill="none"/>
        <circle cx="45" cy="25" r="4" stroke="#1F2937" strokeWidth="1.5" fill="none"/>
        <line x1="39" y1="25" x2="41" y2="25" stroke="#1F2937" strokeWidth="1.5"/>
      </>}
      {ACCESSORIES[accessory] === 'cap' && <>
        <path d="M24 20 Q24 10 40 10 Q56 10 56 20 Z" fill="#EF4444"/>
        <rect x="22" y="19" width="20" height="3" rx="1" fill="#EF4444"/>
      </>}
      {ACCESSORIES[accessory] === 'headband' && <rect x="26" y="18" width="28" height="3" rx="1.5" fill="#F59E0B"/>}
      {ACCESSORIES[accessory] === 'earrings' && <>
        <circle cx="26" cy="28" r="2" fill="#F59E0B"/>
        <circle cx="54" cy="28" r="2" fill="#F59E0B"/>
      </>}
      {ACCESSORIES[accessory] === 'scarf' && <path d="M28 36 Q40 42 52 36 Q52 40 40 42 Q28 40 28 36Z" fill="#EF4444"/>}
      
      {/* Arms */}
      <rect x="18" y="40" width="6" height="16" rx="3" fill={bodyColor}/>
      <rect x="56" y="40" width="6" height="16" rx="3" fill={bodyColor}/>
      <circle cx="21" cy="56" r="3" fill={skinColor}/>
      <circle cx="59" cy="56" r="3" fill={skinColor}/>
    </svg>
  );
}