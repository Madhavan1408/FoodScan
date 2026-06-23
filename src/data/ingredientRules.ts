import { RuleFlag, SeverityLevel } from "../types";

export const CONDITIONS_CATALOG: Record<string, string> = {
  type_2_diabetes: "Type 2 Diabetes",
  type_1_diabetes: "Type 1 Diabetes",
  hypertension: "Hypertension (High Blood Pressure)",
  heart_disease: "Heart Disease",
  kidney_disease: "Chronic Kidney Disease (CKD)",
  celiac_disease: "Celiac Disease",
  gluten_intolerance: "Gluten Intolerance",
  lactose_intolerance: "Lactose Intolerance",
  peanut_allergy: "Peanut Allergy",
  tree_nut_allergy: "Tree Nut Allergy",
  milk_allergy: "Milk Allergy",
  egg_allergy: "Egg Allergy",
  soy_allergy: "Soy Allergy",
  wheat_allergy: "Wheat Allergy",
  shellfish_allergy: "Shellfish Allergy",
  fish_allergy: "Fish Allergy",
  sesame_allergy: "Sesame Allergy",
  hypothyroidism: "Hypothyroidism",
  hyperthyroidism: "Hyperthyroidism",
  ibs: "Irritable Bowel Syndrome (IBS)",
  inflammatory_bowel_disease: "Inflammatory Bowel Disease (Crohn's/Colitis)",
  asthma: "Asthma",
  pregnancy: "Pregnancy",
  obesity: "Obesity / Weight Management",
  liver_disease: "Liver Disease",
  phenylketonuria: "Phenylketonuria (PKU)",
  msg_sensitivity: "MSG Sensitivity",
  anxiety: "Anxiety Disorder",
  blood_thinners: "Taking Blood Thinners (e.g., Warfarin)",
  fructose_malabsorption: "Fructose Malabsorption"
};

export interface RiskInfo {
  risk: "avoid" | "moderate" | "safe";
  reason: string;
}

export const INGREDIENT_RULES: Record<string, Record<string, RiskInfo>> = {
  // --- INDIAN SPECIFIC RULES ---
  maida: {
    type_2_diabetes: { risk: "avoid", reason: "Refined flour has a very high Glycemic Index (GI), causing sudden blood sugar spikes." },
    obesity: { risk: "avoid", reason: "Highly refined carb lacking fiber; digests too rapidly and promotes fat storage." },
    hypertension: { risk: "moderate", reason: "Diets heavy in refined grains are linked with metabolic syndrome and arterial pressure." }
  },
  "refined wheat flour": {
    type_2_diabetes: { risk: "avoid", reason: "Refined white flour with high GI, causing rapid glucose shocks." },
    obesity: { risk: "avoid", reason: "Stripped of fiber and nutrients, prompting quick appetite return and weight retention." },
    hypertension: { risk: "moderate", reason: "Contributes to high sodium water retention and glycemic load." }
  },
  vanaspati: {
    heart_disease: { risk: "avoid", reason: "Hydrogenated vegetable fat. Contains dangerous trans-fats that dramatically raise bad LDL cholesterol." },
    hypertension: { risk: "avoid", reason: "Trans-fats promote cellular and arterial lining inflammation, constricting blood flow." },
    type_2_diabetes: { risk: "avoid", reason: "Hydrogenated trans-fats deteriorate cell membrane permeability and insulin receptiveness." }
  },
  dalda: {
    heart_disease: { risk: "avoid", reason: "Hydrogenated vegetable fat loading trans-fats, increasing risk of coronary plaque." },
    hypertension: { risk: "avoid", reason: "Arterial inflammation agent from synthetic trans-fat saturation." },
    type_2_diabetes: { risk: "avoid", reason: "Highly inflammatory; worsens insulin sensitivity." }
  },
  "hydrogenated vegetable oil": {
    heart_disease: { risk: "avoid", reason: "Fully or partially hydrogenated fats raise blood cholesterol and plaque formation." },
    hypertension: { risk: "avoid", reason: "Damages industrial blood vessel flexibility through inflammation." },
    type_2_diabetes: { risk: "avoid", reason: "Impairs insulin processing at the muscular and liver level." }
  },
  "hydrogenated vegetable fat": {
    heart_disease: { risk: "avoid", reason: "Synthetic trans-fat booster causing clogging and arterial plaque." },
    hypertension: { risk: "avoid", reason: "Elevates vascular resistance." },
    type_2_diabetes: { risk: "avoid", reason: "Interferes with standard glucose and lipid absorption." }
  },
  "hydrogenated palm": {
    heart_disease: { risk: "avoid", reason: "Highly saturated and hydrogenated, double threat for arterial blocking." },
    hypertension: { risk: "avoid", reason: "Creates circulatory strain." },
    type_2_diabetes: { risk: "avoid", reason: "Amplifies diabetic pancreas stress." }
  },
  "palm oil": {
    heart_disease: { risk: "moderate", reason: "Contains high amounts of palmitic acid (saturated fat); consume selectively." },
    obesity: { risk: "moderate", reason: "Highly dense fats that increase immediate lipid blood counts." }
  },
  "refined palm oil": {
    heart_disease: { risk: "moderate", reason: "Thermally refined palm fat; high in saturated fatty content." },
    obesity: { risk: "moderate", reason: "Abundant empty lipid calories." }
  },

  // --- STANDARD INGREDIENT RULES ---
  maltodextrin: {
    type_2_diabetes: {
      risk: "avoid",
      reason: " glycemic index rating of ~137. Spikes blood glucose even faster than white table sugar."
    },
    type_1_diabetes: {
      risk: "avoid",
      reason: "Extremely volatile glycemic impact. Impairs precise carbohydrate and insulin calculations."
    }
  },
  sucrose: {
    type_2_diabetes: { risk: "moderate", reason: "Double sugar. Increases blood glucose; require strict monitoring of net grams." },
    type_1_diabetes: { risk: "moderate", reason: "Raises sugar index rapidly; necessitates immediate active insulin matching." },
    dental_issues: { risk: "moderate", reason: "Feeds cariogenic mouth bacteria, stimulating dental decay." }
  },
  sugar: {
    type_2_diabetes: { risk: "avoid", reason: "Simple carbohydrate directly linked with persistent insulin spikes and pancreatic exhaustion." },
    type_1_diabetes: { risk: "avoid", reason: "Direct blood sugar boost. Poses immediate risk of severe hyperglycemia." },
    obesity: { risk: "avoid", reason: "Provides direct empty calories that are stored as visceral and subcutaneous fat." },
    dental_issues: { risk: "avoid", reason: "Provides an acidic substrate for oral bacteria, dissolving dental enamel." }
  },
  "added sugar": {
    type_2_diabetes: { risk: "avoid", reason: "Unnecessary refined sugar payload triggering glucose levels." },
    type_1_diabetes: { risk: "avoid", reason: "Causes metabolic stress requiring fast and direct correction doses." },
    obesity: { risk: "avoid", reason: "Excess dietary sugar translates directly into adipose adipose tissues." }
  },
  "high fructose corn syrup": {
    type_2_diabetes: { risk: "avoid", reason: "Fructose payload shifts straight to the liver, exacerbating non-alcoholic fatty liver and insulin resistance." },
    obesity: { risk: "avoid", reason: "Interferes with leptin (satiety hormone) signals, causing overeating and fast liver lipogenesis." }
  },
  "sodium chloride": {
    hypertension: { risk: "moderate", reason: "Sodium draws water into your arterial bloodstream, increasing internal flow pressure." },
    kidney_disease: { risk: "moderate", reason: "Declining glomerular filtration struggles to balance sodium, causing cellular fluid buildup." },
    heart_disease: { risk: "moderate", reason: "Fluid retention expands total blood volume, overworking heart muscles." }
  },
  salt: {
    hypertension: { risk: "avoid", reason: "High sodium concentration severely raises blood pressure, hardening arteries over time." },
    kidney_disease: { risk: "avoid", reason: "Inability to release sodium causes severe water retention and high blood pressure." },
    heart_disease: { risk: "avoid", reason: "Increases workload on weak ventricles, directly worsening congestive heart failure." }
  },
  "potassium chloride": {
    kidney_disease: { risk: "avoid", reason: "Compromised kidneys fail to filter excess potassium, raising risk of lethal hyperkalemia (heart arrhythmia)." },
    hypertension: { risk: "safe", reason: "Potassium counterbalances sodium, helping relax vascular walls and lower BP." }
  },
  "arachis oil": {
    peanut_allergy: { risk: "avoid", reason: "Arachis is the botanical name for peanut. Highly allergenic protein residues may persist." }
  },
  "groundnut oil": {
    peanut_allergy: { risk: "avoid", reason: "Groundnut IS peanut. Exposes sensitive users to systemic anaphylaxis." }
  },
  peanut: {
    peanut_allergy: { risk: "avoid", reason: "Direct critical allergen. Risk of severe immunological shock/anaphylaxis." }
  },
  peanuts: {
    peanut_allergy: { risk: "avoid", reason: "Direct critical allergen. Risk of severe immunological shock/anaphylaxis." }
  },
  gluten: {
    celiac_disease: { risk: "avoid", reason: "Triggers autoimmune attack, destroying intestinal villi and blocking all nutrient absorption." },
    gluten_intolerance: { risk: "avoid", reason: "Causes severe digestive pain, gas, fatigue, and headaches." }
  },
  wheat: {
    celiac_disease: { risk: "avoid", reason: "Wheat inherently contains gluten proteins; highly damaging to celiac patients." },
    wheat_allergy: { risk: "avoid", reason: "Direct allergen triggering IgE immune reactions." }
  },
  lactose: {
    lactose_intolerance: { risk: "avoid", reason: "Lack of lactase enzyme prevents digestion, causing water recall, severe cramps, and diarrhea." }
  },
  milk: {
    lactose_intolerance: { risk: "moderate", reason: "Contains lactose. Subjective tolerance scales with the weight ingested." },
    milk_allergy: { risk: "avoid", reason: "Direct dairy allergen (casein/whey); can provoke extreme allergic reactions." }
  },
  "milk solids": {
    lactose_intolerance: { risk: "moderate", reason: "Concentrated milk components carrying high lactose." },
    milk_allergy: { risk: "avoid", reason: "Contains immunogenic milk proteins." }
  },
  whey: {
    milk_allergy: { risk: "avoid", reason: "Whey is a major immunogenic dairy protein fraction." },
    lactose_intolerance: { risk: "moderate", reason: "Whey powders contain varying levels of active residual lactose." }
  },
  casein: {
    milk_allergy: { risk: "avoid", reason: "Major milk curd protein; extremely allergenic for diagnosed users." }
  },
  "monosodium glutamate": {
    hypertension: { risk: "moderate", reason: "Contains free sodium; contributes silently to total daily intake." },
    msg_sensitivity: { risk: "avoid", reason: "May trigger neurological/physical flushing, sweating, and headaches." }
  },
  msg: {
    hypertension: { risk: "moderate", reason: "Source of chemical sodium." },
    msg_sensitivity: { risk: "avoid", reason: "May trigger the standard MSG hypersensitivity symptoms." }
  },
  "sodium benzoate": {
    asthma: { risk: "moderate", reason: "Common preservative that can provoke severe bronchial constriction in sensitive asthmatics." },
    hyperactivity: { risk: "moderate", reason: "Chemical preservative linked to increased children attention deficit episodes." }
  },
  aspartame: {
    phenylketonuria: { risk: "avoid", reason: "Contains phenylalanine, which PKU patients cannot metabolize, leading to brain toxic buildup." },
    type_2_diabetes: { risk: "safe", reason: "Zero-glycemic chemical sweetener; does not affect active insulin levels." }
  },
  saccharin: {
    type_2_diabetes: { risk: "safe", reason: "Artificial zero-calorie sugar alternative; zero glycemic load." }
  },
  stevia: {
    type_2_diabetes: { risk: "safe", reason: "Plant-extracted zero-glycemic sweetener; safe for blood glucose profiles." }
  },
  "trans fat": {
    heart_disease: { risk: "avoid", reason: "Raises lethal LDL (bad) and decreases protective HDL (good) cholesterol levels." },
    hypertension: { risk: "avoid", reason: "Promotes arterial hardening and inflammatory circulatory resistance." },
    type_2_diabetes: { risk: "avoid", reason: "Directly degrades insulin cell receptor sensitivity." }
  },
  "partially hydrogenated": {
    heart_disease: { risk: "avoid", reason: "Industrial trans-fat carrier linked directly with coronary blockages." },
    hypertension: { risk: "avoid", reason: "Causes vascular stiffness and endothelial cell stress." }
  },
  soy: {
    soy_allergy: { risk: "avoid", reason: "Direct allergen source (glycinin/conglycinin proteins)." },
    hypothyroidism: { risk: "moderate", reason: "Goitrogenic compounds can hinder thyroid hormone production or absorption." }
  },
  "soy protein": {
    soy_allergy: { risk: "avoid", reason: "Concentrated soy allergen." }
  },
  "soy protein isolate": {
    soy_allergy: { risk: "avoid", reason: "Refined soy proteins; dangerous for IgE allergic profiles." }
  },
  "iodized salt": {
    hyperthyroidism: { risk: "moderate", reason: "Excess inorganic iodine can overstimulate a hyperactive thyroid gland." }
  },
  caffeine: {
    hypertension: { risk: "moderate", reason: "Vaso-restrictive properties trigger temporary blood pressure spikes." },
    anxiety: { risk: "moderate", reason: "Stimulates nervous system adrenaline, worsening panic, jitters, and pulse." },
    pregnancy: { risk: "moderate", reason: "Crosses placenta; high levels correlate with reduced fetal development and birth weight." }
  },
  alcohol: {
    type_2_diabetes: { risk: "moderate", reason: "Blocks liver glucose production. High risk of delayed dangerous hypoglycemia." },
    liver_disease: { risk: "avoid", reason: "Direct hepatotoxin that accelerates scarring and inflammation of compromised liver cells." },
    pregnancy: { risk: "avoid", reason: "Teratogenous compound; strictly unsafe, causes Fetal Alcohol Spectrum Disorders." }
  },
  shellfish: {
    shellfish_allergy: { risk: "avoid", reason: "Direct powerful allergen. High rate of permanent severe anaphylaxis." }
  },
  fish: {
    fish_allergy: { risk: "avoid", reason: "Direct fish allergen (parvalbumins)." }
  },
  "tree nuts": {
    tree_nut_allergy: { risk: "avoid", reason: "Direct standard allergen. High risk of severe respiratory distress." }
  },
  almond: {
    tree_nut_allergy: { risk: "avoid", reason: "Tree nut allergen tree." }
  },
  almonds: {
    tree_nut_allergy: { risk: "avoid", reason: "Tree nut allergen tree." }
  },
  cashew: {
    tree_nut_allergy: { risk: "avoid", reason: "Highly allergenic tree nut." }
  },
  walnut: {
    tree_nut_allergy: { risk: "avoid", reason: "Highly allergenic tree nut." }
  },
  egg: {
    egg_allergy: { risk: "avoid", reason: "Direct egg protein allergen (ovalbumin)." }
  },
  sesame: {
    sesame_allergy: { risk: "avoid", reason: "Direct sesame seed allergen." }
  },
  sulfite: {
    asthma: { risk: "moderate", reason: "Released sulfur dioxide gas acts as a direct asthma airway trigger." }
  },
  carrageenan: {
    ibs: { risk: "moderate", reason: "Marine seaweed extract; linked with digestive mucus irritation and flatulence." },
    inflammatory_bowel_disease: { risk: "moderate", reason: "May trigger immune responses eroding protective bowel linings." }
  },
  fructose: {
    fructose_malabsorption: { risk: "avoid", reason: "Inability to absorb fructose causes it to ferment in colon, provoking pain, gas and diarrhea." },
    type_2_diabetes: { risk: "moderate", reason: "Pure fructose burdens liver directly, promoting hepatic insulin resistance." }
  },
  sorbitol: {
    ibs: { risk: "moderate", reason: "Slowly-absorbed sugar alcohol; draws water into gut causing severe bloating/laxative effect." }
  },
  "phosphoric acid": {
    kidney_disease: { risk: "moderate", reason: "Phosphate clearance declines in kidney disease, provoking calcium loss from bones." }
  },
  calcium: {
    kidney_disease: { risk: "moderate", reason: "High supplementation and dietary calcium carries risk of arterial calcification in stage 3+ CKD." }
  },
  "vitamin k": {
    blood_thinners: { risk: "moderate", reason: "Vitamin K directly triggers blood clot synthesis, directly neutralizing warfarin." }
  }
};

export function runRuleCheck(
  ingredientsList: string[],
  userConditions: { condition_key: string; condition_name: string; severity: SeverityLevel }[]
): RuleFlag[] {
  const flags: RuleFlag[] = [];
  const seen = new Set<string>();

  for (const ing of ingredientsList) {
    const ingLower = ing.toLowerCase().trim();
    if (!ingLower) continue;

    for (const ruleKeyword of Object.keys(INGREDIENT_RULES)) {
      if (ingLower.includes(ruleKeyword)) {
        const associatedConditions = INGREDIENT_RULES[ruleKeyword];
        
        for (const userCond of userConditions) {
          const condKey = userCond.condition_key;
          if (associatedConditions[condKey]) {
            const riskInfo = associatedConditions[condKey];
            const duplicateKey = `${ingLower}::${condKey}`;
            
            if (!seen.has(duplicateKey)) {
              seen.add(duplicateKey);
              flags.push({
                ingredient: ingLower,
                condition: condKey,
                risk: riskInfo.risk,
                reason: riskInfo.reason
              });
            }
          }
        }
      }
    }
  }

  // Sort flags so "avoid" comes first, then "moderate"
  return flags.sort((a, b) => {
    const aVal = a.risk === "avoid" ? 0 : a.risk === "moderate" ? 1 : 2;
    const bVal = b.risk === "avoid" ? 0 : b.risk === "moderate" ? 1 : 2;
    return aVal - bVal;
  });
}
