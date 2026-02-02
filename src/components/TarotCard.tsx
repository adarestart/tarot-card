"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TarotCardData } from "@/lib/tarot-data";
import { Leaf } from "lucide-react"; // Fallback icon

interface TarotCardProps {
    data?: TarotCardData;
    isRevealed: boolean;
    isReversed?: boolean;
    className?: string;
    onClick?: () => void;
    index?: number; // For stagger delay
}

export function TarotCard({
    data,
    isRevealed,
    isReversed = false,
    className,
    onClick,
    index = 0
}: TarotCardProps) {

    return (
        <div
            className={cn("relative perspective-1000 w-[140px] h-[220px] cursor-pointer", className)}
            onClick={onClick}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-transform duration-700"
                initial={false}
                animate={{
                    rotateY: isRevealed ? 180 : 0,
                    rotateZ: isRevealed && isReversed ? 180 : 0
                }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rounded-xl border-2 border-sage-300 bg-sage-100 shadow-md flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-2 border border-sage-300 rounded-lg opacity-50" />
                    {/* Pattern Effect */}
                    <div className="w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sage-600 to-transparent" />
                    <Leaf className="w-8 h-8 text-sage-400 opacity-60" />
                </div>

                {/* Card Front */}
                <div
                    className="absolute inset-0 backface-hidden rounded-xl border-2 border-earth-500 bg-cream-50 shadow-md flex flex-col items-center p-2 text-center rotate-y-180"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <div className="w-full h-full border border-gold rounded-lg flex flex-col items-center justify-between py-4 bg-cream-100">
                        {/* Top Symbol */}
                        <div className="text-xs font-serif uppercase tracking-widest text-earth-500">{data?.number !== undefined ? (data.number === 0 ? "0" : RomanNumerals(data.number)) : ""}</div>

                        {/* Center Art Placeholder */}
                        <div className="flex-1 flex items-center justify-center w-full px-2">
                            {/* We would use an Image here if we had assets. For now, use an icon or text style */}
                            <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center">
                                <Leaf className="text-sage-600 w-8 h-8" />
                            </div>
                        </div>

                        {/* Name */}
                        <div className="font-serif font-bold text-earth-800 text-sm">{data?.name}</div>
                        {/* Reversed Label */}
                        {isReversed && <div className="text-[10px] text-red-800 font-sans uppercase tracking-wide mt-1">Reversed</div>}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

function RomanNumerals(num: number): string {
    if (num === 0) return "0";
    const lookup: { [key: string]: number } = { M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 };
    let roman = '';
    for (const i in lookup) {
        while (num >= lookup[i]) {
            roman += i;
            num -= lookup[i];
        }
    }
    return roman;
}
