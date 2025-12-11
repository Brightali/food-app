"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative mb-8">
      <div className="flex items-center gap-3 bg-secondary rounded-lg px-4 py-3 border border-primary/20 focus-within:border-primary/40 transition-colors">
        <Search size={20} className="text-foreground/60" />
        <input
          type="text"
          placeholder="Search for your meals"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-foreground placeholder:text-foreground/50"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="text-foreground/60 hover:text-foreground transition-colors"
            aria-label="Clear search"
          >
            <X size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
