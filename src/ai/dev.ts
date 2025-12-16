import { config } from 'dotenv';
config();

import '@/ai/flows/refine-proposal-content.ts';
import '@/ai/flows/generate-proposal-outline.ts';
import '@/ai/flows/extract-project-details-from-tender.ts';