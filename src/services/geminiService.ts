import { GoogleGenAI, Type } from "@google/genai";
import { Product, HealthCondition, RuleFlag, AnalysisResult } from "../types";
import { runRuleCheck, CONDITIONS_CATALOG } from "../data/ingredientRules";

let aiInstance: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY || "";
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey.trim() !== "") {
      aiInstance = new GoogleGenAI({
        apiKey: apiKey.trim(),
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiInstance;
}

export async function analyzeProductClinical(
  product: Product,
  userConditions: HealthCondition[]
): Promise<AnalysisResult> {
  // Step 1: Run local rule check (highly accurate, fast, and deterministic helper)
  const ruleFlags = runRuleCheck(product.ingredients_list, userConditions);

  // Default values
  let verdict: "safe" | "moderate" | "avoid" = "safe";
  let headline = `Product appears safe for your dietary profile.`;
  let explanation = `No high-risk ingredient warning rules were triggered by ${product.product_name}. Check nutrition facts for daily value guidance.`;
  let nutritionNotes = "";
  let saferAlternativeTip: string | null = null;

  // Overrides based on deterministic rule flags
  const hasAvoidMatch = ruleFlags.some((f) => f.risk === "avoid");
  const hasModerateMatch = ruleFlags.some((f) => f.risk === "moderate");

  if (hasAvoidMatch) {
    verdict = "avoid";
    headline = "🚫 Refrain from consuming this product due to high-risk ingredient triggers.";
  } else if (hasModerateMatch) {
    verdict = "moderate";
    headline = "⚠️ Consume in moderation according to metabolic tolerance.";
  }

  // Compile detailed rules reasoning to assist the fallback as well as LLM prompt
  const flagsReasonDetail = ruleFlags
    .map((f) => `'${f.ingredient}' poses a ${f.risk.toUpperCase()} risk for [${CONDITIONS_CATALOG[f.condition] || f.condition}]: ${f.reason}`)
    .join("; ");

  if (flagsReasonDetail) {
    explanation = `Rule Engine Analysis: ${flagsReasonDetail}`;
  }

  const ai = getGenAI();
  if (ai) {
    try {
      const systemInstruction = `You are an expert clinical nutritionist AI assistant for NutriGuard AI, a food safety scanning application.
Your task is to analyze packaged food products and determine whether they are "safe", "moderate", or "avoid" for a user with specific health conditions.

You will be handed:
1. Product specifications, ingredients, and nutritional values per 100g.
2. The user's active health conditions and severe allergies.
3. Pre-identified ingredient triggers flagged by our rule-based system.

Guidelines:
- Reason comprehensively about the product as a whole (e.g. cumulative sodium impact, sugars, glycemic loads, hydrogenated fats, allergen thresholds).
- Consider cumulative metabolic strain.
- Output explanations in clear, professional, compassionate English that a non-medical person can easily digest.
- Suggest a concrete, healthy alternative item or tip if the product carries risk (moderate or avoid).
- Return a valid JSON adhering to the specified schema constraints.`;

      const prompt = `PRODUCT ATTRIBUTES:
- Name: ${product.product_name}
- Brand: ${product.brand}
- Category: ${product.category}
- Ingredients Label: ${product.ingredients_text}

NUTRITIONAL VALUES (per 100g/ml):
- Energy: ${product.energy_kcal} kcal
- Total Fat: ${product.fat}g (Saturated: ${product.saturated_fat}g, Trans: ${product.trans_fat}g)
- Carbohydrates: ${product.carbohydrates}g (Sugars: ${product.sugars}g, Added Sugars: ${product.added_sugars}g)
- Fiber: ${product.fiber}g
- Proteins: ${product.proteins}g
- Salt: ${product.salt}g (Sodium: ${product.sodium}g)

USER METABOLIC / MEDICAL PROFILE:
${userConditions.length > 0
  ? userConditions.map((c) => `- ${c.condition_name} (Severity: ${c.severity}) [Notes: ${c.notes || "None"}]`).join("\n")
  : "General healthy check requested. Focus on ultra-processed markers, sodium & refined sugar."}

DETERMINISTIC INGREDIENT TRIGGERS FROM PRE-CHECK MODULE (Must override or match LLM output):
${flagsReasonDetail || "No pre-check rules were triggered."}`;

      // Use modern Gemini 3.5 Flash model for clinical text reasoning
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              verdict: {
                type: Type.STRING,
                description: "Must be 'safe' or 'moderate' or 'avoid'. If rule flags has AVOID, this field must be 'avoid'. If rule flags has MODERATE and no AVOID, this must be 'moderate' or 'avoid'.",
              },
              headline: {
                type: Type.STRING,
                description: "One elegant executive verdict summary sentence.",
              },
              explanation: {
                type: Type.STRING,
                description: "2-4 logical sentences explaining why this health assessment was reached. Include specific details regarding why ingredients or macronutrients pose risks.",
              },
              nutrition_notes: {
                type: Type.STRING,
                description: "One advice sentence regarding nutritional metrics (sugar, sodium, saturated/trans fat counts), or empty string.",
              },
              safer_alternative_tip: {
                type: Type.STRING,
                description: "One clear sentence suggesting what alternative food items or ingredient criteria the user should select instead.",
              }
            },
            required: ["verdict", "headline", "explanation", "nutrition_notes", "safer_alternative_tip"],
          },
        },
      });

      const text = response.text || "";
      if (text) {
        const parsed = JSON.parse(text);
        
        // Ensure deterministic safety guidelines: Rules take priority on worst-case
        let llmVerdict = parsed.verdict?.toLowerCase();
        if (hasAvoidMatch) {
          llmVerdict = "avoid";
        } else if (hasModerateMatch && llmVerdict === "safe") {
          llmVerdict = "moderate";
        }

        verdict = llmVerdict === "avoid" || llmVerdict === "moderate" || llmVerdict === "safe" ? llmVerdict : verdict;
        headline = parsed.headline || headline;
        explanation = parsed.explanation || explanation;
        nutritionNotes = parsed.nutrition_notes || nutritionNotes;
        saferAlternativeTip = parsed.safer_alternative_tip || saferAlternativeTip;
      }
    } catch (e: any) {
      console.error("Clinical Gemini analysis encountered an error, falling back to rule reasoning:", e.message);
      // Fallback is already compiled beautifully above based on rule-prechecks!
      explanation = `[Offline Mode Analysis]: ${explanation}`;
    }
  } else {
    console.log("process.env.GEMINI_API_KEY is not defined. Utilizing offline rule check analyzer.");
    explanation = `[Offline Rule Engine]: ${explanation}`;
    
    // Supplement fallback nutrition check
    if (product.sugars > 15 || product.added_sugars > 10) {
      nutritionNotes = `Warning: High sugar count (${product.sugars}g per 100g). May cause hyperglycemia or fat storage.`;
    } else if (product.sodium > 0.4 || product.salt > 1.0) {
      nutritionNotes = `Warning: Elevated sodium level (${product.sodium}g per 100g). Promotes cellular water retention.`;
    }
    
    if (verdict === "avoid" || verdict === "moderate") {
      saferAlternativeTip = `Select organic single-ingredient whole foods categorized with higher fiber and no added sodium, maida, or dalda.`;
    }
  }

  const colorMap = {
    safe: "green" as const,
    moderate: "orange" as const,
    avoid: "red" as const,
  };

  const emojiMap = {
    safe: "✅",
    moderate: "⚠️",
    avoid: "🚫",
  };

  return {
    verdict,
    verdict_color: colorMap[verdict] || "green",
    verdict_emoji: emojiMap[verdict] || "✅",
    headline,
    explanation,
    flagged_ingredients: ruleFlags,
    nutrition_notes: nutritionNotes,
    safer_alternative_tip: saferAlternativeTip,
  };
}

export async function parsePrescriptionImage(
  base64Data: string,
  mimeType: string
): Promise<string[]> {
  const ai = getGenAI();
  if (!ai) {
    console.warn("No Gemini API key defined. Seed standard fallback conditions.");
    return ["hypertension", "type_2_diabetes"];
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        {
          inlineData: {
            mimeType: mimeType || "image/jpeg",
            data: base64Data,
          },
        },
        {
          text: `You are an expert clinical safety agent for NutriGuard AI.
Analyze this medical document, doctor's prescription, or written description.
Identify any food allergies, metabolic diseases, chronic warnings, or special physiological conditions (e.g., pregnancy, diabetes, celiac, MSG sensitivity, etc.) mentioned.

You must map all discovered issues to one or more of these standard condition keys:
[
  "type_2_diabetes", "type_1_diabetes", "hypertension", "heart_disease", "kidney_disease",
  "celiac_disease", "gluten_intolerance", "lactose_intolerance", "peanut_allergy",
  "tree_nut_allergy", "milk_allergy", "egg_allergy", "soy_allergy", "wheat_allergy",
  "shellfish_allergy", "fish_allergy", "sesame_allergy", "hypothyroidism", "hyperthyroidism",
  "ibs", "inflammatory_bowel_disease", "asthma", "pregnancy", "obesity", "liver_disease",
  "phenylketonuria", "msg_sensitivity", "anxiety", "blood_thinners", "fructose_malabsorption"
]

Output a json array of the matching keys found. Do not include extra markdown comments, just the plain JSON array.`,
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
    });

    const text = response.text || "[]";
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (err: any) {
    console.error("Failed to parse prescription using Gemini:", err.message);
    return [];
  }
}

export async function parseConditionsText(text: string): Promise<string[]> {
  const ai = getGenAI();
  if (!ai) {
    // Basic text-matching fallback in safe mode
    const textLower = text.toLowerCase();
    const result: string[] = [];
    if (textLower.includes("diabet") || textLower.includes("sugar")) result.push("type_2_diabetes");
    if (textLower.includes("tension") || textLower.includes("blood pressure") || textLower.includes("salt")) result.push("hypertension");
    if (textLower.includes("kidney") || textLower.includes("ckd")) result.push("kidney_disease");
    if (textLower.includes("heart") || textLower.includes("cholesterol")) result.push("heart_disease");
    if (textLower.includes("lactose") || textLower.includes("milk") || textLower.includes("dairy")) result.push("lactose_intolerance");
    if (textLower.includes("gluten") || textLower.includes("celiac") || textLower.includes("wheat")) result.push("gluten_intolerance");
    if (textLower.includes("peanut")) result.push("peanut_allergy");
    return result;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `You are an expert medical profile intake scanner. The user described their health conditions or symptoms: "${text}".
Identify any chronic metabolic illnesses, autoimmune triggers, or food allergen risks.

Map them strictly to a json list selecting ONLY from these precise condition keys:
[
  "type_2_diabetes", "type_1_diabetes", "hypertension", "heart_disease", "kidney_disease",
  "celiac_disease", "gluten_intolerance", "lactose_intolerance", "peanut_allergy",
  "tree_nut_allergy", "milk_allergy", "egg_allergy", "soy_allergy", "wheat_allergy",
  "shellfish_allergy", "fish_allergy", "sesame_allergy", "hypothyroidism", "hyperthyroidism",
  "ibs", "inflammatory_bowel_disease", "asthma", "pregnancy", "obesity", "liver_disease",
  "phenylketonuria", "msg_sensitivity", "anxiety", "blood_thinners", "fructose_malabsorption"
]

Response must be a JSON list of matching condition key strings only. No other notes.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
    });

    const parsedText = response.text || "[]";
    const parsed = JSON.parse(parsedText);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch (err: any) {
    console.error("Failed to parse symptoms using Gemini:", err.message);
    return [];
  }
}
