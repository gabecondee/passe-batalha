import type { Database } from './types';

// Incremental contract until the updated project schema can be used to regenerate types.
type MissionTimeFields = { daily_time?: string | null };

export type AppDatabase = Database & {
  public: { Tables: { missions: { Row: MissionTimeFields; Insert: MissionTimeFields } } };
};
