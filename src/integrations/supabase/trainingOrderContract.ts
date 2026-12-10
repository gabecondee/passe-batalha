// Contract for the additive migration until the project types are regenerated.
export type TrainingOrderDatabase = {
  public: {
    Tables: {
      training_exercise_orders: {
        Row: { user_id: string; day_of_week: string; exercise_ids: string[] };
        Insert: { user_id: string; day_of_week: string; exercise_ids: string[] };
        Update: { exercise_ids?: string[] };
        Relationships: [];
      };
    };
  };
};
