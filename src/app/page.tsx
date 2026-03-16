'use client';

import React, { useState, useEffect } from 'react';
import { PartyCard } from '@/components/evm/PartyCard';
import { playBeep } from '@/lib/audio-utils';
import { saveVote, hasVotedInSession, resetSession, getVotedPartyName } from '@/lib/vote-store';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ShieldCheck, Cpu, LayoutDashboard, RefreshCw, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { v4 as uuidv4 } from 'uuid';

const PARTIES = [
  { 
    id: '1', 
    name: 'DMP – Dravidian Movement Party', 
    symbol: PlaceHolderImages[0].imageUrl,
    candidateImage: PlaceHolderImages[4].imageUrl 
  },
  { 
    id: '2', 
    name: 'ADMP - Anna Dravidian Movement Party', 
    symbol: PlaceHolderImages[1].imageUrl,
    candidateImage: PlaceHolderImages[5].imageUrl 
  },
  { 
    id: '3', 
    name: 'TDM - Tamizh Desiya mandram', 
    symbol: PlaceHolderImages[2].imageUrl,
    candidateImage: PlaceHolderImages[6].imageUrl 
  },
  { 
    id: '4', 
    name: 'VTK - Vetri tamilar kazhagam', 
    symbol: PlaceHolderImages[3].imageUrl,
    candidateImage: PlaceHolderImages[7].imageUrl 
  },
  { 
    id: '5', 
    name: 'None of the Above', 
    symbol: PlaceHolderImages[8].imageUrl,
    candidateImage: undefined 
  },
];

export default function VotingConsole() {
  const [displayMessage, setDisplayMessage] = useState('Please select a party to vote');
  const [votedParty, setVotedParty] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);

  useEffect(() => {
    const sessionVoted = hasVotedInSession();
    if (sessionVoted) {
      setVotedParty(getVotedPartyName());
      setDisplayMessage('VOTING COMPLETED. THANK YOU.');
    }
    setIsReady(true);
  }, []);

  const handleVote = (partyName: string) => {
    if (votedParty) return;

    playBeep();
    const voteId = uuidv4();
    const vote = {
      voteId,
      partyName,
      timestamp: new Date().toISOString(),
    };

    saveVote(vote);
    setVotedParty(partyName);
    setDisplayMessage(`YOU VOTED FOR ${partyName.toUpperCase()}`);
    setShowConfirmPopup(true);
    
    // Hide popup after 5 seconds
    setTimeout(() => {
      setShowConfirmPopup(false);
    }, 5000);

    setTimeout(() => {
      setDisplayMessage('THANK YOU FOR VOTING. SESSION CLOSED.');
    }, 3000);
  };

  const handleResetSession = () => {
    resetSession();
    setVotedParty(null);
    setShowConfirmPopup(false);
    setDisplayMessage('Please select a party to vote');
  };

  if (!isReady) return null;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-headline relative overflow-x-hidden">
      {/* Vote Confirmation Popup Overlay */}
      {showConfirmPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-card border-4 border-primary p-12 rounded-3xl shadow-[0_0_50px_rgba(var(--primary),0.3)] max-w-lg w-full text-center space-y-8 animate-in zoom-in-95 duration-300">
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 border-2 border-green-500/30">
                <CheckCircle2 className="w-16 h-16" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-4xl font-black tracking-tighter text-primary">VOTE RECORDED</h3>
              <div className="p-6 bg-muted rounded-2xl border border-border">
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-2">You Voted For</p>
                <p className="text-2xl font-extrabold text-foreground">{votedParty}</p>
              </div>
            </div>
            <p className="text-muted-foreground font-body">This message will close automatically...</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary border border-primary/20">
              <Cpu className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              E-VOTE CONSOLE
            </h1>
          </div>
          <div className="flex gap-2">
            {votedParty && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleResetSession}
                className="gap-2 border-primary/50 text-primary hover:bg-primary/10"
              >
                <RefreshCw className="w-4 h-4" />
                Reset Machine
              </Button>
            )}
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-primary">
                <LayoutDashboard className="w-4 h-4" />
                Admin Access
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-grow max-w-4xl">
        <div className="mb-12 text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter">
            Digital Electronic Voting Machine
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            Secure, anonymous, and instant election management. Your vote is your power.
          </p>
        </div>

        {/* Display Panel */}
        <div className="mb-12 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-black rounded-xl border-4 border-muted-foreground/30 p-8 shadow-2xl flex items-center justify-center min-h-[120px]">
            <div className="lcd-display text-2xl md:text-3xl text-center font-mono animate-pulse-blue">
              {displayMessage}
            </div>
          </div>
        </div>

        {/* Party List */}
        <div className="grid gap-4">
          {PARTIES.map((party) => (
            <PartyCard
              key={party.id}
              name={party.name}
              symbol={party.symbol}
              candidateImage={party.candidateImage}
              disabled={!!votedParty}
              isVotedFor={votedParty === party.name}
              onVote={() => handleVote(party.name)}
            />
          ))}
        </div>

        {votedParty && (
          <div className="mt-8 flex flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl text-center max-w-md">
              <p className="text-sm font-medium text-primary">
                The machine is currently locked to prevent double voting. 
                A polling officer must reset the machine for the next voter.
              </p>
            </div>
            <Button 
              size="lg" 
              onClick={handleResetSession}
              className="gap-2 bg-primary text-primary-foreground font-bold shadow-xl hover:scale-105 transition-transform"
            >
              <RefreshCw className="w-5 h-5" />
              Prepare for Next Voter
            </Button>
          </div>
        )}

        {/* Security Banner */}
        {!votedParty && (
          <div className="mt-16 bg-muted/30 border border-border/50 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Encrypted Voting System</h4>
              <p className="text-muted-foreground text-sm font-body">
                This system uses military-grade encryption to ensure your vote is secure and anonymous.
                Once cast, your vote cannot be altered or deleted.
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="py-8 border-t border-border mt-12 bg-card/20 text-center">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} E-Vote Console. College Project Simulation.
        </p>
      </footer>
    </div>
  );
}
