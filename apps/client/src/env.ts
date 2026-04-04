import { z } from 'zod';

const envSchema = z.object({
  VITE_APP_ENV: z.enum(['development', 'production', 'test']).optional().default('development'),
  // Add other required Vite env vars here if any ever get added back.
  // This serves as an open-source equivalent to @emss/make-dotenv validation
});

// Since we use Vite, environment variables are exposed on import.meta.env
// Ensure parsing works during build or dev
export const env = envSchema.parse({
  VITE_APP_ENV: import.meta.env?.MODE || 'development'
});
