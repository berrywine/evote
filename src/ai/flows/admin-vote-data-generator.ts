'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating simulated vote datasets.
 *
 * - adminVoteDataGenerator - A function that generates a realistic, simulated vote dataset.
 * - AdminVoteDataGeneratorInput - The input type for the adminVoteDataGenerator function.
 * - AdminVoteDataGeneratorOutput - The return type for the adminVoteDataGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { v4 as uuidv4 } from 'uuid';

// Input Schema
const AdminVoteDataGeneratorInputSchema = z.object({
  partyNames: z
    .array(z.string())
    .min(2)
    .describe('Names of parties to generate votes for, e.g., ["Party A", "Party B", "Party C"].'),
  numberOfVotes: z
    .number()
    .int()
    .min(1)
    .describe('The total number of votes to simulate.'),
  startDate: z
    .string()
    .datetime()
    .optional()
    .describe('Optional start date for vote timestamps (ISO 8601 format). Defaults to 30 days ago from now.'),
  endDate: z
    .string()
    .datetime()
    .optional()
    .describe('Optional end date for vote timestamps (ISO 8601 format). Defaults to the current time.'),
});
export type AdminVoteDataGeneratorInput = z.infer<typeof AdminVoteDataGeneratorInputSchema>;

// Output Schema for the AI model (just party names)
const GeneratedPartyVotesSchema = z.array(
  z.string().describe('The name of the party that received this vote.')
);

// Final Output Schema for the flow
const AdminVoteDataGeneratorOutputSchema = z.array(
  z.object({
    partyName: z.string().describe('The name of the party that received the vote.'),
    timestamp: z.string().datetime().describe('The timestamp when the vote was cast (ISO 8601 format).'),
    voteId: z.string().uuid().describe('A unique identifier for the vote (UUID v4 format).'),
  })
);
export type AdminVoteDataGeneratorOutput = z.infer<typeof AdminVoteDataGeneratorOutputSchema>;

// Define the prompt
const generatePartyVotesPrompt = ai.definePrompt({
  name: 'generatePartyVotesPrompt',
  input: { schema: AdminVoteDataGeneratorInputSchema },
  output: { schema: GeneratedPartyVotesSchema },
  prompt: `You are a vote data generator. Your task is to simulate a voting outcome by assigning votes to parties.\n\nGiven the following party names and the total number of votes to generate:\nParty Names: {{json partyNames}}\nNumber of Votes: {{{numberOfVotes}}}\n\nGenerate a JSON array of exactly {{{numberOfVotes}}} strings. Each string in the array must be one of the provided party names.\nDistribute the votes realistically, meaning some parties might receive more votes than others, mimicking a typical election outcome. Do not output anything else, only the JSON array.\n\nExample output:\n["Party A", "Party B", "Party A", "Party C", "Party B", ...]`,
});

// Helper function to generate a random date within a range
function getRandomDate(start: Date, end: Date): Date {
  const diff = end.getTime() - start.getTime();
  const randomTime = start.getTime() + Math.random() * diff;
  return new Date(randomTime);
}

// Define the Genkit flow
const adminVoteDataGeneratorFlow = ai.defineFlow(
  {
    name: 'adminVoteDataGeneratorFlow',
    inputSchema: AdminVoteDataGeneratorInputSchema,
    outputSchema: AdminVoteDataGeneratorOutputSchema,
  },
  async (input) => {
    // Call the prompt to get the list of party names for each vote
    const { output: generatedPartyNames } = await generatePartyVotesPrompt(input);

    if (!generatedPartyNames) {
      throw new Error('Failed to generate party names for votes.');
    }

    const now = new Date();
    const defaultStartDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000); // 30 days ago
    const defaultEndDate = now;

    const startDate = input.startDate ? new Date(input.startDate) : defaultStartDate;
    const endDate = input.endDate ? new Date(input.endDate) : defaultEndDate;

    // Map the generated party names to the final vote structure, adding timestamps and UUIDs
    const generatedVotes: AdminVoteDataGeneratorOutput = generatedPartyNames.map((partyName) => ({
      partyName,
      timestamp: getRandomDate(startDate, endDate).toISOString(),
      voteId: uuidv4(), // Generate a unique UUID for each vote
    }));

    return generatedVotes;
  }
);

// Exported wrapper function
export async function adminVoteDataGenerator(
  input: AdminVoteDataGeneratorInput
): Promise<AdminVoteDataGeneratorOutput> {
  return adminVoteDataGeneratorFlow(input);
}
