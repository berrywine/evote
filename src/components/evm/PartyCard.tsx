'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PartyCardProps {
  name: string;
  symbol: string;
  candidateImage?: string;
  disabled: boolean;
  isVotedFor: boolean;
  onVote: () => void;
}

export function PartyCard({ name, symbol, candidateImage, disabled, isVotedFor, onVote }: PartyCardProps) {
  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 border-border/50",
      disabled && !isVotedFor ? "opacity-50 grayscale" : "hover:border-primary/50 hover:shadow-lg evm-glow",
      isVotedFor && "border-primary shadow-[0_0_20px_rgba(59,130,246,0.3)]"
    )}>
      <CardContent className="p-0">
        <div className="flex items-center gap-4 p-4 md:p-6">
          {/* LED Glow Light */}
          <div className="flex flex-col items-center justify-center gap-1">
            <div className={cn(
              "w-4 h-4 rounded-full border border-black/20 transition-all duration-300",
              isVotedFor 
                ? "bg-red-500 shadow-[0_0_12px_#ef4444] animate-pulse" 
                : "bg-red-900/30"
            )} />
            <span className="text-[10px] font-bold text-muted-foreground uppercase">Vote</span>
          </div>

          {/* Party Symbol */}
          <div className="relative w-14 h-14 md:w-16 md:h-16 shrink-0 bg-muted rounded-lg overflow-hidden border border-border">
            <Image 
              src={symbol} 
              alt={`${name} symbol`}
              fill
              className="object-cover"
              data-ai-hint="party symbol"
            />
          </div>

          {/* Candidate Image */}
          {candidateImage && (
            <div className="relative w-14 h-14 md:w-16 md:h-16 shrink-0 bg-muted rounded-full overflow-hidden border-2 border-primary/20">
              <Image 
                src={candidateImage} 
                alt={`${name} candidate`}
                fill
                className="object-cover"
                data-ai-hint="candidate portrait"
              />
            </div>
          )}
          
          <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg md:text-xl font-bold tracking-tight text-foreground">
                {name}
              </h3>
              <Badge variant="outline" className="mt-1 border-primary/20 text-primary">
                {name === 'None of the Above' ? 'System Option' : 'Official Candidate'}
              </Badge>
            </div>
            
            <Button 
              size="lg" 
              onClick={onVote} 
              disabled={disabled}
              className={cn(
                "h-12 md:h-14 px-8 text-lg font-bold rounded-xl transition-all duration-300",
                "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20",
                "active:scale-95 disabled:bg-muted disabled:text-muted-foreground",
                isVotedFor && "bg-green-600 hover:bg-green-600 opacity-100"
              )}
            >
              {isVotedFor ? 'VOTED' : 'VOTE'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}