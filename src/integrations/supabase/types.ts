export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      achievement_xp_rules: {
        Row: {
          achievement_id: string
          area: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          area: string
          xp: number
        }
        Update: {
          achievement_id?: string
          area?: string
          xp?: number
        }
        Relationships: []
      }
      agenda_categories: {
        Row: {
          bg: string | null
          color: string | null
          created_at: string | null
          icon: string | null
          id: string
          key: string
          label: string
        }
        ComputedFields: never
        Insert: {
          bg?: string | null
          color?: string | null
          created_at?: string | null
          icon?: string | null
          id?: string
          key: string
          label: string
        }
        Update: {
          bg?: string | null
          color?: string | null
          created_at?: string | null
          icon?: string | null
          id?: string
          key?: string
          label?: string
        }
        Relationships: []
      }
      agenda_events: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          event_date: string
          event_time: string | null
          google_calendar_id: string | null
          google_calendar_link: string | null
          id: string
          recurrence: string | null
          source: string | null
          status: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          event_date: string
          event_time?: string | null
          google_calendar_id?: string | null
          google_calendar_link?: string | null
          id?: string
          recurrence?: string | null
          source?: string | null
          status?: string | null
          title: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          event_date?: string
          event_time?: string | null
          google_calendar_id?: string | null
          google_calendar_link?: string | null
          id?: string
          recurrence?: string | null
          source?: string | null
          status?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      boss_battles: {
        Row: {
          boss_id: string
          created_at: string | null
          days_history: Json | null
          duration_days: number | null
          id: string
          started_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          boss_id: string
          created_at?: string | null
          days_history?: Json | null
          duration_days?: number | null
          id?: string
          started_at?: string | null
          status: string
          user_id: string
        }
        Update: {
          boss_id?: string
          created_at?: string | null
          days_history?: Json | null
          duration_days?: number | null
          id?: string
          started_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      cakto_products: {
        Row: {
          cakto_product_id: string
          name: string | null
          plan: string
        }
        ComputedFields: never
        Insert: {
          cakto_product_id: string
          name?: string | null
          plan: string
        }
        Update: {
          cakto_product_id?: string
          name?: string | null
          plan?: string
        }
        Relationships: []
      }
      cakto_subscriptions: {
        Row: {
          cakto_customer_id: string | null
          cakto_subscription_id: string | null
          created_at: string | null
          current_period_end: string | null
          email: string
          id: string
          plan: string | null
          status: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cakto_customer_id?: string | null
          cakto_subscription_id?: string | null
          created_at?: string | null
          current_period_end?: string | null
          email: string
          id?: string
          plan?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          cakto_customer_id?: string | null
          cakto_subscription_id?: string | null
          created_at?: string | null
          current_period_end?: string | null
          email?: string
          id?: string
          plan?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      cakto_webhook_events: {
        Row: {
          cakto_event_id: string | null
          error: string | null
          event_type: string
          id: string
          payload: NonNullable<Json>
          processed: boolean | null
          received_at: string | null
        }
        ComputedFields: never
        Insert: {
          cakto_event_id?: string | null
          error?: string | null
          event_type: string
          id?: string
          payload: NonNullable<Json>
          processed?: boolean | null
          received_at?: string | null
        }
        Update: {
          cakto_event_id?: string | null
          error?: string | null
          event_type?: string
          id?: string
          payload?: NonNullable<Json>
          processed?: boolean | null
          received_at?: string | null
        }
        Relationships: []
      }
      custom_bosses: {
        Row: {
          abilities: Json | null
          attribute_area: string | null
          class: string | null
          created_at: string | null
          daily_tasks: Json | null
          description: string | null
          difficulty: string | null
          duration_days: number | null
          id: string
          is_system: boolean | null
          max_fails: number | null
          name: string
          origin: string | null
          penalty_xp: number | null
          portrait: string | null
          rules: Json | null
          user_id: string | null
          vice: string | null
          weaknesses: Json | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          abilities?: Json | null
          attribute_area?: string | null
          class?: string | null
          created_at?: string | null
          daily_tasks?: Json | null
          description?: string | null
          difficulty?: string | null
          duration_days?: number | null
          id: string
          is_system?: boolean | null
          max_fails?: number | null
          name: string
          origin?: string | null
          penalty_xp?: number | null
          portrait?: string | null
          rules?: Json | null
          user_id?: string | null
          vice?: string | null
          weaknesses?: Json | null
          xp_reward?: number | null
        }
        Update: {
          abilities?: Json | null
          attribute_area?: string | null
          class?: string | null
          created_at?: string | null
          daily_tasks?: Json | null
          description?: string | null
          difficulty?: string | null
          duration_days?: number | null
          id?: string
          is_system?: boolean | null
          max_fails?: number | null
          name?: string
          origin?: string | null
          penalty_xp?: number | null
          portrait?: string | null
          rules?: Json | null
          user_id?: string | null
          vice?: string | null
          weaknesses?: Json | null
          xp_reward?: number | null
        }
        Relationships: []
      }
      diet_plans: {
        Row: {
          activity: string | null
          age: number | null
          carbs_target: number | null
          created_at: string | null
          fat_target: number | null
          gender: string | null
          goal: string | null
          height: number | null
          id: string
          kcal_target: number | null
          protein_target: number | null
          user_id: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          activity?: string | null
          age?: number | null
          carbs_target?: number | null
          created_at?: string | null
          fat_target?: number | null
          gender?: string | null
          goal?: string | null
          height?: number | null
          id?: string
          kcal_target?: number | null
          protein_target?: number | null
          user_id: string
          weight?: number | null
        }
        Update: {
          activity?: string | null
          age?: number | null
          carbs_target?: number | null
          created_at?: string | null
          fat_target?: number | null
          gender?: string | null
          goal?: string | null
          height?: number | null
          id?: string
          kcal_target?: number | null
          protein_target?: number | null
          user_id?: string
          weight?: number | null
        }
        Relationships: []
      }
      exercises: {
        Row: {
          created_at: string | null
          day_of_week: string | null
          id: string
          name: string
          reps: number | null
          sets: number | null
          sets_details: Json | null
          user_id: string
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          day_of_week?: string | null
          id?: string
          name: string
          reps?: number | null
          sets?: number | null
          sets_details?: Json | null
          user_id: string
          weight_kg?: number | null
        }
        Update: {
          created_at?: string | null
          day_of_week?: string | null
          id?: string
          name?: string
          reps?: number | null
          sets?: number | null
          sets_details?: Json | null
          user_id?: string
          weight_kg?: number | null
        }
        Relationships: []
      }
      foods: {
        Row: {
          carbs: number | null
          created_at: string | null
          fat: number | null
          id: string
          kcal: number | null
          meal_id: string
          name: string | null
          protein: number | null
          quantity: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          carbs?: number | null
          created_at?: string | null
          fat?: number | null
          id?: string
          kcal?: number | null
          meal_id: string
          name?: string | null
          protein?: number | null
          quantity?: number | null
          user_id: string
        }
        Update: {
          carbs?: number | null
          created_at?: string | null
          fat?: number | null
          id?: string
          kcal?: number | null
          meal_id?: string
          name?: string | null
          protein?: number | null
          quantity?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "foods_meal_id_fkey"
            columns: ["meal_id"]
            isOneToOne: false
            referencedRelation: "meals"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_connections: {
        Row: {
          access_token: string
          expires_at: string
          needs_reconnect: boolean
          refresh_token: string
          revision: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          expires_at: string
          needs_reconnect?: boolean
          refresh_token: string
          revision?: string
          user_id: string
        }
        Update: {
          access_token?: string
          expires_at?: string
          needs_reconnect?: boolean
          refresh_token?: string
          revision?: string
          user_id?: string
        }
        Relationships: []
      }
      google_calendar_oauth_states: {
        Row: {
          expires_at: string
          return_origin: string
          state_hash: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          return_origin: string
          state_hash: string
          user_id: string
        }
        Update: {
          expires_at?: string
          return_origin?: string
          state_hash?: string
          user_id?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          category: string
          content: string
          created_at: string | null
          entry_date: string | null
          id: string
          reading_minutes: number | null
          title: string
          user_id: string
          word_count: number | null
        }
        ComputedFields: never
        Insert: {
          category: string
          content: string
          created_at?: string | null
          entry_date?: string | null
          id?: string
          reading_minutes?: number | null
          title: string
          user_id: string
          word_count?: number | null
        }
        Update: {
          category?: string
          content?: string
          created_at?: string | null
          entry_date?: string | null
          id?: string
          reading_minutes?: number | null
          title?: string
          user_id?: string
          word_count?: number | null
        }
        Relationships: []
      }
      meals: {
        Row: {
          created_at: string | null
          id: string
          meal_time: string | null
          name: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          meal_time?: string | null
          name?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          meal_time?: string | null
          name?: string | null
          user_id?: string
        }
        Relationships: []
      }
      missions: {
        Row: {
          attribute: string
          completed_dates: Json | null
          created_at: string | null
          daily_action: string | null
          deadline: string | null
          description: string | null
          difficulty: number
          id: string
          last_daily_action_date: string | null
          name: string
          notified: boolean | null
          progress: number | null
          status: string | null
          type: string | null
          user_id: string
          week_days: Json | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          attribute: string
          completed_dates?: Json | null
          created_at?: string | null
          daily_action?: string | null
          deadline?: string | null
          description?: string | null
          difficulty: number
          id?: string
          last_daily_action_date?: string | null
          name: string
          notified?: boolean | null
          progress?: number | null
          status?: string | null
          type?: string | null
          user_id: string
          week_days?: Json | null
          xp_reward?: number | null
        }
        Update: {
          attribute?: string
          completed_dates?: Json | null
          created_at?: string | null
          daily_action?: string | null
          deadline?: string | null
          description?: string | null
          difficulty?: number
          id?: string
          last_daily_action_date?: string | null
          name?: string
          notified?: boolean | null
          progress?: number | null
          status?: string | null
          type?: string | null
          user_id?: string
          week_days?: Json | null
          xp_reward?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar: string | null
          avatar_url: string | null
          birth_date: string | null
          class: string | null
          created_at: string
          current_xp: number
          energy: number
          gender: string | null
          height: number | null
          id: string
          last_seen_level: number | null
          level: number
          main_area: string | null
          max_energy: number
          name: string
          onboarding_completed: boolean | null
          password_set: boolean
          rank: number
          title: string
          total_xp: number
          updated_at: string
          weight: number | null
          xp_financial: number | null
          xp_mental: number | null
          xp_physical: number | null
          xp_professional: number | null
          xp_spiritual: number | null
          xp_to_next_level: number
        }
        ComputedFields: never
        Insert: {
          avatar?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          class?: string | null
          created_at?: string
          current_xp?: number
          energy?: number
          gender?: string | null
          height?: number | null
          id: string
          last_seen_level?: number | null
          level?: number
          main_area?: string | null
          max_energy?: number
          name: string
          onboarding_completed?: boolean | null
          password_set?: boolean
          rank?: number
          title?: string
          total_xp?: number
          updated_at?: string
          weight?: number | null
          xp_financial?: number | null
          xp_mental?: number | null
          xp_physical?: number | null
          xp_professional?: number | null
          xp_spiritual?: number | null
          xp_to_next_level?: number
        }
        Update: {
          avatar?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          class?: string | null
          created_at?: string
          current_xp?: number
          energy?: number
          gender?: string | null
          height?: number | null
          id?: string
          last_seen_level?: number | null
          level?: number
          main_area?: string | null
          max_energy?: number
          name?: string
          onboarding_completed?: boolean | null
          password_set?: boolean
          rank?: number
          title?: string
          total_xp?: number
          updated_at?: string
          weight?: number | null
          xp_financial?: number | null
          xp_mental?: number | null
          xp_physical?: number | null
          xp_professional?: number | null
          xp_spiritual?: number | null
          xp_to_next_level?: number
        }
        Relationships: []
      }
      shop_items: {
        Row: {
          accent: string | null
          category: string
          cost: number
          created_at: string | null
          description: string | null
          id: string
          image_url: string
          name: string
          shield_days: number | null
          status: boolean
        }
        ComputedFields: never
        Insert: {
          accent?: string | null
          category: string
          cost?: number
          created_at?: string | null
          description?: string | null
          id: string
          image_url: string
          name: string
          shield_days?: number | null
          status?: boolean
        }
        Update: {
          accent?: string | null
          category?: string
          cost?: number
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string
          name?: string
          shield_days?: number | null
          status?: boolean
        }
        Relationships: []
      }
      skills: {
        Row: {
          attribute: string
          created_at: string | null
          description: string | null
          icon: string | null
          id: string
          is_default: boolean | null
          name: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          attribute: string
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          user_id?: string | null
        }
        Update: {
          attribute?: string
          created_at?: string | null
          description?: string | null
          icon?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string | null
          current_period_end: string | null
          id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_period_end?: string | null
          id?: string
          status: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_period_end?: string | null
          id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      training_plans: {
        Row: {
          age: number | null
          created_at: string | null
          days_of_week: Json | null
          height: number | null
          id: string
          schedule_time: string | null
          user_id: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          created_at?: string | null
          days_of_week?: Json | null
          height?: number | null
          id?: string
          schedule_time?: string | null
          user_id: string
          weight?: number | null
        }
        Update: {
          age?: number | null
          created_at?: string | null
          days_of_week?: Json | null
          height?: number | null
          id?: string
          schedule_time?: string | null
          user_id?: string
          weight?: number | null
        }
        Relationships: []
      }
      transactions: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          date: string
          description: string
          id: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string | null
          date: string
          description: string
          id?: string
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          date?: string
          description?: string
          id?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      user_achievements: {
        Row: {
          achievement_id: string
          id: string
          notified: boolean | null
          unlocked_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          id?: string
          notified?: boolean | null
          unlocked_at?: string | null
          user_id: string
        }
        Update: {
          achievement_id?: string
          id?: string
          notified?: boolean | null
          unlocked_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_attributes: {
        Row: {
          initial_xp: Json | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          initial_xp?: Json | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          initial_xp?: Json | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_day_muscles: {
        Row: {
          created_at: string | null
          day_of_week: string
          id: string
          muscles: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          day_of_week: string
          id?: string
          muscles?: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string | null
          day_of_week?: string
          id?: string
          muscles?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      user_economy: {
        Row: {
          best_streak: number | null
          last_checkin_date: string | null
          streak_days: number | null
          streak_shields: number | null
          total_fragments: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_streak?: number | null
          last_checkin_date?: string | null
          streak_days?: number | null
          streak_shields?: number | null
          total_fragments?: number | null
          user_id: string
        }
        Update: {
          best_streak?: number | null
          last_checkin_date?: string | null
          streak_days?: number | null
          streak_shields?: number | null
          total_fragments?: number | null
          user_id?: string
        }
        Relationships: []
      }
      user_redemptions: {
        Row: {
          cost: number
          created_at: string | null
          id: string
          item_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string | null
          id?: string
          item_id: string
          user_id: string
        }
        Update: {
          cost?: number
          created_at?: string | null
          id?: string
          item_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_redemptions_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "shop_items"
            referencedColumns: ["id"]
          },
        ]
      }
      user_stats: {
        Row: {
          diet_plans_created: number | null
          journal_entries: number | null
          seasons_won: number | null
          trainings_completed: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          diet_plans_created?: number | null
          journal_entries?: number | null
          seasons_won?: number | null
          trainings_completed?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          diet_plans_created?: number | null
          journal_entries?: number | null
          seasons_won?: number | null
          trainings_completed?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      workout_logs: {
        Row: {
          created_at: string | null
          date: string | null
          details: Json | null
          id: string
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date?: string | null
          details?: Json | null
          id?: string
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          date?: string | null
          details?: Json | null
          id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: []
      }
      xp_events: {
        Row: {
          amount: number
          area: string
          balance_after: number
          created_at: string
          id: string
          metadata: NonNullable<Json>
          requested_amount: number
          source_id: string
          source_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          area: string
          balance_after: number
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          requested_amount: number
          source_id: string
          source_type: string
          user_id: string
        }
        Update: {
          amount?: number
          area?: string
          balance_after?: number
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          requested_amount?: number
          source_id?: string
          source_type?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      global_ranking: {
        Row: {
          avatar: string | null
          created_at: string | null
          id: string | null
          name: string | null
          streak: number | null
          total_xp: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      delete_user_account: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      record_xp_event: {
        Args: {
          p_amount: number
          p_area: string
          p_id: string
          p_metadata?: Json
          p_source: string
          p_user: string
        }
        Returns: undefined
      }
      xp_control_status: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
