"use client";

import { useUserStore } from "@/store/userStore";
import { hasAccess } from "@/utils/planHelpers";
import { Lock } from "lucide-react";

interface FontSelectorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const FONT_OPTIONS = [
  { value: "default", label: "Default", fontName: "Default" },
  { value: "lexend", label: "Lexend-Regular", fontName: "Lexend" },
  { value: "opendyslexic", label: "OpenDyslexic-Regular", fontName: "OpenDyslexic" },
  { value: "comic-neue", label: "ComicNeue-Regular", fontName: "Comic Neue" },
  { value: "arial", label: "Arial", fontName: "Arial" },
  { value: "georgia", label: "Georgia", fontName: "Georgia" },
];

export default function FontSelector({ value, onChange, className = "" }: FontSelectorProps) {
  const { userPlan } = useUserStore();
  const allowedFonts = hasAccess("fonts", userPlan);
  // Default to base plan (Lexend only) if hasAccess returns null or invalid value
  const safeAllowedFonts = allowedFonts === "all" 
    ? "all"
    : Array.isArray(allowedFonts) 
      ? allowedFonts 
      : ["Lexend"]; // Fallback to base plan
  
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newFont = e.target.value;
    const fontOption = FONT_OPTIONS.find(opt => opt.value === newFont);
    const fontName = fontOption?.fontName || newFont;
    
    // Check if font is allowed for this plan
    if (newFont !== 'default') {
      if (safeAllowedFonts === "all") {
        onChange(newFont); // All fonts allowed
      } else if (Array.isArray(safeAllowedFonts)) {
        if (!safeAllowedFonts.some(f => f.toLowerCase() === fontName.toLowerCase())) {
          return; // Font not allowed, do nothing
        }
        onChange(newFont);
      }
    } else {
      onChange(newFont);
    }
  };
  
  const isFontLocked = (fontValue: string): boolean => {
    if (fontValue === 'default') return false;
    const fontOption = FONT_OPTIONS.find(opt => opt.value === fontValue);
    if (!fontOption) return false;
    
    if (safeAllowedFonts === "all") return false;
    if (!Array.isArray(safeAllowedFonts)) return true;
    
    return !safeAllowedFonts.some(f => f.toLowerCase() === fontOption.fontName.toLowerCase());
  };

  return (
    <div className="relative inline-block">
      <select
        value={value}
        onChange={handleChange}
        className={`h-7 rounded-md border px-2 pr-7 text-xs bg-background ${className}`}
        title={userPlan === 'base' ? "Upgrade to Plus or Premium to unlock more fonts" : undefined}
      >
        {FONT_OPTIONS.map((font) => {
          const locked = isFontLocked(font.value);
          return (
            <option 
              key={font.value} 
              value={font.value}
              disabled={locked}
              className={locked ? "opacity-50" : ""}
            >
              {font.label}{locked ? " 🔒" : ""}
            </option>
          );
        })}
      </select>
    </div>
  );
}



