import type { Database, Json } from './types';

// Incremental mission contracts until the updated project schema can be used to regenerate types.
type MissionTimeFields = { daily_time?: string | null };

export type AppDatabase = Database & {
  public: {
    Tables: {
      mission_daily_orders: {
        Row: { user_id: string; mission_ids: string[] };
        Insert: { user_id: string; mission_ids?: string[] };
        Update: { mission_ids?: string[] };
        Relationships: [];
      };
      missions: { Row: MissionTimeFields; Insert: MissionTimeFields; Update: MissionTimeFields };
      mission_daily_steps: {
        Row: { id: string; mission_id: string; position: number; label: string };
        Insert: { id?: string; mission_id: string; position: number; label: string };
        Update: Record<string, never>;
        Relationships: [];
      };
      mission_daily_step_checks: {
        Row: { step_id: string; check_date: string };
        Insert: { step_id: string; check_date: string };
        Update: Record<string, never>;
        Relationships: [{
          foreignKeyName: 'mission_daily_step_checks_step_id_fkey';
          columns: ['step_id'];
          isOneToOne: false;
          referencedRelation: 'mission_daily_steps';
          referencedColumns: ['id'];
        }];
      };
    };
    Functions: {
      read_mission_daily_steps: {
        Args: { p_mission_id: string; p_day?: string };
        Returns: { id: string; label: string; checked: boolean }[];
      };
      edit_mission_daily_steps: {
        Args: { p_mission_id: string; p_original: string[]; p_labels: string[]; p_timezone: string; p_expected: Json; p_patch: Json };
        Returns: { effective_on: string | null }[];
      };
      set_mission_daily_step_check: {
        Args: { p_mission_id: string; p_step_id: string; p_day: string; p_checked: boolean };
        Returns: undefined;
      };
      create_mission_with_daily_steps: {
        Args: { p_mission: Json; p_steps: string[] };
        Returns: (Database['public']['Tables']['missions']['Row'] & MissionTimeFields)[];
      };
    };
  };
};
