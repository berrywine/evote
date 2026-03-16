
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PartyCardProps {
  name: string;
  symbol: string;
  disabled: boolean;
  onVote: () => void;
}

export function PartyCard({ name, symbol, disabled, onVote }: PartyCardProps) {
  return (
    <Card className={cn(
      "overflow-hidden transition-all duration-300 border-border/50",
      disabled ? "opacity-50 grayscale" : "hover:border-primary/50 hover:shadow-lg evm-glow"
    )}>
      <CardContent className="p-0">
        <div className="flex items-center gap-6 p-4 md:p-6">
          <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0 bg-muted rounded-xl overflow-hidden border-2 border-border">
            <Image 
              src={symbol} 
              alt={`${name} symbol`}
              fill
              className="object-cover"
              data-ai-hint="party symbol"
            />
          </div>
          
          <div className="flex-grow flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                {name}
              </h3>
              <Badge variant="outline" className="mt-1 border-primary/20 text-primary">
                Official Candidate
              </Badge>
            </div>
            
            <Button 
              size="lg" 
              onClick={onVote} 
              disabled={disabled}
              className={cn(
                "h-14 md:h-16 px-8 text-lg font-bold rounded-xl transition-all duration-300",
                "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20",
                "active:scale-95 disabled:bg-muted disabled:text-muted-foreground"
              )}
            >
              VOTE
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
