export type SeverityLevel = "mild" | "moderate" | "severe";

export interface HealthCondition {
  condition_key: string;
  condition_name: string;
  severity: SeverityLevel;
  notes?: string;
}

export interface NutrimentData {
  energy_kcal: number;
  fat: number;
  saturated_fat: number;
  trans_fat: number;
  carbohydrates: number;
  sugars: number;
  added_sugars: number;
  fiber: number;
  proteins: number;
  salt: number;
  sodium: number;
}

export interface Product extends NutrimentData {
  barcode: string;
  product_name: string;
  brand: string;
  category: string;
  subcategory?: string | null;
  ingredients_text: string;
  ingredients_list: string[];
  allergens?: string[];
  is_vegetarian?: number;
  is_vegan?: number;
  nova_group?: number;
  nutriscore_grade?: string;
  serving_size?: string;
  image_url?: string | null;
  manufacturer?: string | null;
  country?: string;
  source?: "local_db" | "open_food_facts";
}

export interface RuleFlag {
  ingredient: string;
  condition: string;
  risk: "avoid" | "moderate" | "safe";
  reason: string;
}

export interface AnalysisResult {
  verdict: "safe" | "moderate" | "avoid";
  verdict_color: "green" | "orange" | "red";
  verdict_emoji: string;
  headline: string;
  explanation: string;
  flagged_ingredients: RuleFlag[];
  nutrition_notes: string;
  safer_alternative_tip: string | null;
}

export interface ScanHistoryItem {
  id?: string;
  barcode: string;
  product_name: string;
  brand: string;
  verdict: "safe" | "moderate" | "avoid";
  verdict_color: "green" | "orange" | "red";
  explanation: string;
  flagged_ingredients: RuleFlag[];
  scanned_at: string;
}

export interface UserProfile {
  name: string;
  conditions: HealthCondition[];
}

export interface VoiceLog {
  id?: string;
  transcript: string;
  english_transcript?: string;
  language: string;
  action: string;
  created_at: string;
}

export interface WeeklyStats {
  total: number;
  safe_count: number;
  moderate_count: number;
  avoid_count: number;
  most_scanned_brand?: string | null;
  top_avoided_ingredient?: string | null;
}
