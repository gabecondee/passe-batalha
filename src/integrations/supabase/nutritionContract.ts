import type { Json } from './types';
// Additive contract pending official regeneration from the adopted schema.
export type NutritionDatabase = { public: { Tables: { nutrition_days: {
 Row: { user_id: string; day: string; meals: Json; completed: string[]; water: number[] };
 Insert: never; Update: never; Relationships: [];
} }; Functions: { update_nutrition_day: {
 Args: { p_action?: string; p_meal?: string; p_slot?: number; p_checked?: boolean };
 Returns: Json;
} } } };
