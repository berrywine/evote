'use client';

import React, { useState, useEffect } from 'react';
import { getVotes, clearVotes, setBulkVotes, Vote } from '@/lib/vote-store';
import { AdminChart } from '@/components/evm/AdminChart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  BarChart3, 
  Trash2, 
  Sparkles, 
  History, 
  TrendingUp, 
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { adminVoteDataGenerator } from '@/ai/flows/admin-vote-data-generator';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const PARTIES = [
  'DMP – Dravidian Movement Party', 
  'ADMP - Anna Dravidian Movement Party', 
  'TDM - Tamizh Desiya mandram', 
  'VTK - Vetri tamilar kazhagam',
  'None of the Above'
];

export default function AdminDashboard() {
  const [votes, setVotes] = useState<Vote[]>([]);
  const [loading, setLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setVotes(getVotes());
  }, []);

  const refreshData = () => {
    setVotes(getVotes());
    toast({
      title: "Data Refreshed",
      description: "Successfully fetched latest vote counts.",
    });
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all vote data? This action is irreversible.')) {
      clearVotes();
      setVotes([]);
      toast({
        variant: "destructive",
        title: "Database Cleared",
        description: "All voting records have been removed.",
      });
    }
  };

  const handleGenerateSyntheticData = async () => {
    setLoading(true);
    try {
      const result = await adminVoteDataGenerator({
        partyNames: PARTIES,
        numberOfVotes: 100,
      });
      
      const mappedVotes: Vote[] = result.map(v => ({
        voteId: v.voteId,
        partyName: v.partyName,
        timestamp: v.timestamp
      }));

      setBulkVotes(mappedVotes);
      setVotes(mappedVotes);
      toast({
        title: "Synthetic Data Generated",
        description: "100 realistic votes have been added to the system.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate synthetic data. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const getResults = () => {
    const counts = PARTIES.map(party => ({
      partyName: party,
      count: votes.filter(v => v.partyName === party).length
    }));
    return counts;
  };

  if (!isClient) return null;

  const results = getResults();
  const totalVotes = votes.length;

  return (
    <div className="min-h-screen bg-background font-headline">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3">
              <BarChart3 className="w-7 h-7 text-primary" />
              Admin Results Dashboard
            </h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={refreshData} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Sync
            </Button>
            <Button variant="destructive" size="sm" onClick={handleClear} className="gap-2">
              <Trash2 className="w-4 h-4" />
              Reset Machine
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="pb-2">
              <CardDescription className="font-body">Total Votes Cast</CardDescription>
              <CardTitle className="text-4xl font-black text-primary">{totalVotes}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                <TrendingUp className="w-3 h-3 text-green-500" />
                Live updating via local storage
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-border/50">
            <CardHeader className="pb-2">
              <CardDescription className="font-body">Active Parties</CardDescription>
              <CardTitle className="text-4xl font-black text-secondary">{PARTIES.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                <ShieldCheck className="w-3 h-3 text-primary" />
                Authorized by Election Board
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer" onClick={handleGenerateSyntheticData}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardDescription className="font-body text-primary/80">Populate Testing Data</CardDescription>
                <Badge variant="secondary" className="bg-primary text-primary-foreground">AI Powered</Badge>
              </div>
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                {loading ? 'Generating...' : 'Run Simulation'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                Uses Gemini GenAI to create 100 realistic vote samples for testing.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Chart Card */}
        <Card className="mb-8 border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Voting Trends (Bar Chart)
            </CardTitle>
            <CardDescription className="font-body">
              Real-time distribution of votes across all candidates.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AdminChart data={results} />
          </CardContent>
        </Card>

        {/* Detailed Table Card */}
        <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <History className="w-6 h-6 text-primary" />
              Detailed Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {results.sort((a, b) => b.count - a.count).map((item, idx) => (
                <div key={item.partyName} className="flex items-center justify-between p-4 rounded-xl bg-muted/20 border border-border/50">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm">
                      #{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-lg">{item.partyName}</h4>
                      <p className="text-xs text-muted-foreground font-body">Official Candidate</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black">{item.count}</span>
                    <p className="text-xs text-muted-foreground font-body">Total Votes</p>
                  </div>
                </div>
              ))}
              {totalVotes === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="font-body">No voting data found in the system.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}