import type { Database } from './types';
import type { EnergyEntry } from '@/lib/energyHistory';

// Incremental contract for the energy migration, pending regeneration from the updated project schema.
type EnergyRow = EnergyEntry & { user_id: string };

export type AppDatabase = Database & {
  public: {
    Tables: {
      user_energy_checkins: {
        Row: EnergyRow;
        Insert: EnergyRow;
        Update: Partial<EnergyRow>;
        Relationships: [];
      };
    };
    Functions: {
      record_energy_checkin: {
        Args: { p_user_id: string; p_checkin_date: string; p_energy_level: number };
        Returns: number;
      };
    };
  };
};
