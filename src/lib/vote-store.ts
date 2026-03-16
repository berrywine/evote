'use client';

export type Vote = {
  voteId: string;
  partyName: string;
  timestamp: string;
};

const VOTE_KEY = 'evote_console_votes';
const SESSION_VOTE_KEY = 'evote_session_voted';
const SESSION_PARTY_KEY = 'evote_session_party';

export const getVotes = (): Vote[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(VOTE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveVote = (vote: Vote) => {
  const votes = getVotes();
  const newVotes = [...votes, vote];
  localStorage.setItem(VOTE_KEY, JSON.stringify(newVotes));
  localStorage.setItem(SESSION_VOTE_KEY, 'true');
  localStorage.setItem(SESSION_PARTY_KEY, vote.partyName);
};

export const clearVotes = () => {
  localStorage.removeItem(VOTE_KEY);
  localStorage.removeItem(SESSION_VOTE_KEY);
  localStorage.removeItem(SESSION_PARTY_KEY);
};

export const resetSession = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_VOTE_KEY);
  localStorage.removeItem(SESSION_PARTY_KEY);
};

export const hasVotedInSession = (): boolean => {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(SESSION_VOTE_KEY) === 'true';
};

export const getVotedPartyName = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(SESSION_PARTY_KEY);
};

export const setBulkVotes = (votes: Vote[]) => {
  localStorage.setItem(VOTE_KEY, JSON.stringify(votes));
};