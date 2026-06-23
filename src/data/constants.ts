export interface LanguageOption {
  code: string;
  name: string;
  localName: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en-IN", name: "English (India)", localName: "English", flag: "🇮🇳" },
  { code: "hi-IN", name: "Hindi", localName: "हिन्दी", flag: "🇮🇳" },
  { code: "ta-IN", name: "Tamil", localName: "தமிழ்", flag: "🇮🇳" },
  { code: "te-IN", name: "Telugu", localName: "తెలుగు", flag: "🇮🇳" },
  { code: "kn-IN", name: "Kannada", localName: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ml-IN", name: "Malayalam", localName: "മലയാളം", flag: "🇮🇳" },
  { code: "gu-IN", name: "Gujarati", localName: "ગુજરાતી", flag: "🇮🇳" },
  { code: "bn-IN", name: "Bengali", localName: "বাংলা", flag: "🇮🇳" },
  { code: "mr-IN", name: "Marathi", localName: "मराठी", flag: "🇮🇳" },
];

export interface ConditionOption {
  key: string;
  name: string;
  description: string;
}

export const HEALTH_CONDITIONS: ConditionOption[] = [
  { key: "type_2_diabetes", name: "Type 2 Diabetes", description: "Monitor refined carbs, added sugars, and high GA values." },
  { key: "type_1_diabetes", name: "Type 1 Diabetes", description: "Vigilant tracking of total complex carbohydrate loads." },
  { key: "hypertension", name: "Hypertension (High Blood Pressure)", description: "Strict monitoring of sodium chloride (salt) limits." },
  { key: "heart_disease", name: "Heart Disease", description: "Alert warnings for trans-fats and excessive saturated lipids." },
  { key: "kidney_disease", name: "Chronic Kidney Disease (CKD)", description: "Track sodium inputs to protect glomerular load." },
  { key: "celiac_disease", name: "Celiac Disease", description: "Autoimmune trigger alert for gluten, wheat, barley, and rye." },
  { key: "gluten_intolerance", name: "Gluten Intolerance", description: "Warn about standard gluten levels causing gut strain." },
  { key: "lactose_intolerance", name: "Lactose Intolerance", description: "Alert on dairy lactose components casing gas & bloating." },
  { key: "peanut_allergy", name: "Peanut / Groundnut Allergy", description: "IgE immune alert. High risk of anaphylactic response." },
  { key: "tree_nut_allergy", name: "Tree Nut Allergy", description: "IgE warning for almonds, cashews, walnuts, pistachios, etc." },
  { key: "milk_allergy", name: "Milk / Curd Allergy", description: "Immunogenic warning for milk whey and casein contents." },
  { key: "egg_allergy", name: "Egg Allergy", description: "IgE immunological reaction alert to egg proteins." },
  { key: "soy_allergy", name: "Soy Allergy", description: "Soy protein isolate and soybean lecithin allergies." },
  { key: "wheat_allergy", name: "Wheat Allergy", description: "Extreme grain allergic reaction completely separate to celiac." },
  { key: "shellfish_allergy", name: "Shellfish Allergy", description: "Severe risk of permanent shrimp/crab anaphylactic trigger." },
  { key: "fish_allergy", name: "Fish Allergy", description: "Parvalbumin protein allergy related to marine/freshwater." },
  { key: "sesame_allergy", name: "Sesame Allergy", description: "Sesame seed and sesame cooking oil IgE alerts." },
  { key: "hypothyroidism", name: "Hypothyroidism", description: "Suggest alert warning regarding goitrogenic raw soy." },
  { key: "hyperthyroidism", name: "Hyperthyroidism", description: "Monitor excess consumption of inorganic iodized salt." },
  { key: "ibs", name: "Irritable Bowel Syndrome (IBS)", description: "Alert regarding fermentable sugars and gut-stiffening carrageenan." },
  { key: "inflammatory_bowel_disease", name: "Inflammatory Bowel Disease (IBD)", description: "Promote warning on emulsifiers irritating bowel lining." },
  { key: "asthma", name: "Asthma", description: "Warning regarding additives (sodium benzoate/sulfite) trigger." },
  { key: "pregnancy", name: "Pregnancy", description: "Advise selectively regarding caffeine limits & standard alcohol." },
  { key: "obesity", name: "Obesity / Weight Management", description: "Warn high glycemic fats, sucrose loads and dense lipids." },
  { key: "liver_disease", name: "Liver Disease", description: "Moderate toxic fat loads and fully restrict standard alcohol." },
  { key: "phenylketonuria", name: "Phenylketonuria (PKU)", description: "MANDATORY warning on chemical sweeteners bearing phenylalanine (Aspartame)." },
  { key: "msg_sensitivity", name: "MSG Sensitivity", description: "Monosodium glutamate chemical compound hypersensitivity." },
  { key: "anxiety", name: "Anxiety Disorder", description: "Limit high stimulant doses like caffeine trigger." },
  { key: "blood_thinners", name: "Taking Blood Thinners (Warfarin)", description: "Track foods that carry massive Vitamin K levels." },
  { key: "fructose_malabsorption", name: "Fructose Malabsorption", description: "Direct restriction on concentrated high-fructose loads." }
];
