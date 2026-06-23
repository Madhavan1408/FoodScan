export interface TranslationSet {
  appName: string;
  appSubtitle: string;
  auditingIn: string;
  switchUser: string;
  tabDashboard: string;
  tabScanSearch: string;
  tabMyProfile: string;
  tabHistoryLog: string;
  
  // Onboarding
  onboardWelcome: string;
  onboardSubtitle: string;
  enterUsername: string;
  onboardStart: string;
  onboardVoiceHelp: string;
  onboardVoiceMute: string;
  onboardVoiceSpeak: string;
  onboardAILoadingText: string;
  choosePresetHeader: string;
  
  // Dashboard
  welcomeBack: string;
  clinicalDashboard: string;
  dashboardIntro: string;
  statsSummary: string;
  streak: string;
  scans: string;
  triggers: string;
  warningsRisks: string;
  noActiveConditions: string;
  profileSetupNotice: string;
  viewDetails: string;
  activeProfileTitle: string;
  
  // Scan & Search
  instantSearchTitle: string;
  searchDesc: string;
  searchPlaceholder: string;
  searchBtn: string;
  cameraScanBtn: string;
  voiceSearchBtn: string;
  matchingResults: string;
  noMatchingProducts: string;
  seededCatalogTitle: string;
  seededCatalogDesc: string;
  dragDropDesc: string;
  closeViewfinder: string;
  liveViewfinderActive: string;
  centerQrCode: string;
  
  // Product Details
  productDetailsTitle: string;
  ingredientsLabel: string;
  nutritionFactsLabel: string;
  clinicalSafetyAuditLabel: string;
  energyLabel: string;
  fatLabel: string;
  satFatLabel: string;
  transFatLabel: string;
  carbsLabel: string;
  sugarsLabel: string;
  addedSugarsLabel: string;
  fiberLabel: string;
  proteinLabel: string;
  saltLabel: string;
  sodiumLabel: string;
  vegetarianLabel: string;
  veganLabel: string;
  nonVegetarianLabel: string;
  brandLabel: string;
  categoryLabel: string;
  barcodeLabel: string;
  manufacturerLabel: string;
  countryLabel: string;
  
  // Safety Verdicts
  safeVerdict: string;
  moderateVerdict: string;
  avoidVerdict: string;
  safeSentence: string;
  moderateSentence: string;
  avoidSentence: string;
  
  // Keys / Table Headers
  verdictLabel: string;
  rulesExplanationLabel: string;
  flaggedIngredientsLabel: string;
  nutritionActionNotesLabel: string;
  saferAlternativeLabel: string;
  medicalConditionsHeadline: string;
  
  // Profile Tab
  profileFormTitle: string;
  profileFormDesc: string;
  addConditionBtn: string;
  conditionSelectPlaceholder: string;
  severityLabel: string;
  mildSeverity: string;
  moderateSeverity: string;
  severeSeverity: string;
  notesPlaceholder: string;
  saveProfileBtn: string;
  
  // History Tab
  historyLogsTitle: string;
  historyLogsDesc: string;
  clearHistoryBtn: string;
  noHistoryText: string;
  scannedOn: string;
  
  // Shared / Alerts
  loadingText: string;
  noRefinementNote: string;
}

export const TRANSLATIONS: Record<string, TranslationSet> = {
  "en-IN": {
    appName: "NutriGuard Clinical",
    appSubtitle: "AI-Free Indian Food Safety Scanning Engine",
    auditingIn: "Auditing In:",
    switchUser: "Switch User",
    tabDashboard: "Clinical Dashboard",
    tabScanSearch: "Scan & Search",
    tabMyProfile: "Medical Profile",
    tabHistoryLog: "Audit History",
    
    onboardWelcome: "Clinical Onboarding Profile",
    onboardSubtitle: "State your medical parameters & allergen profiles to construct deterministic safety filters",
    enterUsername: "Enter your full name or clinical ID:",
    onboardStart: "PROCEED TO CLINICAL CONSOLE",
    onboardVoiceHelp: "Or, hold microphone below and state your medical history (e.g. \"I have Type 2 Diabetes and peanut allergy\").",
    onboardVoiceMute: "WebRTC audio is currently muted or blocked in this browser. Please type parameters manually.",
    onboardVoiceSpeak: "Clinical Voice Transcription Active...",
    onboardAILoadingText: "Extracting clinical criteria...",
    choosePresetHeader: "Or rapidly load a demo healthy user profile:",
    
    welcomeBack: "Welcome Back",
    clinicalDashboard: "Medical Advisory Console",
    dashboardIntro: "Deterministic medical evaluation of Indian processed foods based on personal clinical indicators.",
    statsSummary: "Weekly Health Scan Summary",
    streak: "Scan Streak",
    scans: "Total Audits",
    triggers: "Avoid Warnings",
    warningsRisks: "Active Metabolic Advisory Filters",
    noActiveConditions: "No metabolic warning rules or active health restrictions declared.",
    profileSetupNotice: "Update your Medical Profile to instantly activate safety scanning alerts.",
    viewDetails: "Inspect Details",
    activeProfileTitle: "Active Metabolic Profiling Matrix",
    
    instantSearchTitle: "Instant Search & Scanning Engine",
    searchDesc: "Scan via live video frame, type barcode/names, or click demo products to simulate instant Google Lens search.",
    searchPlaceholder: "Type product name (e.g. Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "SEARCH",
    cameraScanBtn: "Live Video Barcode Scanner",
    voiceSearchBtn: "Voice Search Command",
    matchingResults: "Matching Product Index",
    noMatchingProducts: "No matching packaged food items found. Please search again.",
    seededCatalogTitle: "Standard Indian Processed Catalog Grid",
    seededCatalogDesc: "Click any item to simulated scan & instant audit:",
    dragDropDesc: "Drag & drop food packaging barcode image here to simulate scanning",
    closeViewfinder: "CLOSE CAMERA VIEWFINDER",
    liveViewfinderActive: "LIVE CAM SCANNER ACTIVE (REAL-TIME ANALYSIS)",
    centerQrCode: "Center the instant food barcode or QR code inside the viewfinder frame.",
    
    productDetailsTitle: "Packaged Food Inspected Parameters",
    ingredientsLabel: "Ingredients Declared list",
    nutritionFactsLabel: "Clinical Nutrition Profile (per 100g)",
    clinicalSafetyAuditLabel: "Deterministic Health Safety Audit",
    energyLabel: "Energy",
    fatLabel: "Total Fatty Acids",
    satFatLabel: "Saturated Fats",
    transFatLabel: "Trans Fats",
    carbsLabel: "Total Carbohydrates",
    sugarsLabel: "Total Sugars",
    addedSugarsLabel: "Added Sucrose",
    fiberLabel: "Dietary Fiber",
    proteinLabel: "Total Proteins",
    saltLabel: "Salt Equivalent",
    sodiumLabel: "Inorganic Sodium",
    vegetarianLabel: "Vegetarian",
    veganLabel: "Vegan",
    nonVegetarianLabel: "Non-Vegetarian",
    brandLabel: "Brand",
    categoryLabel: "Category",
    barcodeLabel: "UPC / Barcode",
    manufacturerLabel: "Clinical Manufacturer",
    countryLabel: "Country of Origin",
    
    safeVerdict: "SAFE TO CONSUME",
    moderateVerdict: "CONSUME IN MODERATION",
    avoidVerdict: "STRICT WARNING: AVOID",
    safeSentence: "Product appears safe for your medical profile.",
    moderateSentence: "Consume in moderation according to metabolic limits.",
    avoidSentence: "Refrain from consuming this product due to high-risk ingredient triggers.",
    
    verdictLabel: "Safety Verdict:",
    rulesExplanationLabel: "Medical Rules Warning & Explanation:",
    flaggedIngredientsLabel: "Flagged Trigger Ingredients:",
    nutritionActionNotesLabel: "Nutritional Advisory Notes:",
    saferAlternativeLabel: "Safer Culinary Alternative / Tip:",
    medicalConditionsHeadline: "Triggered Medical Conditions Checked:",
    
    profileFormTitle: "Active Metabolic Profiling Matrix",
    profileFormDesc: "Register medical conditions, allergies, and severity profiles to construct deterministic warning limits.",
    addConditionBtn: "ADD HEALTH CONDITION TO PROFILE",
    conditionSelectPlaceholder: "Select Clinical Parameter...",
    severityLabel: "Severity Level",
    mildSeverity: "Mild/Pre-conditions",
    moderateSeverity: "Moderate Management",
    severeSeverity: "Severe / Acute Care",
    notesPlaceholder: "Personal nutrition details or clinical notes...",
    saveProfileBtn: "SAVE & SYNCHRONIZE METABOLIC profile",
    
    historyLogsTitle: "Localized Clinical Audit Logs",
    historyLogsDesc: "Review chronological history log of scanned packaged food items & metabolic results.",
    clearHistoryBtn: "PURGE ALL LOGS",
    noHistoryText: "No previous clinical audits saved in active storage.",
    scannedOn: "Audited On:",
    
    loadingText: "Processing parameters...",
    noRefinementNote: "This search utilizes absolute local database criteria. No AI refinement, providing 100% stable results."
  },
  "hi-IN": {
    appName: "यूट्रीगार्ड क्लिनिकल",
    appSubtitle: "एआई-मुक्त भारतीय खाद्य सुरक्षा स्कैनिंग सेवा",
    auditingIn: "समीक्षा भाषा:",
    switchUser: "उपयोगकर्ता बदलें",
    tabDashboard: "क्लिनिकल डैशबोर्ड",
    tabScanSearch: "स्कैन और खोज",
    tabMyProfile: "चिकित्सा प्रोफ़ाइल",
    tabHistoryLog: "ऑडिट इतिहास",
    
    onboardWelcome: "क्लिनिकल ऑनबोर्डिंग प्रोफ़ाइल",
    onboardSubtitle: "सुरक्षा फिल्टर बनाने के लिए अपनी चिकित्सा स्थिति और एलर्जी प्रोफ़ाइल दर्ज करें",
    enterUsername: "अपना पूरा नाम या क्लिनिकल आईडी डालें:",
    onboardStart: "क्लिनिकल कंसोल पर जाएं",
    onboardVoiceHelp: "या, माइक्रोफ़ोन दबाकर अपनी चिकित्सा स्थिति बताएं (जैसे \"मुझे टाइप 2 मधुमेह है\")।",
    onboardVoiceMute: "इस ब्राउज़र में ऑडियो रिकॉर्डिंग उपलब्ध नहीं है। कृपया मैन्युअल रूप से लिखें।",
    onboardVoiceSpeak: "क्लिनिकल आवाज ट्रांसक्रिप्शन सक्रिय है...",
    onboardAILoadingText: "लक्षणों का मिलान किया जा रहा है...",
    choosePresetHeader: "या इनमें से किसी एक डेमो प्रोफ़ाइल को तुरंत लोड करें:",
    
    welcomeBack: "आपका स्वागत है",
    clinicalDashboard: "चिकित्सा सलाहकार कंसोल",
    dashboardIntro: "व्यक्तिगत नैदानिक संकेतों के आधार पर भारतीय प्रसंस्कृत खाद्य पदार्थों का सटीक मूल्यांकन।",
    statsSummary: "साप्ताहिक स्वास्थ्य स्कैन सारांश",
    streak: "स्कैन का सिलसिला",
    scans: "कुल ऑडिट",
    triggers: "चेतावनी अलर्ट",
    warningsRisks: "सक्रिय चयापचय चेतावनी फिल्टर",
    noActiveConditions: "कोई चयापचय चेतावनी नियम या सक्रिय स्वास्थ्य प्रतिबंध घोषित नहीं हैं।",
    profileSetupNotice: "सुरक्षा स्कैनिंग अलर्ट सक्रिय करने के लिए अपनी चिकित्सा प्रोफ़ाइल अपडेट करें।",
    viewDetails: "विवरण जांचें",
    activeProfileTitle: "सक्रिय चयापचय मानकीकरण मैट्रिक्स",
    
    instantSearchTitle: "तत्काल खोज और स्कैनिंग इंजन",
    searchDesc: "लाइव वीडियो कैमरा स्कैन करें, बारकोड या नाम टाइप करें, या तत्काल गूगल जैसी खोज का अनुभव प्राप्त करें।",
    searchPlaceholder: "उत्पाद का नाम दर्ज करें (जैसे Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "खोजें",
    cameraScanBtn: "लाइव बारकोड कैमरा स्कैनर",
    voiceSearchBtn: "वॉयस सर्च कमांड",
    matchingResults: "संबद्ध उत्पाद सूची",
    noMatchingProducts: "कोई मिलान करने वाला डिब्बाबंद खाद्य पदार्थ नहीं मिला। कृपया फिर से खोजें।",
    seededCatalogTitle: "मानक भारतीय खाद्य सूची",
    seededCatalogDesc: "किसी भी आइटम पर क्लिक करके तत्काल स्कैनिंग का अनुकरण करें:",
    dragDropDesc: "बारकोड छवि को यहां खींचें और छोड़ें",
    closeViewfinder: "कैमरा बंद करें",
    liveViewfinderActive: "लाइव कैमरा स्कैनर सक्रिय है",
    centerQrCode: "पीली फ्रेम के भीतर उत्पाद के बारकोड या क्यूआर कोड को केंद्रित करें।",
    
    productDetailsTitle: "निरीक्षण किए गए खाद्य विवरण",
    ingredientsLabel: "घोषित सामग्री सूची",
    nutritionFactsLabel: "क्लिनिकल पोषण प्रोफ़ाइल (प्रति 100 ग्राम)",
    clinicalSafetyAuditLabel: "क्लिनिकल सुरक्षा और स्वास्थ्य ऑडिट",
    energyLabel: "ऊर्जा",
    fatLabel: "कुल वसा",
    satFatLabel: "संतृप्त वसा",
    transFatLabel: "ट्रांस वसा",
    carbsLabel: "कुल कार्बोहाइड्रेट",
    sugarsLabel: "कुल शर्करा",
    addedSugarsLabel: "अतिरिक्त चीनी",
    fiberLabel: "आहारीय रेशा (फ़ाइबर)",
    proteinLabel: "कुल प्रोटीन",
    saltLabel: "नमक",
    sodiumLabel: "सोडियम",
    vegetarianLabel: "शाकाहारी",
    veganLabel: "वेगन",
    nonVegetarianLabel: "गैर-शाकाहारी",
    brandLabel: "ब्रांड",
    categoryLabel: "श्रेणी",
    barcodeLabel: "बारकोड नंबर",
    manufacturerLabel: "निर्माता कंपनी",
    countryLabel: "उत्पत्ति का देश",
    
    safeVerdict: "सेवन के लिए पूर्ण सुरक्षित",
    moderateVerdict: "सीमित मात्रा में खाएं",
    avoidVerdict: "सख्त चेतावनी: परहेज करें",
    safeSentence: "उत्पाद आपकी चिकित्सा प्रोफ़ाइल के अनुसार सुरक्षित प्रतीत होता है।",
    moderateSentence: "चयापचय सीमाओं के अनुसार सीमित मात्रा में ही सेवन करें।",
    avoidSentence: "उच्च जोखिम वाले तत्वों के कारण इस उत्पाद का सेवन करने से बचें।",
    
    verdictLabel: "सुरक्षा परिणाम:",
    rulesExplanationLabel: "चिकित्सा नियम चेतावनी और स्पष्टीकरण:",
    flaggedIngredientsLabel: "चिह्नित हानिकारक सामग्रियां:",
    nutritionActionNotesLabel: "पोषण संबंधी सलाह:",
    saferAlternativeLabel: "सुरक्षित स्वास्थ्यवर्धक विकल्प:",
    medicalConditionsHeadline: "जांची गई चयापचय स्थितियां:",
    
    profileFormTitle: "सक्रिय चयापचय प्रोफाइलिंग",
    profileFormDesc: "सटीक चेतावनी सीमाएं बनाने के लिए स्वास्थ्य समस्याओं, एलर्जी और उनकी गंभीरता को जोड़ें।",
    addConditionBtn: "प्रोफ़ाइल में स्वास्थ्य स्थिति जोड़ें",
    conditionSelectPlaceholder: "बीमारी/स्थिति चुनें...",
    severityLabel: "तीव्रता स्तर",
    mildSeverity: "हल्की / शुरुआती स्थिति",
    moderateSeverity: "मध्यम प्रबंधन",
    severeSeverity: "गंभीर / गंभीर देखभाल",
    notesPlaceholder: "व्यक्तिगत पोषण संबंधी विवरण या नैदानिक टिप्पणियां...",
    saveProfileBtn: "प्रोफ़ाइल सहेजें और सिंक करें",
    
    historyLogsTitle: "स्थानीय क्लिनिकल ऑडिट लॉग",
    historyLogsDesc: "स्कैन किए गए खाद्य पदार्थों और उनके स्वास्थ्य परिणामों का इतिहास देखें।",
    clearHistoryBtn: "सभी लॉग हटाएं",
    noHistoryText: "अभी तक कोई ऑड‌िट लॉग सहेजा नहीं गया है।",
    scannedOn: "ऑडिट की तारीख:",
    
    loadingText: "प्रोसेस किया जा रहा है...",
    noRefinementNote: "यह खोज स्थानीय डेटाबेस पर आधारित है। कोई एआई हेरफेर नहीं, जिससे परिणाम 100% विश्वसनीय हैं।"
  },
  "ta-IN": {
    appName: "NutriGuard கிளினிக்கல்",
    appSubtitle: "AI-இல்லாத இந்திய உணவுப் பாதுகாப்பு ஸ்கேனிங் சேவை",
    auditingIn: "ஆய்வு மொழி:",
    switchUser: "பயனரை மாற்று",
    tabDashboard: "கிளினிக்கல் டாஷ்போர்டு",
    tabScanSearch: "ஸ்கேன் & தேடல்",
    tabMyProfile: "மருத்துவ சுயவிவரம்",
    tabHistoryLog: "ஆய்வு வரலாறு",
    
    onboardWelcome: "கிளினிக்கல் சுயவிவர உருவாக்கம்",
    onboardSubtitle: "பாதுகாப்பு வடிகட்டிகளை உருவாக்க உங்கள் மருத்துவ நிலைகள் மற்றும் ஒவ்வாமைகளை உள்ளிடவும்",
    enterUsername: "உங்கள் முழு பெயர் அல்லது மருத்துவ ஐடியை உள்ளிடவும்:",
    onboardStart: "கிளினிக்கல் கன்சோலுக்குச் செல்லவும்",
    onboardVoiceHelp: "அல்லது, மைக்ரோஃபோனை அழுத்தி உங்கள் மருத்துவ வரலாற்றைக் கூறவும் (எ.கா: \"எனக்கு நீரிழிவு நோய் உள்ளது\").",
    onboardVoiceMute: "இந்த உலாவியில் ஆடியோ பதிவு முடக்கப்பட்டுள்ளது. கைமுறையாக தட்டச்சு செய்யவும்.",
    onboardVoiceSpeak: "குரல் பதிவு செயலில் உள்ளது...",
    onboardAILoadingText: "ஒவ்வாமை விவரங்கள் சரிபார்க்கப்படுகின்றன...",
    choosePresetHeader: "அல்லது இந்த டெமோ சுயவிவரங்களில் ஒன்றை உடனடியாக ஏற்றவும்:",
    
    welcomeBack: "நல்வரவு",
    clinicalDashboard: "மருத்துவ ஆலோசனை கன்சோல்",
    dashboardIntro: "தனிப்பட்ட மருத்துவ நிலைகளின் அடிப்படையில் இந்திய பதப்படுத்தப்பட்ட உணவுகளின் துல்லியமான மதிப்பீடு.",
    statsSummary: "வாராந்திர சுகாதார ஸ்கேன் சுருக்கம்",
    streak: "ஸ்கேன் தொடர்ச்சி",
    scans: "மொத்த ஆய்வுகள்",
    triggers: "எச்சரிக்கை அலர்ட்டுகள்",
    warningsRisks: "செயலில் உள்ள உடலியல் எச்சரிக்கை வடிகட்டிகள்",
    noActiveConditions: "உடலியல் எச்சரிக்கை விதிகள் அல்லது செயலில் உள்ள சுகாதார கட்டுப்பாடுகள் எதுவும் அறிவிக்கப்படவில்லை.",
    profileSetupNotice: "பாதுகாப்பு ஸ்கேனிங் அலர்ட்டுகளைச் செயல்படுத்த உங்கள் சுயவிவரத்தைப் புதுப்பிக்கவும்.",
    viewDetails: "விவரங்களைப் பார்க்க",
    activeProfileTitle: "செயலில் உள்ள மருத்துவ சரிபார்ப்பு மேட்ரிக்ஸ்",
    
    instantSearchTitle: "உடனடி தேடல் மற்றும் ஸ்கேனிங் இயந்திரம்",
    searchDesc: "கேமரா மூலம் ஸ்கேன் செய்யவும், பார் கோடு அல்லது பெயரை உள்ளிடவும், அல்லது கூகுள் தேடல் போன்ற அதிவேக அனுபவத்தைப் பெறவும்.",
    searchPlaceholder: "உணவுப் பொருளின் பெயரை உள்ளிடவும் (எ.கா: Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "தேடுக",
    cameraScanBtn: "நேரடி பார்கோடு கேமரா ஸ்கேனர்",
    voiceSearchBtn: "குரல் தேடல் கட்டளை",
    matchingResults: "பொருந்தும் உணவுப் பொருட்கள்",
    noMatchingProducts: "பொருந்தும் உணவுப் பொருட்கள் எதுவும் கிடைக்கவில்லை. மீண்டும் தேடவும்.",
    seededCatalogTitle: "நிலையான இந்திய உணவுப் பட்டியல்",
    seededCatalogDesc: "உடனடி ஸ்கேனிங்கைச் செய்ய எதையும் கிளிக் செய்யவும்:",
    dragDropDesc: "பார் கோடு படத்தை இங்கே இழுத்து விடவும்",
    closeViewfinder: "கேமராவை மூடு",
    liveViewfinderActive: "நேரடி கேமரா ஸ்கேனர் செயலில் உள்ளது",
    centerQrCode: "பார்கோடு அல்லது கியூஆர் குறியீட்டை மஞ்சள் சட்டத்தின் நடுவில் வைக்கவும்.",
    
    productDetailsTitle: "பரிசோதிக்கப்பட்ட உணவு விவரங்கள்",
    ingredientsLabel: "அறிவிக்கப்பட்ட பொருட்கள் பட்டியல்",
    nutritionFactsLabel: "கிளினிக்கல்栄養 விவரங்கள் (100 கிராமுக்கு)",
    clinicalSafetyAuditLabel: "பாதுகாப்பு மற்றும் சுகாதார ஆய்வு",
    energyLabel: "சக்தி (Energy)",
    fatLabel: "மொத்த கொழுப்பு",
    satFatLabel: "நிறைவுற்ற கொழுப்பு",
    transFatLabel: "டிரான்ஸ் கொழுப்பு",
    carbsLabel: "மொத்த கார்போஹைட்ரேட்",
    sugarsLabel: "மொத்த சர்க்கரை",
    addedSugarsLabel: "கூடுதல் சர்க்கரை",
    fiberLabel: "நார்ச்சத்து",
    proteinLabel: "மொத்த புரதம் (Protein)",
    saltLabel: "உப்பு",
    sodiumLabel: "சோடியம்",
    vegetarianLabel: "சைவம் (Vegetarian)",
    veganLabel: "வீகன்",
    nonVegetarianLabel: "அசைவம்",
    brandLabel: "பிராண்ட்",
    categoryLabel: "வகை",
    barcodeLabel: "பார்கோடு எண்",
    manufacturerLabel: "தயாரிப்பாளர்",
    countryLabel: "தயாரிக்கப்பட்ட நாடு",
    
    safeVerdict: "உண்ண முழுமையாக பாதுகாப்பானது",
    moderateVerdict: "மிதமான அளவில் உண்ணவும்",
    avoidVerdict: "கடுமையான எச்சரிக்கை: தவிர்க்கவும்",
    safeSentence: "உணவுப் பொருள் உங்கள் மருத்துவ சுயவிவரத்தின்படி பாதுகாப்பானது.",
    moderateSentence: "உங்கள் உடலியல் கட்டுப்பாடுகளுக்கு ஏற்ப மிதமான அளவில் உட்கொள்ளவும்.",
    avoidSentence: "உயர் ஆபத்துள்ள பொருட்கள் காரணமாக இந்த உணவை உட்கொள்வதைத் தவிர்க்கவும்.",
    
    verdictLabel: "பாதுகாப்பு முடிவு:",
    rulesExplanationLabel: "மருத்துவ விதி எச்சரிக்கை மற்றும் விளக்கம்:",
    flaggedIngredientsLabel: "குறிப்பிடப்பட்ட தீங்கு விளைவிக்கும் பொருட்கள்:",
    nutritionActionNotesLabel: "ஊட்டச்சத்து ஆலோசனை:",
    saferAlternativeLabel: "பாதுகாப்பான ஆரோக்கியமான மாற்று உணவு:",
    medicalConditionsHeadline: "சரிபார்க்கப்பட்ட மருத்துவ நிலைகள்:",
    
    profileFormTitle: "செயலில் உள்ள உடலியல் சுயவிவரம்",
    profileFormDesc: "துல்லியமான எச்சரிக்கை வரம்புகளை உருவாக்க உடல்நலப் பிரச்சனைகள், ஒவ்வாமைகள் மற்றும் தீவிரத்தன்மையைச் சேர்க்கவும்.",
    addConditionBtn: "சுயவிவரத்தில் புதிய சுகாதார நிலையைச் சேர்",
    conditionSelectPlaceholder: "நோய்/நிலையைத் தேர்ந்தெடுக்கவும்...",
    severityLabel: "தீவிர நிலை",
    mildSeverity: "லேசான / ஆரம்ப நிலை",
    moderateSeverity: "நடுத்தர மேலாண்மை",
    severeSeverity: "கடுமையான / தீவிர சிகிச்சை",
    notesPlaceholder: "தனிப்பட்ட ஊட்டச்சத்து விவரங்கள் அல்லது மருத்துவக் குறிப்புகள்...",
    saveProfileBtn: "சுயவிவரத்தைச் சேமித்து ஒத்திசைக்கவும்",
    
    historyLogsTitle: "உள்ளூர் கிளினிக்கல் ஆய்வுப் பதிவுகள்",
    historyLogsDesc: "ஸ்கேன் செய்யப்பட்ட உணவுகள் மற்றும் அவற்றின் பாதுகாப்பு முடிவுகளின் வரலாற்றை ஆராயுங்கள்.",
    clearHistoryBtn: "அனைத்துப் பதிவுகளையும் நீக்கு",
    noHistoryText: "பதிவுகள் எதுவும் இன்னும் சேமிக்கப்படவில்லை.",
    scannedOn: "ஆய்வு செய்யப்பட்ட தேதி:",
    
    loadingText: "செயலாக்கப்படுகிறது...",
    noRefinementNote: "இந்தத் தேடல் உள்ளூர் தரவுத்தளத்தின் அடிப்படையில் ஆரோக்கியமாக இயங்கும். எவ்வித AI மாற்றங்களும் இல்லை."
  },
  "te-IN": {
    appName: "NutriGuard క్లినికల్",
    appSubtitle: "AI-రహిత భారతీయ ఆహార భద్రత స్కాన్ ఇంజిన్",
    auditingIn: "సమీక్ష భాష:",
    switchUser: "వినియోగదారుని మార్చండి",
    tabDashboard: "క్లినికల్ డాష్‌బోర్డ్",
    tabScanSearch: "స్కాన్ & శోధన",
    tabMyProfile: "వైద్య ప్రొఫైల్",
    tabHistoryLog: "ఆడిట్ చరిత్ర",
    
    onboardWelcome: "క్లినికల్ ప్రొఫైల్ ఆన్‌బోర్డింగ్",
    onboardSubtitle: "ఖచ్చితమైన భద్రతా ఫిల్టర్‌లను రూపొందించడానికి మీ వైద్య పరిస్థితులు మరియు అలర్జీల వివరాలను నమోదు చేయండి",
    enterUsername: "మీ పూర్తి పేరు లేదా క్లినికల్ ఐడిని నమోదు చేయండి:",
    onboardStart: "క్లినికల్ కన్సోల్ లోనికి ప్రవేశించండి",
    onboardVoiceHelp: "లేదా, మైక్రోఫోన్ నొక్కి మీ వైద్య పరిస్థితిని చెప్పండి (ఉదా: \"నాకు టైప్ 2 మధుమేహం ఉంది\").",
    onboardVoiceMute: "ఈ బ్రౌజర్‌లో ఆడియో రికార్డింగ్ సాధ్యం కాదు. దయచేసి మాన్యువల్‌గా టైప్ చేయండి.",
    onboardVoiceSpeak: "స్వర ప్రతిలేఖనం చురుకుగా ఉంది...",
    onboardAILoadingText: "వివరాలను విశ్లేషిస్తోంది...",
    choosePresetHeader: "లేదా కింది డెమో ప్రొఫైల్‌లలో ఒకదానిని తక్షణమే లోడ్ చేయండి:",
    
    welcomeBack: "స్వాగతం",
    clinicalDashboard: "వైద్య సలహా బోర్డు",
    dashboardIntro: "మీ వ్యక్తిగత ఆరోగ్య పరిస్థితుల ఆధారంగా భారతీయ ప్యాక్డ్ ఫుడ్స్ లెక్కింపు ఆడిట్.",
    statsSummary: "వారపు ఆరోగ్య స్కాన్ సారాంశం",
    streak: "స్కాన్ పరంపర",
    scans: "మొత్తం ఆడిట్లు",
    triggers: "హెచ్చరిక అలర్ట్‌లు",
    warningsRisks: "సక్రియ జీవక్రియ హెచ్చరిక ఫిల్టర్లు",
    noActiveConditions: "జీవక్రియ హెచ్చరిక నియమాలు లేదా ఆరోగ్య పరిమితులు ఏవీ ప్రకటించబడలేదు.",
    profileSetupNotice: "భద్రతా స్కాన్ హెచ్చరికలను యాక్టివేట్ చేయడానికి మీ హెల్త్ ప్రొఫైల్‌ను అప్‌డేట్ చేయండి.",
    viewDetails: "వివరాలు చూడండి",
    activeProfileTitle: "సక్రియ జీవక్రియ ప్రొఫైలింగ్ మ్యాట్రిక్స్",
    
    instantSearchTitle: "తక్షణ శోధన & స్కాన్ ఇంజిన్",
    searchDesc: "లైవ్ కెమెరా ద్వారా స్కాన్ చేయండి, బార్‌కోడ్ లేదా పేరు ద్వారా టైప్ చేయండి, గూగుల్ సెర్చ్ వంటి అత్యంత వేగవంతమైన అనుభవాన్ని పొందండి.",
    searchPlaceholder: "ఫుడ్ ప్రొడక్ట్ పేరు నమోదు చేయండి (ఉదా: Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "వెతకండి",
    cameraScanBtn: "లైవ్ బార్‌కోడ్ కెమెరా స్కానర్",
    voiceSearchBtn: "వాయిస్ సెర్చ్ కమాండ్",
    matchingResults: "సరిపోలే ఉత్పత్తులు",
    noMatchingProducts: "సరిపోలే ప్యాక్ చేసిన ఆహార ఉత్పత్తులు ఏవీ కనుగొనబడలేదు. మళ్ళీ ప్రయత్నించండి.",
    seededCatalogTitle: "ప్రామాణిక భారతీయ ఆహార ఉత్పత్తుల జాబితా",
    seededCatalogDesc: "సిమ్యులేట్ స్కాన్ చేయడానికి ఏదైనా ఐటెమ్‌పై క్లిక్ చేయండి:",
    dragDropDesc: "బార్‌కోడ్ ఇమేజ్‌ను ఇక్కడికి డ్రాగ్ అండ్ డ్రాప్ చేయండి",
    closeViewfinder: "కెమెరాను మూసివేయండి",
    liveViewfinderActive: "లైవ్ కెమెరా స్కానర్ చురుకుగా ఉంది",
    centerQrCode: "పసుపు ఫ్రేమ్‌లో బార్‌కోడ్ లేదా క్యూఆర్ కోడ్‌ను ఉంచండి.",
    
    productDetailsTitle: "తనిఖీ చేసిన ఆహార వివరాలు",
    ingredientsLabel: "ఉత్పత్తి పదార్థాల వివరాలు",
    nutritionFactsLabel: "క్లినికల్ పోషకాల ప్రొఫైల్ (ప్రతి 100 గ్రాములకు)",
    clinicalSafetyAuditLabel: "క్లినికల్ ఫుడ్ సేఫ్టీ ఆడిట్",
    energyLabel: "శక్తి (కాల్స్)",
    fatLabel: "మొత్తం కొవ్వు పదార్థం",
    satFatLabel: "సంతృప్త కొవ్వు",
    transFatLabel: "ట్రాన్స్ ఫ్యాట్స్",
    carbsLabel: "మొత్తం పిండి పదార్థాలు (కార్బోహైడ్రేట్లు)",
    sugarsLabel: "మొత్తం చక్కెరలు",
    addedSugarsLabel: "అదనపు చక్కెర",
    fiberLabel: "పీచు పదార్థం (ఫైబర్)",
    proteinLabel: "మొత్తం ప్రోటీన్లు",
    saltLabel: "ఉప్పు",
    sodiumLabel: "సోడియం",
    vegetarianLabel: "శాకాహారం (Vegetarian)",
    veganLabel: "వీగన్",
    nonVegetarianLabel: "మాంసాహారం (Non-Veg)",
    brandLabel: "బ్రాండ్",
    categoryLabel: "విభాగం",
    barcodeLabel: "బార్‌కోడ్ నంబర్",
    manufacturerLabel: "తయారీదారు",
    countryLabel: "తయారైన దేశం",
    
    safeVerdict: "తినడానికి పూర్తిగా సురక్షితం",
    moderateVerdict: "మితంగా మాత్రమే తినవచ్చు",
    avoidVerdict: "తీవ్ర హెచ్చరిక: దూరంగా ఉండండి",
    safeSentence: "మీ ఆరోగ్య ప్రొఫైల్ ప్రకారం ఈ ఉత్పత్తి సురక్షితంగా కనిపిస్తోంది.",
    moderateSentence: "మీ జీవక్రియ పరిమితుల ఆధారంగా మితంగా మాత్రమే తినండి.",
    avoidSentence: "తీవ్ర హానికరమైన పదార్థాల కారణంగా ఈ ఉత్పత్తిని తినడం నివారించండి.",
    
    verdictLabel: "భద్రతా ఫలితం:",
    rulesExplanationLabel: "వైద్య నియమాల హెచ్చరిక & వివరణ:",
    flaggedIngredientsLabel: "గుర్తించిన హానికరమైన పదార్థాలు:",
    nutritionActionNotesLabel: "పోషక ఆధారిత సలహా:",
    saferAlternativeLabel: "ఆరోగ్యకరమైన ప్రత్యామ్నాయ ఆహారం:",
    medicalConditionsHeadline: "సమీక్షించిన మీ ఆరోగ్య పరిస్థితులు:",
    
    profileFormTitle: "సక్రియ జీవక్రియ ప్రొఫైలింగ్",
    profileFormDesc: "ఖచ్చితమైన హెచ్చరికలను రూపొందించడానికి మీ అనారోగ్యాలు, అలర్జీలు మరియు తీవ్రతను జోడించండి.",
    addConditionBtn: "మీ ప్రొఫైల్‌కు కొత్త పరిస్థితిని జోడించండి",
    conditionSelectPlaceholder: "ఆరోగ్య సమస్యను ఎంచుకోండి...",
    severityLabel: "తీవ్రత స్థాయి",
    mildSeverity: "స్వల్ప / ప్రారంభ స్థితి",
    moderateSeverity: "మధ్యస్థ నిర్వహణ",
    severeSeverity: "తీవ్రమైన / అత్యవసర నివారణ",
    notesPlaceholder: "వ్యక్తిగత పోషకాహార వివరాలు లేదా వైద్య గమనికలు...",
    saveProfileBtn: "ప్రొఫైల్ భద్రపరచండి & సింక్ చేయండి",
    
    historyLogsTitle: "లోకల్ క్లినికల్ ఆడిట్ లాగ్స్",
    historyLogsDesc: "స్కాన్ చేసిన ఉత్పత్తుల భద్రత మరియు వాటి ఫలితాల చరిత్రను సమీక్షించండి.",
    clearHistoryBtn: "అన్ని లాగ్స్ తొలగించండి",
    noHistoryText: "ఇంకా ఎలాంటి ఆడిట్ చరిత్ర భద్రపరచబడలేదు.",
    scannedOn: "ఆడిట్ చేయబడిన తేదీ:",
    
    loadingText: "ప్రక్రియ సాగుతోంది...",
    noRefinementNote: "ఈ సెర్చ్ స్థానిక డేటాపై పనిచేస్తుంది. ఎటువంటి AI ఫిల్టర్లు లేవు, కాబట్టి 100% నమ్మదగినది."
  },
  "kn-IN": {
    appName: "NutriGuard ಕ್ಲಿನಿಕಲ್",
    appSubtitle: "AI-ರಹಿತ ಭಾರತೀಯ ಆಹಾರ ಒಕ್ಕಣೆ ಸೇಫ್ಟಿ ಸ್ಕ್ಯಾನರ್",
    auditingIn: "ವಿಶ್ಲೇಷಣೆ ಭಾಷೆ:",
    switchUser: "ಬಳಕೆದಾರರನ್ನು ಬದಲಾಯಿಸಿ",
    tabDashboard: "ಕ್ಲಿನಿಕಲ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    tabScanSearch: "ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಹುಡುಕಾಟ",
    tabMyProfile: "ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ",
    tabHistoryLog: "ವರದಿ ಇತಿಹಾಸ",
    
    onboardWelcome: "ಕ್ಲಿನಿಕಲ್ ಪ್ರೊಫೈಲ್ ಅಳವಡಿಕೆ",
    onboardSubtitle: "ಆಹಾರ ಸುರಕ್ಷತೆಯ ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಸೃಜಿಸಲು ನಿಮ್ಮ ಆರೋಗ್ಯ ಮತ್ತು ಅಲರ್ಜಿಗಳ ಸ್ಥಿತಿಯನ್ನು ನಮೂದಿಸಿ",
    enterUsername: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ಕ್ಲಿನಿಕಲ್ ಐಡಿ ಹಾಕಿ:",
    onboardStart: "ಕ್ಲಿನಿಕಲ್ ಕನ್ಸೋಲ್‌ಗೆ ಪ್ರವೇಶಿಸಿ",
    onboardVoiceHelp: "ಅಥವಾ, ಮೈಕ್ರೊಫೋನ್ ಒತ್ತಿ ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಹೇಳಿ (ಉದಾ: \"ನನಗೆ ಟೈಪ್ 2 ಸಕ್ಕರೆ ಕಾಯಿಲೆ ಇದೆ\").",
    onboardVoiceMute: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಸಾಧ್ಯವಿಲ್ಲ. ಕೈಯಿಂದ ಟೈಪ್ ಮಾಡಿ.",
    onboardVoiceSpeak: "ಧ್ವನಿ ಪ್ರತಿಲೇಖನ ಸಕ್ರಿಯವಾಗಿದೆ...",
    onboardAILoadingText: "ಮಾಹಿತಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    choosePresetHeader: "ಅಥವಾ ಈ ಡೆಮೊ ಪ್ರೊಫೈಲ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ತಕ್ಷಣವೇ ಲೋಡ್ ಮಾಡಿ:",
    
    welcomeBack: "ಸ್ವಾಗತ",
    clinicalDashboard: "ವೈದ್ಯಕೀಯ ಸಲಹಾ ಕನ್ಸೋಲ್",
    dashboardIntro: "ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಆಧಾರಿತ ಭಾರತೀಯ ಸಿದ್ಧ ಆಹಾರಗಳ ನಿಖರ ತಪಾಸಣೆ.",
    statsSummary: "ವಾರದ ಆರೋಗ್ಯ ತಪಾಸಣೆ ಸಾರಾಂಶ",
    streak: "ಸ್ಕ್ಯಾನ್ ಒಲವು",
    scans: "ಒಟ್ಟು ತಪಾಸಣೆಗಳು",
    triggers: "ಹಾನಿಕರ ಅಲರ್ಟ್‌ಗಳು",
    warningsRisks: "ಸಕ್ರಿಯ ಜೀರ್ಣಕ್ರಿಯೆ ಎಚ್ಚರಿಕೆಯ ಫಿಲ್ಟರ್ಗಳು",
    noActiveConditions: "ಯಾವುದೇ ಎಚ್ಚರಿಕೆಯ ನಿಯಮಗಳು ಅಥವಾ ಆರೋಗ್ಯ ನಿರ್ಬಂಧಗಳನ್ನು ಘೋಷಿಸಿಲ್ಲ.",
    profileSetupNotice: "ಸುರಕ್ಷತಾ ಸ್ಕ್ಯಾನಿಂಗ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ನವೀಕರಿಸಿ.",
    viewDetails: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    activeProfileTitle: "ಸಕ್ರಿಯ ಚಯಾಪಚಯ ತರಬೇತಿ ಮ್ಯಾಟ್ರಿಕ್ಸ್",
    
    instantSearchTitle: "ತ್ವರಿತ ಹುಡುಕಾಟ ಮತ್ತು ಸ್ಕ್ಯಾನಿಂಗ್ ಯಂತ್ರ",
    searchDesc: "ಲೈವ್ ಕ್ಯಾಮೆರಾದಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಬಾರ್‌ಕೋಡ್ ಅಥವಾ ಹೆಸರು ನಮೂದಿಸಿ, ಗೂಗಲ್ ಸರ್ಚ್‌ನಷ್ಟೇ ವೇಗದ ತೃಪ್ತಿ ಪಡೆಯಿರಿ.",
    searchPlaceholder: "ಆಹಾರ ಉತ್ಪನ್ನದ ಹೆಸರು ಹಾಕಿ (ಉದಾ: Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "ಹುಡುಕು",
    cameraScanBtn: "ಲೈವ್ ಬಾರ್‌ಕೋಡ್ ಕ್ಯಾಮೆರಾ ಸ್ಕ್ಯಾನರ್",
    voiceSearchBtn: "ಧ್ವನಿ ಹುಡುಕಾಟ ಆಜ್ಞೆ",
    matchingResults: "ಹೊಂದುವ ಉತ್ಪನ್ನಗಳು",
    noMatchingProducts: "ಹೊಂದುವ ಆಹಾರ ಉತ್ಪನ್ನಗಳು ಪತ್ತೆಯಾಗಿಲ್ಲ. ಮತ್ತೊಮ್ಮೆ ಹುಡುಕಿ.",
    seededCatalogTitle: "ಪ್ರಮಾಣಿತ ಭಾರತೀಯ ಉತ್ಪನ್ನಗಳ ಆಹಾರ ಪಟ್ಟಿ",
    seededCatalogDesc: "ಕೃತಕ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಯಾವುದೇ ಐಟಂ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ:",
    dragDropDesc: "ಬಾರ್‌ಕೋಡ್ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿಗೆ ಎಳೆಯಿರಿ",
    closeViewfinder: "ಕ್ಯಾಮೆರಾ ಮುಚ್ಚಿ",
    liveViewfinderActive: "ಲೈವ್ ಕ್ಯಾಮೆರಾ ಸ್ಕ್ಯಾನರ್ ಚುರುಕಾಗಿದೆ",
    centerQrCode: "ಹಳದಿ ಚೌಕಟ್ಟಿನೊಳಗೆ ಬಾರ್‌ಕೋಡ್ ಅಥವಾ ಕ್ಯೂಆರ್ ಕೋಡ್ ಅನ್ನು ಹೊಂದಿಸಿ.",
    
    productDetailsTitle: "ಪರಿಶೀಲಿಸಿದ ಆಹಾರ ಉತ್ಪನ್ನದ ವಿವರ",
    ingredientsLabel: "ಘೋಷಿತ ಪದಾರ್ಥಗಳ ಪಟ್ಟಿ",
    nutritionFactsLabel: "ಕ್ಲಿನಿಕಲ್ ಪೌಷ್ಟಿಕಾಂಶದ ವಿವರ (ಪ್ರತಿ 100 ಗ್ರಾಂ ಗೆ)",
    clinicalSafetyAuditLabel: "ಪೌಷ್ಟಿಕಾಂಶ ಮತ್ತು ಆರೋಗ್ಯ ತಪಾಸಣೆ",
    energyLabel: "ಶಕ್ತಿ (Energy)",
    fatLabel: "ಒಟ್ಟು ಕೊಬ್ಬು",
    satFatLabel: "ಸಂತೃಪ್ತ ಕೊಬ್ಬು",
    transFatLabel: "ಟ್ರಾನ್ಸ್ ಕೊಬ್ಬು",
    carbsLabel: "ಒಟ್ಟು ಕಾರ್ಬೋಹೈಡ್ರೇಟ್ಸ್",
    sugarsLabel: "ಒಟ್ಟು ಸಕ್ಕರೆ",
    addedSugarsLabel: "ಹೆಚ್ಚುವರಿ ಸಕ್ಕರೆ",
    fiberLabel: "ನಾರಿನಂಶ (ಫೈಬರ್)",
    proteinLabel: "ಒಟ್ಟು ಪ್ರೋಟೀನ್",
    saltLabel: "ಉಪ್ಪು",
    sodiumLabel: "ಸೋಡಿಯಂ",
    vegetarianLabel: "ಸಸ್ಯಾಹಾರಿ (Vegetarian)",
    veganLabel: "ವೀಗನ್",
    nonVegetarianLabel: "ಮಾಂಸಾಹಾರಿ",
    brandLabel: "ಬ್ರಾಂಡ್",
    categoryLabel: "ವರ್ಗ",
    barcodeLabel: "ಬಾರ್‌ಕೋಡ್ ಸಂಖ್ಯೆ",
    manufacturerLabel: "ತಯಾರಕರು",
    countryLabel: "ತಯಾರಿಸಿದ ದೇಶ",
    
    safeVerdict: "ಬಳಸಲು ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ",
    moderateVerdict: "ಮಿತವಾಗಿ ಬಳಸಿ",
    avoidVerdict: "ಕಟ್ಟುನಿಟ್ಟಾದ ಎಚ್ಚರಿಕೆ: ದೂರವಿರಿ",
    safeSentence: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಮಾಹಿತಿ ಪ್ರಕಾರ ಈ ಆಹಾರ ಸುರಕ್ಷಿತವಾಗಿದೆ.",
    moderateSentence: "ನಿಮ್ಮ ಚಯಾಪಚಯ ಮಿತಿಗೆ ಅನುಗುಣವಾಗಿ ಮಿತವಾಗಿ ಬಳಸಿ.",
    avoidSentence: "ಅಪಾಯಕಾರಿ ಪದಾರ್ಥಗಳಿರುವುದರಿಂದ ಈ ಆಹಾರ ಬಳಸಬೇಡಿ.",
    
    verdictLabel: "ಸುರಕ್ಷತೆ ಫಲಿತಾಂಶ:",
    rulesExplanationLabel: "ವೈದ್ಯಕೀಯ ನಿಯಮಗಳ ಎಚ್ಚರಿಕೆ ಮತ್ತು ವಿವರಣೆ:",
    flaggedIngredientsLabel: "ಪತ್ತೆಯಾದ ಹಾನಿಕಾರಕ ಪದಾರ್ಥಗಳು:",
    nutritionActionNotesLabel: "ಪೌಷ್ಟಿಕಾಂಶ ಸಲಹೆಗಳು:",
    saferAlternativeLabel: "ಆರೋಗ್ಯಕರ ಪರ್ಯಾಯ ಆಹಾರ ಸಲಹೆ:",
    medicalConditionsHeadline: "ತಪಾಸಣೆಗೊಳಪಟ್ಟ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು:",
    
    profileFormTitle: "ಸಕ್ರಿಯ ಜೀರ್ಣಕ್ರಿಯೆ ಪ್ರೊಫೈಲಿಂಗ್",
    profileFormDesc: "ಖಚಿತವಾದ ಎಚ್ಚರಿಕೆ ನಿಯಮಗಳಿಗಾಗಿ ನಿಮ್ಮ ಆರೋಗ್ಯ ತೊಂದರೆಗಳು, ಅಲರ್ಜಿಗಳನ್ನು ಸೇರಿಸಿ.",
    addConditionBtn: "ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಸ ಆರೋಗ್ಯ ಸ್ಥಿತಿ ಸೇರಿಸಿ",
    conditionSelectPlaceholder: "ಆರೋಗ್ಯ ತೊಂದರೆ ಆಯ್ಕೆಮಾಡಿ...",
    severityLabel: "ಗಂಭೀರತೆ ಮಟ್ಟ",
    mildSeverity: "ಸ್ವಲ್ಪ / ಆರಂಭಿಕ ದಿನಗಳು",
    moderateSeverity: "ಮಧ್ಯಮ ನಿರ್ವಹಣೆ",
    severeSeverity: "ಗಂಭೀರ / ತೀವ್ರ ನಿಗಾ",
    notesPlaceholder: "ವೈಯಕ್ತಿಕ ಪೌಷ್ಟಿಕಾಂಶ ವಿವರಗಳು ಅಥವಾ ವೈದ್ಯಕೀಯ ಟಿಪ್ಪಣಿಗಳು...",
    saveProfileBtn: "ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ ಮತ್ತು ಸಿಂಕ್ ಮಾಡಿ",
    
    historyLogsTitle: "ಸ್ಥಳೀಯ ಕ್ಲಿನಿಕಲ್ ಆಡಿಟ್ ಇತಿಹಾಸ",
    historyLogsDesc: "ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಆಹಾರಗಳು ಮತ್ತು ಸುರಕ್ಷತೆ ಫಲಿತಾಂಶಗಳ ವಿವರ ತಿಳಿಯಿರಿ.",
    clearHistoryBtn: "ಎಲ್ಲಾ ಇತಿಹಾಸ ಅಳಿಸಿ",
    noHistoryText: "ಇನ್ನೂ ಯಾವುದೇ ಇತಿಹಾಸ ಲಾಗ್ ಉಳಿಸಿಲ್ಲ.",
    scannedOn: "ತಪಾಸಣೆ ಮಾಡಿದ ದಿನಾಂಕ:",
    
    loadingText: "ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...",
    noRefinementNote: "ಈ ಹುಡುಕಾಟವು ಸ್ಥಳೀಯ ದತ್ತಸಂಚಯವನ್ನು ಆಧರಿಸಿದೆ. ಯಾವುದೇ ಎಐ ಮಾರ್ಪಾಡುಗಳಿಲ್ಲ, ವಿವರ 100% ಖಚಿತ."
  },
  "ml-IN": {
    appName: "NutriGuard ക്ലിനിക്കൽ",
    appSubtitle: "AI-രഹിത ഗുണനിലവാര ഭക്ഷ്യ സുരക്ഷാ സ്കാനർ",
    auditingIn: "പരിശോധന ഭാഷ:",
    switchUser: "ഉപയോക്താവിനെ മാറ്റുക",
    tabDashboard: "ക്ലിനിക്കൽ ഡാഷ്‌ബോർഡ്",
    tabScanSearch: "സ്കാൻ & തിരച്ചിൽ",
    tabMyProfile: "ആരോഗ്യ വിവരങ്ങൾ",
    tabHistoryLog: "ഓഡിറ്റ് ചരിത്രം",
    
    onboardWelcome: "ക്ലിനിക്കൽ പുതിയ പ്രൊഫൈൽ",
    onboardSubtitle: "സുരക്ഷ ഫിൽട്ടറുകൾ നിർമ്മിക്കുന്നതിനായി നിങ്ങളുടെ ആരോഗ്യ പ്രശ്നങ്ങൾ രേഖപ്പെടുത്തുക",
    enterUsername: "നിങ്ങളുടെ മുഴുവൻ പേര് അല്ലെങ്കിൽ ക്ലിനിക്കൽ ഐഡി നൽകുക:",
    onboardStart: "ക്ലിനിക്കൽ ഡാഷ്ബോർഡിലേക്ക് പ്രവേശിക്കുക",
    onboardVoiceHelp: "അല്ലെങ്കിൽ, മൈക്രോഫോൺ അമർത്തി നിങ്ങളുടെ രോഗ വിവരം പറയുക (ഉദാ: \"എനിക്ക് ടൈപ്പ് 2 പ്രമേഹമുണ്ട്\").",
    onboardVoiceMute: "ഈ ബ്രൗസറിൽ മൈക്രോഫോൺ റെക്കോർഡിംഗ് ലഭ്യമല്ല. ദയവായി ടൈപ്പ് ചെയ്യുക.",
    onboardVoiceSpeak: "വോയ്‌സ് റെക്കോർഡിംഗ് സജീവമാണ്...",
    onboardAILoadingText: "വിവരങ്ങൾ പരിശോധിക്കുന്നു...",
    choosePresetHeader: "അല്ലെങ്കിൽ ഈ ഡെമോ പ്രൊഫൈലുകളിൽ ഒന്ന് തിരഞ്ഞെടുക്കുക:",
    
    welcomeBack: "സ്വാഗതം",
    clinicalDashboard: "മെഡിക്കൽ അഡ്വൈസറി ബോർഡ്",
    dashboardIntro: "വ്യക്തിഗത ആരോഗ്യ വിവരങ്ങളുടെ അടിസ്ഥാനത്തിൽ സംസ്കരിച്ച ഇന്ത്യൻ ഭക്ഷണങ്ങളുടെ ഓഡിറ്റിംഗ്.",
    statsSummary: "ആരോഗ്യ സ്കാൻ സംഗ്രഹം",
    streak: "സ്കാൻ തുടർച്ച",
    scans: "ആകെ സ്കാനുകൾ",
    triggers: "അപകടസാധ്യത മുന്നറിയിപ്പുകൾ",
    warningsRisks: "സജീവ പ്രമേഹ-വാതരോഗ ഫിൽട്ടറുകൾ",
    noActiveConditions: "പ്രത്യേക നിയന്ത്രണങ്ങളോ ആരോഗ്യ പ്രശ്നങ്ങളോ രേഖപ്പെടുത്തിയിട്ടില്ല.",
    profileSetupNotice: "സ്കാനിംഗ് മുന്നറിയിപ്പ് സജീവമാക്കാൻ നിങ്ങളുടെ പ്രൊഫൈൽ പുതുക്കുക.",
    viewDetails: "വിശദ വിവരങ്ങൾ കാണുക",
    activeProfileTitle: "സജീവ മെറ്റബോളിക് പ്രൊഫൈലിംഗ് മാട്രിക്സ്",
    
    instantSearchTitle: "തൽക്ഷണ തിരച്ചിൽ & സ്കാനിങ് യന്ത്രം",
    searchDesc: "ലൈവ് വീഡിയോ ക്യാമറയിലൂടെ സ്കാൻ ചെയ്യുക, ബാർകോഡ് അല്ലെങ്കിൽ ഉൽപ്പന്നം ടൈപ്പ് ചെയ്യുക, ഗൂഗിൾ ക്വിക്ക് സെർച്ച് അനുഭവം സ്വന്തമാക്കുക.",
    searchPlaceholder: "ഉൽപ്പന്നത്തിന്റെ പേര് നൽകുക (ഉദാ: Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "തിരയുക",
    cameraScanBtn: "ലൈവ് ബാർകോഡ് ക്യാമറ സ്കാനർ",
    voiceSearchBtn: "വോയ്‌സ് തിരച്ചിൽ കമാൻഡ്",
    matchingResults: "അനുയോജ്യമായ ഭക്ഷണങ്ങൾ",
    noMatchingProducts: "യോജിച്ച ഭക്ഷണങ്ങളൊന്നും കണ്ടെത്തിയില്ല. വീണ്ടും തിരയുക.",
    seededCatalogTitle: "ഭാരതീയ സംസ്കരിച്ച ഭക്ഷ്യ പട്ടിക",
    seededCatalogDesc: "തൽക്ഷണം സ്കാൻ ചെയ്യാനായി ഏതെങ്കിലും ഉൽപ്പന്നത്തിൽ ക്ലിക്ക് ചെയ്യുക:",
    dragDropDesc: "ബാർകോഡ് ചിത്രം ഇവിടെ ഉപേക്ഷിക്കുക",
    closeViewfinder: "ക്യാമറ അടയ്ക്കുക",
    liveViewfinderActive: "ലൈവ് ക്യാമറ സ്കാനർ പ്രവർത്തിക്കുന്നു",
    centerQrCode: "മഞ്ഞ ഫ്രെയിമിനുള്ളിൽ ഉൽപ്പന്ന ബാർകോഡ് ക്രമീകരിക്കുക.",
    
    productDetailsTitle: "പരിശോധിച്ച ഭക്ഷ്യ വിവരങ്ങൾ",
    ingredientsLabel: "ചേരുവകളുടെ പട്ടിക",
    nutritionFactsLabel: "പോഷകാഹാര വിവരങ്ങൾ (100 ഗ്രാമിൽ)",
    clinicalSafetyAuditLabel: "ഭക്ഷ്യ സുരക്ഷാ ക്ലിനിക്കൽ പരിശോധന",
    energyLabel: "ഊർജ്ജം (Energy)",
    fatLabel: "ആകെ കൊഴുപ്പ്",
    satFatLabel: "ആന്തരിക കൊഴുപ്പ്",
    transFatLabel: "ട്രാൻസ് ഫാറ്റ്",
    carbsLabel: "ആകെ കാർബോഹൈഡ്രേറ്റ്",
    sugarsLabel: "ആകെ പഞ്ചസാര",
    addedSugarsLabel: "അധിക ശർക്കര",
    fiberLabel: "നാരുകൾ (Fiber)",
    proteinLabel: "ആകെ പ്രോട്ടീൻ",
    saltLabel: "ഉപ്പ്",
    sodiumLabel: "സോഡിയം",
    vegetarianLabel: "സസ്യഭുക്ക് (Vegetarian)",
    veganLabel: "വീഗൻ",
    nonVegetarianLabel: "മാംസാഹാരം",
    brandLabel: "ബ്രാന്റ്",
    categoryLabel: "വിഭാഗം",
    barcodeLabel: "ബാർകോഡ് നമ്പർ",
    manufacturerLabel: "നിർമ്മാതാവ്",
    countryLabel: "ഉത്പാദിപ്പിച്ച രാജ്യം",
    
    safeVerdict: "കഴിക്കാൻ പൂർണ്ണമായും സുരക്ഷിതം",
    moderateVerdict: "മിതമായ അളവിൽ കഴിക്കുക",
    avoidVerdict: "ശക്തമായ മുന്നറിയിപ്പ്: ഒഴിവാക്കുക",
    safeSentence: "നിങ്ങളുടെ ആരോഗ്യ വിവരങ്ങൾ പ്രകാരം ഈ ഭക്ഷണം സുരക്ഷിതമാണ്.",
    moderateSentence: "നിങ്ങളുടെ ശാരീരിക അവസ്ഥക്ക് അനുസരിച്ചു മിതമായി മാത്രം ഉപയോഗിക്കുക.",
    avoidSentence: "അപകടകരമായ ചേരുവകൾ അടങ്ങിയിട്ടുള്ളതിനാൽ ഈ ഭക്ഷണം ഒഴിവാക്കുക.",
    
    verdictLabel: "സുരക്ഷാ പരിശോധന ഫലം:",
    rulesExplanationLabel: "മെഡിക്കൽ നിയമ മുന്നറിയിപ്പും വിശദീകരണവും:",
    flaggedIngredientsLabel: "കണ്ടെത്തിയ ദോഷകരമായ ചേരുവകൾ:",
    nutritionActionNotesLabel: "പോഷകാഹാര നിർദ്ദേശങ്ങൾ:",
    saferAlternativeLabel: "ആരോഗ്യകരമായ ബദൽ ഭക്ഷണ നിർദ്ദേശം:",
    medicalConditionsHeadline: "പരിശോധിച്ച ആരോഗ്യ സ്ഥിതികൾ:",
    
    profileFormTitle: "സജീവ മെറ്റബോളിക് പ്രൊഫൈൽ",
    profileFormDesc: "കാര്യക്ഷമമായ ഫിൽട്ടറുകൾ സജ്ജമാക്കാൻ അസുഖങ്ങളും അലർജികളും ചേർക്കുക.",
    addConditionBtn: "പ്രൊഫൈലിലേക്ക് പുതിയ രോഗാവസ്ഥ ചേർക്കുക",
    conditionSelectPlaceholder: "ആരോഗ്യ പ്രശ്നം തിരഞ്ഞെടുക്കുക...",
    severityLabel: "തീവ്രത നിശ്ചിതപ്പെടുത്തുക",
    mildSeverity: "ലഘുവായ / തുടക്കം",
    moderateSeverity: "മിതമായ അവസ്ഥ",
    severeSeverity: "ഗുരുതരമായ പരിചരണം",
    notesPlaceholder: "വ്യക്തിഗത പോഷകാഹാര വിവരങ്ങളും കുറിപ്പുകളും...",
    saveProfileBtn: "പ്രൊഫൈലുകൾ സൂക്ഷിക്കുക & സമന്വയിപ്പിക്കുക",
    
    historyLogsTitle: "പ്രാദേശിക ക്ലിനിക്കൽ പരിശോധന ഡയറി",
    historyLogsDesc: "പരിശോധിച്ച ഭക്ഷണങ്ങളുടെയും അവയുടെ ഫലങ്ങളുടെയും വ്യക്തമായ ചരിത്രം.",
    clearHistoryBtn: "എല്ലാ ചരിത്രവും നീക്കം ചെയ്യുക",
    noHistoryText: "മുൻകാല ചരിത്ര സൂചികകളൊന്നും ലഭ്യമല്ല.",
    scannedOn: "പരിശോധിച്ച തീയതി:",
    
    loadingText: "പ്രവർത്തിച്ചു കൊണ്ടിരിക്കുന്നു...",
    noRefinementNote: "ഈ സേവനം തദ്ദേശീയ ഡാറ്റാബേസിനെ ആശ്രയിച്ചാണ്. യാതൊരുവിധ എഐ കലർപ്പുകളുമില്ല, 100% സത്യസന്ധം."
  },
  "gu-IN": {
    appName: "NutriGuard ક્લિનિકલ",
    appSubtitle: "AI-મુક્ત ભારતીય ખાદ્ય સુરક્ષા સ્કેનર સેવા",
    auditingIn: "ઓડિટ ભાષા:",
    switchUser: "વપરાશકર્તા બદલો",
    tabDashboard: "ક્લિનિકલ ડેશબોર્ડ",
    tabScanSearch: "સ્કેન અને શોધ",
    tabMyProfile: "તબીબી પ્રોફાઇલ",
    tabHistoryLog: "ઓડિટ ઇતિહાસ",
    
    onboardWelcome: "ક્લિનિકલ પ્રોફાઇલ નિર્માણ",
    onboardSubtitle: "મેટબોલિક ફિલ્ટર્સ રચી આપવા માટે તમારી અસુવિધાઓ કે એલર્જી દર્શાવો",
    enterUsername: "તમારું આખું નામ અથવા ક્લિનિકલ આઈડી નાખો:",
    onboardStart: "ક્લિનિકલ કન્સોલ પર જાઓ",
    onboardVoiceHelp: "અથવા, માઇક્રોફોન દબાવી તમારી તબીબી પરિસ્થિતિ જણાવો (જેમ કે \"મને ડાયાબિટીસ છે\").",
    onboardVoiceMute: "ઑડિયો રેકોર્ડિંગ આ બ્રાઉઝરમાં અટકાવેલ છે. કૃપા કરીને જાતે ટાઇપ કરો.",
    onboardVoiceSpeak: "વોઇસ રેકોર્ડિંગ ચાલુ છે...",
    onboardAILoadingText: "તપાસ ચાલુ છે...",
    choosePresetHeader: "અથવા આ ડેમો પ્રોફાઇલમાંથી કોઈ એકને ઝડપી લોડ કરો:",
    
    welcomeBack: "સુસ્વાગતમ",
    clinicalDashboard: "મેડિકલ એડવાઇઝરી કન્સોલ",
    dashboardIntro: "તમારી વ્યક્તિગત સ્વાસ્થ્ય પરિસ્થિતિના આધારે ભારતીય પ્રોસેસ્ડ ખાદ્ય ખોરાકનું સચોટ પરીક્ષણ.",
    statsSummary: "સાપ્તાહિક સ્વાસ્થ્ય સ્કેન સારાંશ",
    streak: "સ્કેન સાતત્ય",
    scans: "કુલ ઓડિટ",
    triggers: "ચેતવણી એલર્ટ",
    warningsRisks: "સક્રિય મેટાબોલિક ફિલ્ટર્સ",
    noActiveConditions: "કોઈ સક્રિય મેટાબોલિક વાંધાજનક ફિલ્ટર્સ ઉપલબ્ધ નથી.",
    profileSetupNotice: "ચેતવણી ફિલ્ટર્સ કાર્યરત કરવા માટે તમારી પ્રોફાઇલ અપડેટ કરો.",
    viewDetails: "વિગતો જુઓ",
    activeProfileTitle: "સક્રિય મેટાબોલિક પ્રોફાઇલ મેટ્રિક્સ",
    
    instantSearchTitle: "ત્વરિત શોધ અને સ્કેનિંગ સિસ્ટમ",
    searchDesc: "લાઈવ કેમેરા દ્વારા સ્કેન કરો, બારકોડ કે નામ ટાઈપ કરો, ગૂગલ સર્ચની જેમ જ ઝડપી પરિણામ મેળવો.",
    searchPlaceholder: "પ્રોડક્ટનું નામ દાખલ કરો (દા.ત. Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "શોધો",
    cameraScanBtn: "લાઈવ બારકોડ કેમેરા સ્કેનર",
    voiceSearchBtn: "વોઇસ શોધ કમાન્ડ",
    matchingResults: "સુસંગત પ્રોડક્ટ્સ",
    noMatchingProducts: "કોઈ યોગ્ય પ્રોડક્ટ મળી નથી. ફરી પ્રયાસ કરો.",
    seededCatalogTitle: "ભારતીય પ્રોસેસ્ડ ફૂડ યાદી",
    seededCatalogDesc: "સ્કેનનું અનુકરણ કરવા માટે કોઈ પણ આઈટમ ઉપર ક્લિક કરો:",
    dragDropDesc: "બારકોડ ચિત્ર અહીં લાવીને મૂકો",
    closeViewfinder: "કેમેરો બંધ કરો",
    liveViewfinderActive: "લાઈવ કેમેરા સ્કેનર કાર્યરત છે",
    centerQrCode: "પીળા ચોકઠાની મધ્યમાં પ્રોડક્ટ બારકોડ કે ક્યૂઆર કોડ ગોઠવો.",
    
    productDetailsTitle: "નિરીક્ષણ કરેલ ખાદ્ય વિગતો",
    ingredientsLabel: "જાહેર કરેલ ઘટક યાદી",
    nutritionFactsLabel: "પોષક મૂલ્ય વિગતો (દર ૧૦૦ ગ્રામે)",
    clinicalSafetyAuditLabel: "ક્લિનિકલ ફૂડ સેફ્ટી ઓડિટ",
    energyLabel: "ઊર્જા (Energy)",
    fatLabel: "કુલ ચરબી",
    satFatLabel: "સેચ્યુરેટેડ ફેટ",
    transFatLabel: "ટ્રાન્સ ફેટ",
    carbsLabel: "કુલ કાર્બોહાઈડ્રેટ",
    sugarsLabel: "કુલ શર્કરા",
    addedSugarsLabel: "વધારાની ખાંડ",
    fiberLabel: "ફાઈબર (ફાઈબર્સ)",
    proteinLabel: "પ્રોટીન (Protein)",
    saltLabel: "મીઠું",
    sodiumLabel: "સોડિયમ",
    vegetarianLabel: "શાકાહારી",
    veganLabel: "વેગન",
    nonVegetarianLabel: "માંસાહારી",
    brandLabel: "બ્રાન્ડ",
    categoryLabel: "કેટેગરી",
    barcodeLabel: "બારકોડ નંબર",
    manufacturerLabel: "ઉત્પાદક",
    countryLabel: "ઉત્પાદક દેશ",
    
    safeVerdict: "ખાવા માટે સંપૂર્ણ સુરક્ષિત",
    moderateVerdict: "સીમીત માત્રામાં સેવન કરો",
    avoidVerdict: "કડક ચેતવણી: પરેજી રાખો",
    safeSentence: "જણાવેલ લોકલ નિયમો અનુસાર પ્રોડક્ટ તમારા માટે સુરક્ષિત છે.",
    moderateSentence: "તમારા મેટાબોલિક માપદંડો અનુસાર ઓછી માત્રામાં લો.",
    avoidSentence: "હાનિકારક પદાર્થ હોવાના કારણે સેવન કરવાનું ટાળો.",
    
    verdictLabel: "સુરક્ષા તારણ:",
    rulesExplanationLabel: "તબીબી ચેતવણી નિયમો અને સ્પષ્ટીકરણ:",
    flaggedIngredientsLabel: "દર્શાવેલા નુકસાનકારક પદાર્થો:",
    nutritionActionNotesLabel: "પોષણ સલાહ:",
    saferAlternativeLabel: "વધુ સ્વાસ્થ્યપ્રદ પર્યાય ખોરાક:",
    medicalConditionsHeadline: "ચકાસેલી શારીરિક તકલીફો:",
    
    profileFormTitle: "સક્રિય શારીરિક પ્રોફાઇલિંગ",
    profileFormDesc: "ચોક્કસ ચેતવણીઓ મેળવવા માટે બીમારીઓ, એલર્જી અને તેની તીવ્રતા ઉમેરો.",
    addConditionBtn: "પ્રોફાઇલમાં નવી તકલીફ ઉમેરો",
    conditionSelectPlaceholder: "શારીરિક અસુવિધા પસંદ કરો...",
    severityLabel: "તીવ્રતા સ્તર",
    mildSeverity: "સાધારણ / શરૂઆતની સ્થિતિ",
    moderateSeverity: "મધ્યમ વ્યવસ્થાપન",
    severeSeverity: "ગંભીર / સઘન સારવાર",
    notesPlaceholder: "અંગત પોષણ વિગતો અથવા તબીબી ટિપ્પણીઓ...",
    saveProfileBtn: "પ્રોફાઇલ સાચવો અને સિંક કરો",
    
    historyLogsTitle: "લોકલ ક્લિનિકલ ઓડિટ લોગ્સ",
    historyLogsDesc: "સ્કેન કરાયેલા અને તપાસેલા ખોરાકનો ઇતિહાસ જાણો.",
    clearHistoryBtn: "બધો હિસાબ સાફ કરો",
    noHistoryText: "હજી કોઈ ઓડિટ ઇતિહાસ સાચવેલો નથી.",
    scannedOn: "ઓડિટ થયા તારીખ:",
    
    loadingText: "પ્રોસેસ થઈ રહ્યું છે...",
    noRefinementNote: "આ શોધ સંપૂર્ણ લોકલ ડેટાબેઝ આધારિત છે. કોઈ પણ જાતની એઆઈ મિલાવટ નથી, ૧૦૦% સાચું."
  },
  "bn-IN": {
    appName: "NutriGuard ক্লিনিক্যাল",
    appSubtitle: "AI-মুক্ত ভারতীয় খাদ্য নিরাপত্তা স্ক্যানার",
    auditingIn: "নিরীক্ষা ভাষা:",
    switchUser: "ব্যবহারকারী পরিবর্তন",
    tabDashboard: "ক্লিনিক্যাল ড্যাশবোর্ড",
    tabScanSearch: "স্ক্যান ও অনুসন্ধান",
    tabMyProfile: "চিকিৎসা প্রোফাইল",
    tabHistoryLog: "নিরীক্ষা ইতিহাস",
    
    onboardWelcome: "ক্লিনিক্যাল প্রোফাইল নির্মাণ",
    onboardSubtitle: "খাদ্য সুরক্ষার নিয়ম তৈরি করতে আপনার রোগ ও অ্যালার্জির বিবরণ দিন",
    enterUsername: "আপনার সম্পূর্ণ নাম বা ক্লিনিক্যাল আইডি দিন:",
    onboardStart: "ক্লিনিক্যাল কনসোলে যান",
    onboardVoiceHelp: "অথবা, মাউথপিস ধরে আপনার রোগের বিবরণ দিন (যেমন \"আমার টাইপ ২ ডায়াবেটিস আছে\")।",
    onboardVoiceMute: "এই ব্রাউজারে ভয়েস রেকর্ডিং উপলব্ধ নয়। অনুগ্রহ করে লিখে দিন।",
    onboardVoiceSpeak: "ভয়েস রেকর্ডিং সক্রিয় আছে...",
    onboardAILoadingText: "যাচাই করা হচ্ছে...",
    choosePresetHeader: "অথবা নিচের ডেমো প্রোফাইলগুলোর যেকোনো একটি নির্বাচন করুন:",
    
    welcomeBack: "স্বাগতম",
    clinicalDashboard: "মেডিকেল অ্যাডভাইজারি বোর্ড",
    dashboardIntro: "ব্যক্তিগত স্বাস্থ্য তথ্যের ভিত্তিতে প্রক্রিয়াজাত ভারতীয় খাদ্যসমূহের সঠিক মূল্যায়ন।",
    statsSummary: "সাপ্তাহিক স্বাস্থ্য স্ক্যান সারাংশ",
    streak: "স্ক্যান ধারাবাহিকতা",
    scans: "মোট অডিট",
    triggers: "ঝুঁকি সতর্কবার্তা",
    warningsRisks: "সক্রিয় মেটাবলিক সতর্কবার্তা ফিল্টারসমূহ",
    noActiveConditions: "কোনো মেটাবলিক সতর্কবার্তা নিয়ম বা স্বাস্থ্য বিধিনিষেধ তৈরি করা নেই।",
    profileSetupNotice: "সতর্কীকরণ অ্যালার্ট সক্রিয় করতে আপনার প্রোফাইল আপডেট করুন।",
    viewDetails: "বিস্তারিত দেখুন",
    activeProfileTitle: "সক্রিয় মেটাবলিক প্রোফাইলিং ম্যাট্রিক্স",
    
    instantSearchTitle: "তাত্ক্ষণিক অনুসন্ধান ও স্ক্যানিং ইঞ্জিন",
    searchDesc: "লাইভ ক্যামেরা দিয়ে স্ক্যান করুন, বারকোড বা নাম লিখুন এবং গೂগলের মতো দ্রুত ফলাফলের অভিজ্ঞতা নিন।",
    searchPlaceholder: "প্যাকেজড খাদ্যের নাম লিখুন (যেমন Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "অনুসন্ধান",
    cameraScanBtn: "লাইভ বারকোড ক্যামেরা স্ক্যানার",
    voiceSearchBtn: "ভয়েস অনুসন্ধান কমান্ড",
    matchingResults: "মিলে যাওয়া পণ্যসমূহ",
    noMatchingProducts: "কোনো মিলে যাওয়া খাদ্য পণ্য পাওয়া যায়নি। আবার চেষ্টা করুন।",
    seededCatalogTitle: "ভারতীয় প্রক্রিয়াজাত খাদ্যের তালিকা",
    seededCatalogDesc: "স্ক্যান অনুকরণ করার জন্য যেকোনো পণ্যে ক্লিক করুন:",
    dragDropDesc: "বারকোড ছবি এখানে এনে ছাড়ুন",
    closeViewfinder: "ক্যামেরা বন্ধ করুন",
    liveViewfinderActive: "লাইভ ক্যামেরা স্ক্যানার চালু আছে",
    centerQrCode: "হলুদ ফ্রেমের মাঝখানে পণ্যের বারকোড বা কিউআর কোডটি রাখুন।",
    
    productDetailsTitle: "নিরীক্ষিত খাদ্য উপাদানসমূহ",
    ingredientsLabel: "ঘোষিত উপাদানের তালিকা",
    nutritionFactsLabel: "পুষ্টিমান বিবরণী (প্রতি ১০০ গ্রামে)",
    clinicalSafetyAuditLabel: "ক্লিনিক্যাল খাদ্য সুরক্ষা অডিট",
    energyLabel: "শক্তি (Energy)",
    fatLabel: "মোট চর্বি",
    satFatLabel: "স্যাচুরেটেড ফ্যাট",
    transFatLabel: "ট্রান্স ফ্যাট",
    carbsLabel: "মোট কার্বোহাইড্রেট",
    sugarsLabel: "মোট চিনি",
    addedSugarsLabel: "অতিরিক্ত চিনি",
    fiberLabel: "খাদ্য আঁশ (ফাইবার)",
    proteinLabel: "মোট প্রোটিন (Protein)",
    saltLabel: "লবণ",
    sodiumLabel: "সোডিয়াম",
    vegetarianLabel: "নিরামিষ (Vegetarian)",
    veganLabel: "ভেগান",
    nonVegetarianLabel: "আমিষ (Non-Veg)",
    brandLabel: "ব্র্যান্ড",
    categoryLabel: "বিভাগ",
    barcodeLabel: "বারকোড নম্বর",
    manufacturerLabel: "প্রস্তুতকারক",
    countryLabel: "প্রস্তুতকারী দেশ",
    
    safeVerdict: "খাওয়ার জন্য সম্পূর্ণ নিরাপদ",
    moderateVerdict: "পরিমিত খাবেন",
    avoidVerdict: "কঠোর সতর্কবার্তা: এড়িয়ে চলুন",
    safeSentence: "আপনার প্রোফাইল অনুযায়ী এই পণ্যটি নিরাপদ বলে মনে হচ্ছে।",
    moderateSentence: "আপনার শারীরিক সীমাবদ্ধতা অনুযায়ী পরিমিত পরিমাণে গ্রহণ করুন।",
    avoidSentence: "ক্ষতিকর উপাদানের উপস্থিতির কারণে এটি খাওয়া থেকে বিরত থাকুন।",
    
    verdictLabel: "সুরক্ষা সিদ্ধান্ত:",
    rulesExplanationLabel: "মেডিকেল নিয়ম সতর্কবার্তা ও ব্যাখ্যা:",
    flaggedIngredientsLabel: "চিহ্নিত ক্ষতিকর উপাদানসমূহ:",
    nutritionActionNotesLabel: "পুষ্টি বিষয়ন উপদেশ:",
    saferAlternativeLabel: "স্বাস্থ্যসম্মত নিরাপদ বিকল্প খাদ্য:",
    medicalConditionsHeadline: "যাচাইকৃত শারীরিক সমস্যাসমূহ:",
    
    profileFormTitle: "সক্রিয় শারীরিক প্রোফাইলিং",
    profileFormDesc: "সঠিক নিয়ম সতর্কতা পেতে শারীরিক অসুস্থতা, অ্যালার্জি এবং তীব্রতা যুক্ত করুন।",
    addConditionBtn: "প্রোফাইলে নতুন স্বাস্থ্য জটিলতা যুক্ত করুন",
    conditionSelectPlaceholder: "শারীরিক সমস্যা নির্বাচন করুন...",
    severityLabel: "তীব্রতার মাত্রা",
    mildSeverity: "সামান্য / প্রাথমিক অবস্থা",
    moderateSeverity: "মাঝারি ব্যবস্থাপনা",
    severeSeverity: "গুরুতর / নিবিড় যত্ন",
    notesPlaceholder: "ব্যক্তিগত পুষ্টি বিবরণ বা মেডিকেল নোট...",
    saveProfileBtn: "প্রোফাইল সংরক্ষণ ও সিঙ্ক করুন",
    
    historyLogsTitle: "স্থানীয় ক্লিনিক্যাল অডিট লগ",
    historyLogsDesc: "স্ক্যান করা খাদ্য এবং সেগুলোর ফলাফলের ইতিহাস পরীক্ষা করুন।",
    clearHistoryBtn: "সব লগ মুছে ফেলুন",
    noHistoryText: "এখনো কোনো অডিট লগ সংরক্ষণ করা হয়নি।",
    scannedOn: "অডিট করার তারিখ:",
    
    loadingText: "প্রক্রিয়াধীন...",
    noRefinementNote: "এই অনুসন্ধান সম্পূর্ণ স্থানীয় ডাটাবেজের তথ্যের ওপর ভিত্তি করে চলে। কোনো কৃত্রিম এআই নেই, ১০০% সত্য।"
  },
  "mr-IN": {
    appName: "NutriGuard क्लिनिकल",
    appSubtitle: "AI-मुक्त भारतीय खाद्य सुरक्षा स्कॅनिंग तंत्रज्ञान",
    auditingIn: "तपासणी भाषा:",
    switchUser: "वापरकर्ता बदला",
    tabDashboard: "क्लिनिकल डॅशबोर्ड",
    tabScanSearch: "स्कॅन आणि शोध",
    tabMyProfile: "वैद्यकीय प्रोफाईल",
    tabHistoryLog: "तपासणी इतिहास",
    
    onboardWelcome: "क्लिनिकल प्रोफाईल जोडणी",
    onboardSubtitle: "सुरक्षा फिल्टर तयार करण्यासाठी तुमच्या वैद्यकीय समस्या किंवा एलर्जीची माहिती भरा",
    enterUsername: "तुमचे पूर्ण नाव किंवा क्लिनिकल आयडी टाका:",
    onboardStart: "क्लिनिकल डॅशबोर्डवर जा",
    onboardVoiceHelp: "किंवा, मायक्रोफोन दाबून तुमची वैद्यकीय स्थिती सांगा (उदा: \"मला मधुमेह आहे\").",
    onboardVoiceMute: "या ब्राउझरमध्ये ऑडिओ रेकॉर्डिंग ब्लॉक केले आहे. कृपया स्वतः टाईप करा.",
    onboardVoiceSpeak: "व्हॉइस रेकॉर्डिंग सुरू आहे...",
    onboardAILoadingText: "तपासणी केली जात आहे...",
    choosePresetHeader: "किंवा यापैकी एखादी डेमो प्रोफाईल त्वरित लोड करा:",
    
    welcomeBack: "स्वागत आहे",
    clinicalDashboard: "वैद्यकीय सल्लागार बोर्ड",
    dashboardIntro: "तुमच्या वैयक्तिक आरोग्याच्या नोंदीवर आधारित भारतीय खाद्यपदार्थांचे अचूक मूल्यमापन.",
    statsSummary: "साप्ताहिक स्कॅनिंगचा अहवाल",
    streak: "स्कॅन सातत्य",
    scans: "एकूण तपासण्या",
    triggers: "धोका चेतावणी संकेत",
    warningsRisks: "सक्रिय वैद्यकीय चेतावणी फिल्टर",
    noActiveConditions: "कोणतेही शारीरिक चेतावणी फिल्टर लागू केलेले नाहीत.",
    profileSetupNotice: "सुरक्षा स्कॅनिंग सुरू करण्यासाठी तुमची प्रोफाईल अद्ययावत करा.",
    viewDetails: "तपशील तपासा",
    activeProfileTitle: "सक्रिय वैद्यकीय प्रोफाईल आलेख",
    
    instantSearchTitle: "त्वरित शोध आणि स्कॅनिंग इंजिन",
    searchDesc: "लाईव्ह कॅमेऱ्याने स्कॅन करा, बारकोड किंवा नाव टाईप करा, आणि गुगल सर्च प्रमाणेच झटपट निकाल मिळवा.",
    searchPlaceholder: "पदार्थाचे नाव प्रविष्ट करा (उदा. Maggi, Parle-G, Butter, Tata)...",
    searchBtn: "शोधा",
    cameraScanBtn: "लाईव्ह बारकोड कॅमेरा स्कॅनर",
    voiceSearchBtn: "व्हॉइस शोध कमांड",
    matchingResults: "जुळणारे पदार्थ सूची",
    noMatchingProducts: "जुळणारा कोणताही पॅकेज्ड खाद्यपदार्थ सापडला नाही. पुन्हा प्रयत्न करा.",
    seededCatalogTitle: "भारतीय पॅकबंद खाद्यपदार्थांची सूची",
    seededCatalogDesc: "स्कॅनचे परीक्षण करण्यासाठी कोणत्याही आयटमवर क्लिक करा:",
    dragDropDesc: "बारकोड चित्र येथे आणून सोडा",
    closeViewfinder: "कॅमेरा बंद करा",
    liveViewfinderActive: "लाईव्ह कॅमेरा स्कॅनर सक्रिय आहे",
    centerQrCode: "पिवळ्या चौकटीत उत्पादनाचा बारकोड किंवा क्यूआर कोड व्यवस्थित धरा.",
    
    productDetailsTitle: "तपासलेल्या अन्नाचा तपशील",
    ingredientsLabel: "घोषित घटक द्रव्ये सूची",
    nutritionFactsLabel: "क्लिनिकल पोषण मूल्ये (प्रति १०० ग्रॅम)",
    clinicalSafetyAuditLabel: "क्लिनिकल अन्न सुरक्षा ऑडिट",
    energyLabel: "ऊर्जा",
    fatLabel: "एकूण चरबी",
    satFatLabel: "सॅच्युरेटेड फॅट",
    transFatLabel: "ट्रान्स फॅट",
    carbsLabel: "एकूण कर्बोदके",
    sugarsLabel: "एकूण शर्करा",
    addedSugarsLabel: "अतिरिक्त साखर",
    fiberLabel: "फायबर (तंतूमय पदार्थ)",
    proteinLabel: "प्रथिने (Protein)",
    saltLabel: "मीठ",
    sodiumLabel: "सोडियम",
    vegetarianLabel: "शाकाहारी",
    veganLabel: "वेगन",
    nonVegetarianLabel: "मांसाहारी",
    brandLabel: "ब्रांड",
    categoryLabel: "वर्गवारी",
    barcodeLabel: "बारकोड क्रमांक",
    manufacturerLabel: "उत्पादक",
    countryLabel: "उत्पादक देश",
    
    safeVerdict: "खाण्यासाठी पूर्ण सुरक्षित",
    moderateVerdict: "मर्यादित प्रमाणात खावे",
    avoidVerdict: "कडक चेतावणी: टाळावे (परहेज)",
    safeSentence: "वैद्यकीय नियमांनुसार हे उत्पादन तुमच्यासाठी सुरक्षित आहे.",
    moderateSentence: "आरोग्य नियमांच्या मर्यादेत राहून कमी प्रमाणात सेवन करा.",
    avoidSentence: "अपायकारक घटकांमुळे या उत्पादनाचे सेवन करणे टाळा.",
    
    verdictLabel: "सुरक्षितता निष्कर्ष:",
    rulesExplanationLabel: "वैद्यकीय चेतावणी नियम आणि स्पष्टीकरण:",
    flaggedIngredientsLabel: "आढळलेले हानीकारक घटकपदार्थ:",
    nutritionActionNotesLabel: "पोषणविषयक सल्ला:",
    saferAlternativeLabel: "आरोग्यदायी पर्यायी खाद्यपदार्थ:",
    medicalConditionsHeadline: "तपासलेले शारीरिक आजार:",
    
    profileFormTitle: "सक्रिय शारीरिक प्रोफाईलिंग",
    profileFormDesc: "अचूक सूचना मिळवण्यासाठी तुमचे आजार, एलर्जी आणि त्यांची तीव्रता जोडा.",
    addConditionBtn: "प्रोफाईलमध्ये नवीन आजार जोडा",
    conditionSelectPlaceholder: "शारीरिक अडचण निवडा...",
    severityLabel: "तीव्रता पातळी",
    mildSeverity: "सौम्य / प्राथमिक अवस्था",
    moderateSeverity: "मध्यम व्यवस्थापन",
    severeSeverity: "तीव्र / अतिविशेष काळजी",
    notesPlaceholder: "वैयक्तिक पोषण तपशील किंवा वैद्यकीय नोंदी...",
    saveProfileBtn: "प्रोफाईल जतन आणि सिंक करा",
    
    historyLogsTitle: "स्थानिक क्लिनिकल ऑडिट लॉग्स",
    historyLogsDesc: "तपासलेल्या खाद्यपदार्थांच्या सुरक्षेचा आणि परिणामांचा इतिहास पहा.",
    clearHistoryBtn: "सर्व लॉग्स हटवा",
    noHistoryText: "अद्याप कोणताही तपासणी इतिहास जतन केलेला नाही.",
    scannedOn: "तपासणीची तारीख:",
    
    loadingText: "काम चालू आहे...",
    noRefinementNote: "हा शोध पूर्णतः स्थानिक डेटाबेसवर चालतो. कोणत्याही एआय फेरबदलाशिवाय, १००% अचूक अहवाल."
  }
};
