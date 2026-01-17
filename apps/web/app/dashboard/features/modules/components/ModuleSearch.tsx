"use client";

import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";
import { MODULE_SEARCH_PLACEHOLDER } from "../constants/moduleTypes";

/**
 * Search input component for filtering modules
 * Includes search icon and clear button
 */
export function ModuleSearch({
    value,
    onChange,
    onClear,
    placeholder = MODULE_SEARCH_PLACEHOLDER,
}: {
    value: string;
    onChange: (value: string) => void;
    onClear: () => void;
    placeholder?: string;
}) {
    return (
        <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 shrink-0" />
            <Input
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pl-10 pr-10 text-sm"
            />
            {value && (
                <button
                    onClick={onClear}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 shrink-0"
                    aria-label="Clear search"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}
