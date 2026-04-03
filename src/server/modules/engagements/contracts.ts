import { z } from 'zod';

export const createEngagementSchema = z.object({
  clientName: z.string().min(1),
  opportunityTitle: z.string().min(1),
  currentStage: z.string().min(1),
});

export const intakeMessageSchema = z.object({
  prompt: z.string().min(1),
});
