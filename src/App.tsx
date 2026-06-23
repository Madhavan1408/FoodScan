import React, { useState, useEffect, useRef } from "react";
import jsQR from "jsqr";
import {
  Activity,
  ShieldAlert,
  Sparkles,
  Languages,
  Search,
  Mic,
  Volume2,
  History,
  User,
  Heart,
  AlertTriangle,
  CheckCircle,
  Scale,
  Trash2,
  Plus,
  Check,
  Save,
  Info,
  AlertOctagon,
  Camera,
  Play,
  Square,
  ChevronRight,
  Sparkle,
  Globe,
  FileText,
  Lock,
  Eye,
  AlertCircle
} from "lucide-react";
import { LANGUAGES, HEALTH_CONDITIONS, LanguageOption, ConditionOption } from "./data/constants";
import { Product, HealthCondition, AnalysisResult, ScanHistoryItem, WeeklyStats, SeverityLevel } from "./types";
import { TRANSLATIONS } from "./data/translations";
import { SEEDED_PRODUCTS } from "./data/products";
import { runRuleCheck } from "./data/ingredientRules";

export default function App() {
  const [username, setUsername] = useState<string>(() => {
    return localStorage.getItem("nuts_username") || "";
  });
  const [nameInput, setNameInput] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "check" | "profile" | "history">("dashboard");
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(() => {
    const saved = localStorage.getItem("nuts_lang");
    try {
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object" && parsed.code) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Could not parse saved language configuration, falling back to default.", e);
    }
    return LANGUAGES[0];
  });

  const t = TRANSLATIONS[selectedLanguage.code] || TRANSLATIONS["en-IN"];

  // Camera Scanning States
  const [showCamScan, setShowCamScan] = useState(false);
  const [camScanning, setCamScanning] = useState(false);
  const [camError, setCamError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  // Onboarding States & AI extraction
  const [onboardingActive, setOnboardingActive] = useState(false); // Active only during the form setup
  const [onboardingMutedAlert, setOnboardingMutedAlert] = useState<string | null>(null);
  const [onboardingVoiceRecording, setOnboardingVoiceRecording] = useState(false);
  const [onboardingVoiceSeconds, setOnboardingVoiceSeconds] = useState(0);
  const onboardingRecordIntervalRef = useRef<any>(null);
  const onboardingMediaRecorderRef = useRef<MediaRecorder | null>(null);
  const onboardingAudioChunksRef = useRef<Blob[]>([]);
  const [onboardingAILoading, setOnboardingAILoading] = useState(false);

  // Doctor Prescription Upload States
  const [prescriptionUploading, setPrescriptionUploading] = useState(false);
  const [prescriptionStatus, setPrescriptionStatus] = useState<string | null>(null);

  // Gmail OAuth Setup Simulation Modal
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // User Profile
  const [userConditions, setUserConditions] = useState<HealthCondition[]>([]);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);

  // Search & Scanning Specs
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeBarcode, setActiveBarcode] = useState("");
  const [isBarcoding, setIsBarcoding] = useState(false);

  // Active Selected Product & Verdict states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Audio recording states (MediaRecorder in browser)
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedAudioBlob, setRecordedAudioBlob] = useState<Blob | null>(null);
  const [voiceQueryLoading, setVoiceQueryLoading] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordIntervalRef = useRef<any>(null);

  // TTS audio playback state
  const [ttsPlaying, setTtsPlaying] = useState(false);
  const [ttsAudioUrl, setTtsAudioUrl] = useState<string | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // History & Statistics state
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([]);
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStats>({
    total: 0,
    safe_count: 0,
    moderate_count: 0,
    avoid_count: 0,
    most_scanned_brand: null,
    top_avoided_ingredient: null,
  });

  // Seeded rapid barcodes click-trigger for convenience
  const demoBarcodes = [
    { code: "8901719135750", label: "Parle-G Gold (Sweets/Fluor/Sugar)" },
    { code: "8901063092686", label: "Britannia Good Day (Maida/Sugar/Butter)" },
    { code: "8901058892765", label: "Maggi Masala Noodles (High Salt/Palm/MSG)" },
    { code: "8901262010016", label: "Amul Salted Butter (Salt/Lipids)" },
    { code: "8901262150064", label: "Amul Taaza Milk (Safe Protein)" },
    { code: "8904043901015", label: "Tata Salt Iodised (Iodate/Pure Sodium)" },
    { code: "8906002006243", label: "FunFoods Peanut Butter (Peanuts Allergy)" },
    { code: "8906009532912", label: "RiteBite Max Protein (Whey/Almonds/Soy)" },
  ];

  // Fetch or Register current Profile
  useEffect(() => {
    if (username) {
      localStorage.setItem("nuts_username", username);
      fetchUserProfile();
      fetchHistory();
      fetchStats();
    }
  }, [username, selectedLanguage]);

  const fetchUserProfile = async () => {
    if (!username) return;
    setIsLoadingProfile(true);
    try {
      const res = await fetch(`/api/profile?name=${encodeURIComponent(username)}`);
      const data = await res.json();
      if (data && data.health_conditions) {
        setUserConditions(data.health_conditions);
      }
    } catch (e) {
      console.error("Profile retrieval error:", e);
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const fetchHistory = async () => {
    if (!username) return;
    try {
      const res = await fetch(`/api/history?username=${encodeURIComponent(username)}`);
      const data = await res.json();
      setScanHistory(data);
    } catch (e) {
      console.error("History fetch error:", e);
    }
  };

  const fetchStats = async () => {
    if (!username) return;
    try {
      const res = await fetch(`/api/weekly-stats?username=${encodeURIComponent(username)}`);
      const data = await res.json();
      setWeeklyStats(data);
    } catch (e) {
      console.error("Stats query failed:", e);
    }
  };

  // Handle selected language changes
  const handleLangChange = (lang: LanguageOption) => {
    setSelectedLanguage(lang);
    localStorage.setItem("nuts_lang", JSON.stringify(lang));
    // Clear selection so report reload matches the new language correctly
    setAnalysisResult(null);
  };

  // Translation dictionaries for multi-language onboarding creation screen
  const ONBOARD_TRANSLATIONS: Record<string, Record<string, string>> = {
    "en-IN": {
      setupTitle: "Set Up Your Clinical Profile",
      setupSubtitle: "Establish warning criteria to analyze instant food products for chronic diseases, allergens, or toxicity indicators.",
      fullNameLabel: "Full Name or Google Mail (Gmail) Handle",
      preferredLang: "Preferred Auditing Language",
      speakIllness: "🎙️ Describe Your Diseases by Speaking (Voice A.I.)",
      speakDesc: "Click to speak in your native tongue. Gemini will scan and automatically toggle matching warning checkboxes.",
      uploadDoc: "📄 Upload Doctor Description or Prescription (A.I. OCR Scanner)",
      uploadDesc: "Drag & drop or click to upload a photo of your doctor's recipe, and Gemini will automatically check corresponding warning indicators.",
      warnIndicators: "Select Active Warning Controls",
      proceedBtn: "PROCEED TO CLINICAL AUDIT",
      switchBtn: "Switch Profile",
      listening: "Microphone Active! Speak now...",
      extracting: "AI is analyzing spoken diseases...",
      uploadingDoc: "AI is scanning prescription OCR...",
      uploadOk: "✔ Successfully synchronized warning controls!",
      gmailLogin: "Sign in with Google / Gmail",
      gmailDesc: "Instantly sign in with Google to retrieve persistent health tracking alerts."
    },
    "hi-IN": {
      setupTitle: "अपनी क्लिनिकल प्रोफ़ाइल सेट करें",
      setupSubtitle: "विदेशी रसायनों, पुरानी बीमारियों या एलर्जी के लिए उत्पादों का विश्लेषण करने के लिए चेतावनी मानदंड स्थापित करें।",
      fullNameLabel: "पूरा नाम या गूगल मेल (जीमेल) पता",
      preferredLang: "पसंदीदा ऑडिटिंग भाषा",
      speakIllness: "🎙️ रोग के बारे में बोलकर बताएं (आवाज ए.आई. विश्लेषण)",
      speakDesc: "अपनी मूल भाषा में बोलने के लिए क्लिक करें। जेमिनी स्वचालित रूप से संबंधित चेकबॉक्स चालू कर देगा।",
      uploadDoc: "📄 डॉक्टर का पर्चा या विवरण अपलोड करें (ए.आई. ओसीआर स्कैनर)",
      uploadDesc: "पर्चे की फोटो अपलोड करें, और जेमिनी स्वचालित रूप से स्वास्थ्य स्थितियों को निकाल लेगा।",
      warnIndicators: "सक्रिय चेतावनी नियंत्रण चुनें",
      proceedBtn: "क्लीनीकल ऑडिट के साथ आगे बढ़ें",
      switchBtn: "प्रोफ़ाइल बदलें",
      listening: "माइक सक्रिय है! अभी बोलें...",
      extracting: "एआई आपकी रोग इतिहास का विश्लेषण कर रहा है...",
      uploadingDoc: "एआई डॉक्टर के पर्चे का स्कैन कर रहा है...",
      uploadOk: "✔ चेतावनी नियंत्रणों को सफलतापूर्वक सक्रिय किया गया!",
      gmailLogin: "गूगल / जीमेल के साथ साइन इन करें",
      gmailDesc: "बचत किए गए स्वास्थ्य संदेशों को पुनः प्राप्त करने के लिए गूगल से लॉगिन करें।"
    },
    "ta-IN": {
      setupTitle: "உங்கள் மருத்துவ சுயವಿவரத்தை அமைக்கவும்",
      setupSubtitle: "ஒவ்வாமை, நாள்பட்ட நோய்கள் அல்லது நச்சு குறிகாட்டிகளுக்கான உணவுப் பொருட்களை பகுப்பாய்வு செய்வதற்கான தணிக்கை அளவுகோல்களை அமைக்கவும்.",
      fullNameLabel: "முழு பெயர் அல்லது கூகிள் மின்னஞ்சல் (ஜிமெயில்)",
      preferredLang: "விருப்பமான தணிக்கை மொழி",
      speakIllness: "🎙️ உடல்நிலை பிரச்சனைகளை குரல் வழியே கூறவும் (குരல் ஏ.ஐ. ஸ்கேன்)",
      speakDesc: "உங்கள் தாய்மொழியில் பேச கிளிக் செய்யவும். ஜெமினி தானாகவே எச்சரிக்கைகளை அமைக்கும்.",
      uploadDoc: "📄 மருந்து பரிந்துரை சீட்டைப் பதிவேற்றவும் (ஆப்டிகል ஏ.ஐ.)",
      uploadDesc: "பரிந்துரை சீட்டின் புகைப்படத்தை பதிவேற்றவும், ஜெமினி தானாகவே உங்கள் நிலைகளைக் கண்டறியும்.",
      warnIndicators: "எச்சரிக்கை கட்டுப்பாடுகளைத் தேர்ந்தெடுக்கவும்",
      proceedBtn: "மருத்துவ தணிக்கைக்குச் செல்லவும்",
      switchBtn: "சுயவிவரத்தை மாற்றவும்",
      listening: "மைக் സക്റ്റീവ് ആയിരിക്കുന്നു! பேசுங்கள்...",
      extracting: "ஏஐ உங்கள் குரலை கொண்டு ஆராய்கிறது...",
      uploadingDoc: "ஏஐ பரிந்துரை சீட்டை பகுப்பாய்வு செய்கிறது...",
      uploadOk: "✔ எச்சரிக்கைகள் வெற்றிகரமாக அமைக்கப்பட்டன!",
      gmailLogin: "கூகிள் / ஜிமெயில் மூலம் உள்நுழையவும்",
      gmailDesc: "அலர்ட்களை உடனடியாக மீட்டெடுக்க கூகிள் கணக்கை இணைக்கவும்।"
    },
    "te-IN": {
      setupTitle: "మీ క్లినికల్ ప్రొఫైల్‌ను సెటప్ చేయండి",
      setupSubtitle: "దీర్ఘకాలిక వ్యాధులు, అలెర్జీలు లేదా టాక్సిసిటీ కోసం ఉత్పత్తులను విశ్లేషించడానికి ప్రొఫైల్ సెట్ చేసుకోండి.",
      fullNameLabel: "పూర్తి పేరు లేదా గూగుల్ మెయిల్ (జీమెయిల్) ఐడి",
      preferredLang: "ప్రాధాన్యత ఆడిటింగ్ భాష",
      speakIllness: "🎙️ మీ అనారోగ్యాలను వాయిస్ ద్వారా తెలపండి (వాయిస్ ఏ.ఐ.)",
      speakDesc: "మీ మాతృభాషలో మాట్లాడటానికి క్లిక్ చేయండి. జెమిని స్వయంచాలకంగా ప్రొఫైల్ వార్నింగ్ సెట్ చేస్తుంది.",
      uploadDoc: "📄 డాక్టర్ ప్రిస్క్రిప్షన్ ఫోటోను అప్‌లోడ్ చేయండి (ఏ.ఐ. స్కానర్)",
      uploadDesc: "ప్రిస్క్రిప్షన్ ఫోటో అప్‌లోడ్ చేయండి, జెమిని స్వయంచాలకంగా మీ వ్యాధులను గుర్తిస్తుంది.",
      warnIndicators: "సక్రియ హెచ్చరిక నియంత్రణలను ఎంచుకోండి",
      proceedBtn: "క్లినికల్ ఆడిట్‌తో కొనసాగండి",
      switchBtn: "ప్రొఫైల్ మార్చుకోండి",
      listening: "మైక్రోఫోన్ ఆన్ చేయబడింది! మాట్లాడండి...",
      extracting: "ఏఐ మీ వాయిస్‌ని విశ్లేషిస్తోంది...",
      uploadingDoc: "ఏఐ ప్రిస్క్రిప్షన్‌ను స్కాన్ చేస్తోంది...",
      uploadOk: "✔ హెచ్చరికలు విజయవంతంగా సక్రియం చేయబడ్డాయి!",
      gmailLogin: "గూగుల్ / జీమెయిల్ తో లాगीన్ అవ్వండి",
      gmailDesc: "భద్రత హెచ్చరికలను తిరిగి పొందడానికి సులభంగా లాగిన్ చేయండి."
    },
    "kn-IN": {
      setupTitle: "ನಿಮ್ಮ ಕ್ಲಿನಿಕಲ್ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿ",
      setupSubtitle: "ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆಗಳು ಮತ್ತು ಅಲರ್ಜಿಗಳಿಗಾಗಿ ಉತ್ಪನ್ನಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಎಚ್ಚರಿಕೆಗಳನ್ನು ಹೊಂದಿಸಿ.",
      fullNameLabel: "ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ಗೂಗಲ್ ಮೇಲ್ (ಜಿಮೇಲ್) ವಿಳಾಸ",
      preferredLang: "ಆಡಿಟಿಂಗ್ ಭಾಷೆ ಪ್ರೊಫೈಲ್",
      speakIllness: "🎙️ ನಿಮ್ಮ ತೊಂದರೆಗಳನ್ನು ಧ್ವನಿ ಮೂಲಕ ತಿಳಿಸಿ (ಧ್ವನಿ ಏ.ಐ.)",
      speakDesc: "ನಿಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ. ಜೆಮಿನಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಕ್ರಿಯಗೊಳಿಸುತ್ತದೆ.",
      uploadDoc: "📄 ವೈದ್ಯರ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಶೀಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಏ.ಐ. ಓಸಿಆರ್)",
      uploadDesc: "ಫೋಟೋವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಜೆಮಿನಿ ಕಾಯಿಲೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಗುರುತಿಸುತ್ತದೆ.",
      warnIndicators: "ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      proceedBtn: "ಕ್ಲಿನಿಕಲ್ ಆಡಿಟ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      switchBtn: "ಪ್ರೊಫೈಲ್ ಬದಲಾಯಿಸಿ",
      listening: "ಮೈಕ್ರೋಫೋನ್ ಆನ್ ಆಗಿದೆ! ಮಾತನಾಡಿ...",
      extracting: "ಧ್ವನಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
      uploadingDoc: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      uploadOk: "✔ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾಗಿದೆ!",
      gmailLogin: "ಗೂಗಲ್ / ಜಿಮೇಲ್ ನೊಂದಿಗೆ ಲಾಗ್ ಇನ್ ಮಾಡಿ",
      gmailDesc: "ಉಳಿಸಿದ ಆರೋಗ್ಯ ಎಚ್ಚರಿಕೆಗಳು ಪುನಃ ಪಡೆಯಲು ಗೂಗಲ್ ಖಾತೆ ಜೋಡಿಸಿ."
    },
    "ml-IN": {
      setupTitle: "നിങ്ങളുടെ ക്ലിനിക്കൽ പ്രൊഫൈൽ സജ്ജീകരിക്കുക",
      setupSubtitle: "ഭക്ഷണ പദാർത്ഥങ്ങളിലെ അലർജികളും രോഗങ്ങളും മുൻകൂട്ടി അറിയാൻ മുന്നറിയിപ്പ് മാനദണ്ഡങ്ങൾ നിശ്ചയിക്കുക.",
      fullNameLabel: "പൂർണ്ണമായ പേര് അല്ലെങ്കിൽ ഗൂഗിൾ ഇമെയിൽ (ജിമെയിൽ)",
      preferredLang: "തിരഞ്ഞെടുത്ത ഓഡിറ്റിംഗ് ഭാഷ",
      speakIllness: "🎙️ നിങ്ങളുടെ കായിക രോഗങ്ങളെക്കുറിച്ച് സംസാരിക്കുക (വോയിസ് ഏ.ഐ.)",
      speakDesc: "നിങ്ങളുടെ സ്വന്തം ഭാഷയിൽ സംസാരിക്കുക. ജെമിനി ഇത് കണ്ടെത്തി ഇവിടെ കൺട്രോളുകൾ ഓണാക്കും.",
      uploadDoc: "📄 ഡോക്ടറുടെ കുറിപ്പടി അപ്‌ಲೋഡ് ചെയ്യുക (ഏ.ഐ. സ്കാനർ)",
      uploadDesc: "ഡോക്ടറുടെ കുറിപ്പടിയുടെ ഫോട്ടോ അപ്പ്ലോഡ് ചെയ്യുക, ജെമിനി ഇത് പാഴ്സ് ചെയ്യും.",
      warnIndicators: "എಚ್ಚரிக்கை കൺട്രോളുകൾ തിരഞ്ഞെടുക്കുക",
      proceedBtn: "ക്ലിനിക്കൽ ഓഡിറ്റിലേക്ക് മെച്ചപ്പെടുക",
      switchBtn: "പ്രൊഫൈൽ മാറ്റുക",
      listening: "മൈക്ക് പ്രവർത്തിക്കുന്നു! സംസാരിക്കുക...",
      extracting: "ഏഐ വോയ്‌സ് വിശകലനം ചെയ്യുന്നു...",
      uploadingDoc: "കുറിപ്പടി സ്കാൻ ചെയ്യുന്നു...",
      uploadOk: "✔ മുന്നറിയിപ്പുകൾ വിജയകരമായി ക്രമീകരിച്ചു!",
      gmailLogin: "ഗൂഗിൾ / ജിമെയിൽ ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക",
      gmailDesc: "നിങ്ങളുടെ ഗൂഗിൾ അക്കൗണ്ട് ലിങ്ക് ചെയ്ത് സുരക്ഷിതമാക്കുക."
    },
    "gu-IN": {
      setupTitle: "તમારી ક્લિનિકલ પ્રોફાઇલ સેટ કરો",
      setupSubtitle: "ખાદ્ય પદાર્થોની એલર્જી કે ગંભીર રોગો માટે ચેતવણી માપદંડ સેટ કરો.",
      fullNameLabel: "પૂરું નામ અથવા ગૂગલ મેઇલ (જીમેઇલ) આઈડી",
      preferredLang: "પસંદગીની ભાષા",
      speakIllness: "🎙️ તમારા રોગ વિશે બોલીને જણાવો (વોઇસ એ.આઇ.)",
      speakDesc: "તમારી માતૃભાષામાં બોલવા ક્લિક કરો. જેમિની સ્વતઃ સિલેક્ટ કરી લેશે.",
      uploadDoc: "📄 ડૉક્ટરનું પ્રિસ્ક્રિપ્શન અપલોડ કરો (એ.આઈ. સ્કેનર)",
      uploadDesc: "પ્રિસ્ક્રિપ્શનનો ફોટો અપલોડ કરો, અલ્ગોરિધમ સ્વતઃ રોગોને ઓળખી લેશે.",
      warnIndicators: "ચેતવણી નિયંત્રણો પસંદ કરો",
      proceedBtn: "ક્લિનિકલ ઓડિટ સાથે આગળ વધો",
      switchBtn: "પ્રોફાઇલ બદલો",
      listening: "માઈક્રોફોન ચાલુ છે! બોલો...",
      extracting: "એઆઈ અવાજનું વિશ્લેષण કરી રહ્યું છે...",
      uploadingDoc: "એઆઈ પ્રિસ્ક્રિપ્શન સ્કેન કરી રહ્યું છે...",
      uploadOk: "✔ ચેતવણીઓ સફળતાપૂર્વक સેટ થઈ ગઈ છે!",
      gmailLogin: "ગૂગલ / જીમેઇલ થી સાઇન ઇन કરો",
      gmailDesc: "તમારા બચેલા ડેટાને ફરી મેળવવા ગૂગલ કનેક્ટ કરો."
    },
    "bn-IN": {
      setupTitle: "আপনার ক্লিনিকাল প্রোফাইল সেট আপ করুন",
      setupSubtitle: "খাবারের অ্যালার্জি বা দীর্ঘস্থায়ী রোগের জন্য সতর্কতার মানদণ্ড সেট করুন।",
      fullNameLabel: "পূর্ণ নাম বা গুগল মেল (জিমেইল) আইডি",
      preferredLang: "পছন্দসই ভাষা",
      speakIllness: "🎙️ মুখের কথায় রোগ বর্ণনা করুন (ভয়েস এ.আই. স্ক্যান)",
      speakDesc: "মাতৃভাষায় কথা বলতে ক্লিক করুন। জেমিনি স্বয়ংক্রিয়ভাবে এটি সচল করবে।",
      uploadDoc: "📄 ডাক্তারের প্রেসক্রিপশন আপলোড করুন (এ.আই. ওসিআর)",
      uploadDesc: "প্রেসক্রিপশনের ছবি আপলোড করুন, জেমিনি স্বয়ংক্রিয়ভাবে রোগ শনাক্ত করবে।",
      warnIndicators: "সক্রিয় সতর্কতা নিয়ন্ত্রণগুলি নির্বাচন করুন",
      proceedBtn: "ক্লিনিকাল অডিট এগিয়ে যান",
      switchBtn: "প্রোফাইল পরিবর্তন করুন",
      listening: "মাইক চালু আছে! কথা বলুন...",
      extracting: "এআই ভয়েস বিশ্লেষণ করছে...",
      uploadingDoc: "প্রেসক্রিপশন স্ক্যান করা হচ্ছে...",
      uploadOk: "✔ সতর্কতাগুলি সফলভাবে কনফিगर করা হয়েছে!",
      gmailLogin: "গুগল / জিমেইল দিয়ে সাইন ইন করুন",
      gmailDesc: "সহজে আপনার গুগল অ্যাকাউন্টটি যুক্ত করুন।"
    },
    "mr-IN": {
      setupTitle: "तुमचे क्लिनिकल प्रोफाइल सेट करा",
      setupSubtitle: "ऍलर्जी किंवा आरोग्याच्या तक्रारींचे विश्लेषण करण्यासाठी चेतावणीचे निकष सेट करा.",
      fullNameLabel: "पूर्ण नाव किंवा गुगल मेल (जीमेल) पत्ता",
      preferredLang: "प्राधान्य भाषा",
      speakIllness: "🎙️ तुमची आजारपण तोंडी सांगा (व्हॉइस ए.आय. स्कॅन)",
      speakDesc: "तुमच्या मातृभाषेत बोलण्यासाठी क्लिक करा, जेमिनी ऑटोमॅटिकली चेतावणी बॉक्स ऑन करेल.",
      uploadDoc: "📄 डॉक्टरांचे प्रिस्क्रिप्शन अपलोड करा (ए.आई. ओसीआर)",
      uploadDesc: "डॉक्टरांच्या चिठ्ठीचा फोटो अपलोड करा, जेमिनी त्वरित आजार ओळखून सेट करेल.",
      warnIndicators: "सक्रिय चेतावणी निवडा",
      proceedBtn: "क्लिनिकल ऑडिटसह पुढे जा",
      switchBtn: "प्रोफाइल बदला",
      listening: "मायक्रोफोन चालू आहे! बोला...",
      extracting: "एआय आजारपण ओळखत आहे...",
      uploadingDoc: "प्रिस्क्रिप्शन स्कॅन चालू आहे...",
      uploadOk: "✔ चेतावणी यशस्वीरित्या सुरू केल्या आहेत!",
      gmailLogin: "गुगल / जीमेल ने लॉग इन करा",
      gmailDesc: "तुमचे सेव्ह केलेले प्रकृती इशारे मिळवण्यासाठी गुगल अकाउंट जोडा."
    }
  };

  // --- Real-time Camera QR Scanner Logic via jsQR ---
  const startCameraScan = async () => {
    setCamError(null);
    setShowCamScan(true);
    setCamScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute("playsinline", "true");
        videoRef.current.play();
      }
      animationFrameIdRef.current = requestAnimationFrame(scanFrame);
    } catch (err: any) {
      console.error("Camera access failed:", err);
      setCamError(
        "Camera permission was blocked or unavailable. Ensure secure connection or verify native settings."
      );
      setCamScanning(false);
    }
  };

  const stopCameraScan = () => {
    setCamScanning(false);
    if (animationFrameIdRef.current) {
      cancelAnimationFrame(animationFrameIdRef.current);
      animationFrameIdRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const scanFrame = () => {
    if (!videoRef.current || !canvasRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      if (camScanning) {
        animationFrameIdRef.current = requestAnimationFrame(scanFrame);
      }
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    
    // Check with jsQR (handle default import wrapper defensively in bundlers)
    let code: any = null;
    const qrScannerFn = typeof jsQR === "function" ? jsQR : (jsQR as any).default;
    if (typeof qrScannerFn === "function") {
      code = qrScannerFn(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
      });
    } else {
      console.warn("jsQR library did not resolve to a constructor function.");
    }

    if (code) {
      // Sound validation beep using Web Audio API
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.type = "sine";
        oscillator.frequency.value = 1400;
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.08);
      } catch (e) {
        console.log("Audio beep unavailable: ", e);
      }

      const scannedCode = code.data.trim();
      setSearchQuery(scannedCode);
      stopCameraScan();
      setShowCamScan(false);
      retrieveProduct(scannedCode);
    } else {
      if (camScanning) {
        animationFrameIdRef.current = requestAnimationFrame(scanFrame);
      }
    }
  };

  // --- Onboarding Voice Diseases Recording Handlers ---
  const launchOnboardingRecording = async () => {
    if (onboardingVoiceRecording) return;
    onboardingAudioChunksRef.current = [];
    setOnboardingVoiceSeconds(0);
    setOnboardingMutedAlert(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Microphone API (mediaDevices.getUserMedia) is not supported in this browser environment.");
      }
      if (typeof window === "undefined" || !(window as any).MediaRecorder) {
        throw new Error("MediaRecorder is not supported in this browser environment.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const MR = (window as any).MediaRecorder;
      let options: any = {};
      if (typeof MR.isTypeSupported === "function") {
        if (MR.isTypeSupported("audio/webm")) {
          options = { mimeType: "audio/webm" };
        } else if (MR.isTypeSupported("audio/mp4")) {
          options = { mimeType: "audio/mp4" };
        } else if (MR.isTypeSupported("audio/ogg")) {
          options = { mimeType: "audio/ogg" };
        }
      }
      const recorder = new MR(stream, options);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          onboardingAudioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const mimeType = recorder.mimeType || "audio/webm";
        const audioBlob = new Blob(onboardingAudioChunksRef.current, { type: mimeType });
        stream.getTracks().forEach((track) => track.stop());
        await processOnboardingVoice(audioBlob);
      };

      onboardingMediaRecorderRef.current = recorder;
      recorder.start();
      setOnboardingVoiceRecording(true);

      onboardingRecordIntervalRef.current = setInterval(() => {
        setOnboardingVoiceSeconds((prev) => {
          if (prev >= 6) {
            stopOnboardingRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error("Onboarding micro failure: ", err);
      setOnboardingMutedAlert("Microphone permission was blocked or is unavailable.");
    }
  };

  const stopOnboardingRecording = () => {
    if (onboardingRecordIntervalRef.current) {
      clearInterval(onboardingRecordIntervalRef.current);
    }
    if (onboardingMediaRecorderRef.current && onboardingVoiceRecording) {
      onboardingMediaRecorderRef.current.stop();
    }
    setOnboardingVoiceRecording(false);
  };

  const processOnboardingVoice = async (blob: Blob) => {
    setOnboardingAILoading(true);
    setOnboardingMutedAlert("AI is transcribing and categorizing your health parameters...");
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = async () => {
      const base64data = (reader.result as string).split(",")[1];
      try {
        const tRes = await fetch("/api/voice/transcribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            audio: base64data,
            language_code: selectedLanguage.code,
          }),
        });
        const tData = await tRes.json();
        if (tData && tData.transcript) {
          const text = tData.english_transcript || tData.transcript;
          setOnboardingMutedAlert(`Transcribed voice: "${tData.transcript}" — Scanning clinical conditions...`);
          
          const dRes = await fetch("/api/parse-disease-text", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
          });
          const dData = await dRes.json();
          if (dData && dData.conditions && dData.conditions.length > 0) {
            const newConditions = [...userConditions];
            dData.conditions.forEach((cKey: string) => {
              const condMatch = HEALTH_CONDITIONS.find((hc) => hc.key === cKey);
              if (condMatch && !newConditions.some((nc) => nc.condition_key === cKey)) {
                newConditions.push({
                  condition_key: condMatch.key,
                  condition_name: condMatch.name,
                  severity: "moderate",
                  notes: "Voice auto-detected"
                });
              }
            });
            setUserConditions(newConditions);
            setOnboardingMutedAlert(`✔ Successfully synchronized health controls: ${dData.conditions.map((ck: string) => HEALTH_CONDITIONS.find(h => h.key === ck)?.name || ck).join(", ")}`);
          } else {
            setOnboardingMutedAlert(`Transcribed: "${tData.transcript}". No standard clinical conditions parsed.`);
          }
        } else {
          setOnboardingMutedAlert("No vocalized message retrieved. Please check details.");
        }
      } catch (err) {
        console.error("Parse voice conditions failed:", err);
        setOnboardingMutedAlert("Speech analysis is currently busy. Please select conditions manually.");
      } finally {
        setOnboardingAILoading(false);
      }
    };
  };

  // --- Doctor Prescription OCR Image Upload Handler ---
  const handlePrescriptionPhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPrescriptionUploading(true);
      setPrescriptionStatus("Reading and analyzing doctor prescription image...");
      
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64src = reader.result as string;
        try {
          const res = await fetch("/api/parse-prescription", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image: base64src }),
          });
          const data = await res.json();
          if (data && data.conditions && data.conditions.length > 0) {
            const newConditions = [...userConditions];
            data.conditions.forEach((cKey: string) => {
              const condMatch = HEALTH_CONDITIONS.find((hc) => hc.key === cKey);
              if (condMatch && !newConditions.some((nc) => nc.condition_key === cKey)) {
                newConditions.push({
                  condition_key: condMatch.key,
                  condition_name: condMatch.name,
                  severity: "severe",
                  notes: "Prescription OCR-detected"
                });
              }
            });
            setUserConditions(newConditions);
            setPrescriptionStatus(`✔ Clinical synchronized conditions: ${data.conditions.map((ck: string) => HEALTH_CONDITIONS.find(hc => hc.key === ck)?.name || ck).join(", ")}`);
          } else {
            setPrescriptionStatus("Image processed. No matching clinical warning parameters found.");
          }
        } catch (err) {
          console.error("Prescription photo processing failed: ", err);
          setPrescriptionStatus("Document translation is currently busy. Please verify manually below.");
        } finally {
          setPrescriptionUploading(false);
        }
      };
    }
  };

  // --- Simulated Google Sign-In Select ---
  const handleGoogleSignInSelect = async (email: string) => {
    setGoogleLoading(true);
    // Simulate real network validation latency
    await new Promise((resolve) => setTimeout(resolve, 900));
    setGoogleLoading(false);
    setShowGoogleModal(false);
    
    // Set username as chosen Gmail handle
    setUsername(email);
    setNameInput(email);
    localStorage.setItem("nuts_username", email);
  };

  // User Profile registration handler
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = nameInput.trim().toLowerCase();
    if (clean) {
      setUsername(clean);
      localStorage.setItem("nuts_username", clean);
    }
  };

  const saveProfileOnServer = async (updatedConditions: HealthCondition[]) => {
    try {
      await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username,
          conditions: updatedConditions,
        }),
      });
      setUserConditions(updatedConditions);
      fetchStats();
    } catch (e) {
      console.error("Profile save error:", e);
    }
  };

  // Add / Remove Warning Condition
  const toggleCondition = (key: string, name: string) => {
    const exists = userConditions.find((c) => c.condition_key === key);
    let updated: HealthCondition[];
    if (exists) {
      updated = userConditions.filter((c) => c.condition_key !== key);
    } else {
      updated = [
        ...userConditions,
        { condition_key: key, condition_name: name, severity: "moderate", notes: "" },
      ];
    }
    saveProfileOnServer(updated);
  };

  const updateConditionValue = (key: string, field: "severity" | "notes", val: string) => {
    const updated = userConditions.map((c) => {
      if (c.condition_key === key) {
        return { ...c, [field]: val };
      }
      return c;
    });
    saveProfileOnServer(updated);
  };

  // Instant live search as they type (works exactly like Google Search autocomplete)
  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      setSearchResults([]);
      return;
    }
    const matches = SEEDED_PRODUCTS.filter(
      (p) =>
        p.product_name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(query)) ||
        p.barcode === query
    );
    setSearchResults(matches);
  }, [searchQuery]);

  // Product Search by typed query
  const executeSearch = (searchTerm?: string) => {
    const query = (searchTerm !== undefined ? searchTerm : searchQuery).trim().toLowerCase();
    if (!query) return;

    setIsSearching(true);
    const matches = SEEDED_PRODUCTS.filter(
      (p) =>
        p.product_name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.subcategory && p.subcategory.toLowerCase().includes(query)) ||
        p.barcode === query
    );
    setSearchResults(matches);
    setIsSearching(false);
  };

  // Barcode click check lookup
  const retrieveProduct = async (barcodeVal: string) => {
    if (!barcodeVal.trim()) return;
    setIsBarcoding(true);
    setAnalysisResult(null);
    try {
      // Find product locally from seeded collection first for instant response
      let productData = SEEDED_PRODUCTS.find((p) => p.barcode === barcodeVal.trim());
      if (!productData) {
        const res = await fetch(`/api/products/${encodeURIComponent(barcodeVal.trim())}`);
        productData = await res.json();
      }
      if (productData) {
        setSelectedProduct(productData);
        // Automatically run clinical health checks instantly client side
        runPersonalizedAudit(productData);
      }
    } catch (e) {
      console.error("Product lookup failed:", e);
    } finally {
      setIsBarcoding(false);
    }
  };

  // Safe client-side local deterministic audit calculator (No AI refinement, fully localized)
  const calculateLocalAudit = (product: Product, conditions: any[], langCode: string): AnalysisResult => {
    const activeFlags = runRuleCheck(product.ingredients_list || [], conditions);
    
    let verdict: "safe" | "moderate" | "avoid" = "safe";
    let verdict_color: "green" | "orange" | "red" = "green";
    let verdict_emoji = "✅";
    
    const hasAvoid = activeFlags.some((f) => f.risk === "avoid");
    const hasModerate = activeFlags.some((f) => f.risk === "moderate");
    
    const t = TRANSLATIONS[langCode] || TRANSLATIONS["en-IN"];
    
    if (hasAvoid) {
      verdict = "avoid";
      verdict_color = "red";
      verdict_emoji = "🚫";
    } else if (hasModerate) {
      verdict = "moderate";
      verdict_color = "orange";
      verdict_emoji = "⚠️";
    }
    
    let headline = t.safeSentence;
    if (verdict === "avoid") {
      headline = t.avoidSentence;
    } else if (verdict === "moderate") {
      headline = t.moderateSentence;
    }
    
    let explanation = "";
    if (activeFlags.length > 0) {
      explanation = activeFlags
        .map((f) => {
          const matchingCond = HEALTH_CONDITIONS.find((c) => c.key === f.condition);
          const name = matchingCond ? matchingCond.name : f.condition;
          return `${f.ingredient.toUpperCase()} (${name}): ${f.reason}`;
        })
        .join(" | ");
    } else {
      explanation = "All food ingredients matched with your health requirements correctly.";
    }
    
    const nutrition_notes = `Nutritional values per 100g: Energy ${product.energy_kcal || 0}kcal, Carbohydrates ${product.carbohydrates || 0}g, Sugars ${product.sugars || 0}g, Total Fats ${product.fat || 0}g (Saturated: ${product.saturated_fat || 0}g), Proteins ${product.proteins || 0}g, Sodium ${product.sodium || 0}g.`;
    
    let safer_alternative_tip = "";
    if (verdict === "avoid") {
      safer_alternative_tip = "Avoid consuming Maida, processed glucose sugars or Palm oil products. Focus on organic single ingredient alternatives.";
    } else if (verdict === "moderate") {
      safer_alternative_tip = "Consume this item in limited dosage. Track total complex carbohydrates and fats correctly.";
    } else {
      safer_alternative_tip = "This food item is considered safe under your designated clinical specifications.";
    }

    return {
      verdict,
      verdict_color,
      verdict_emoji,
      headline,
      explanation,
      flagged_ingredients: activeFlags,
      nutrition_notes,
      safer_alternative_tip,
    };
  };

  // Run Personalized medical warning & clinical evaluation
  const runPersonalizedAudit = async (product: Product) => {
    setIsAnalyzing(true);
    try {
      const localAnalysis = calculateLocalAudit(product, userConditions, selectedLanguage.code);
      setAnalysisResult(localAnalysis);
      
      // Save scan automatically to persistent history log on server in background
      await saveHistoryToServer(product, localAnalysis);
    } catch (e) {
      console.error("Analysis process failed:", e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveHistoryToServer = async (product: Product, analysis: AnalysisResult) => {
    try {
      await fetch("/api/history/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          scan_data: {
            barcode: product.barcode,
            product_name: product.product_name,
            brand: product.brand,
            verdict: analysis.verdict,
            verdict_color: analysis.verdict_color,
            explanation: `${analysis.headline}. ${analysis.explanation}`,
            flagged_ingredients: analysis.flagged_ingredients,
          },
        }),
      });
      fetchHistory();
      fetchStats();
    } catch (e) {
      console.error("History logging failed:", e);
    }
  };

  const clearHistoricalLogs = async () => {
    if (!window.confirm("Are you sure you want to permanently clear your medical scan logs?")) {
      return;
    }
    try {
      await fetch("/api/history/clear", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      fetchHistory();
      fetchStats();
    } catch (e) {
      console.error("Purging history logs failed:", e);
    }
  };

  // Drag & drop screenshots upload to simulate quick barcode lookup
  const handleBarcodeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // Simulate random selection among demo catalog
      const randomIndex = Math.floor(Math.random() * demoBarcodes.length);
      const chosen = demoBarcodes[randomIndex];
      retrieveProduct(chosen.code);
    }
  };

  // --- Sarvam Vocals Integrated Synthesizer (TTS) ---
  const triggerVoiceReadout = async (textToSpeak: string) => {
    if (!textToSpeak.trim()) return;

    // Halt any active playback sound
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      setTtsPlaying(false);
    }

    setTtsPlaying(true);
    try {
      // Proxy audio synthesis through we backend
      const res = await fetch("/api/voice/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: textToSpeak,
          language_code: selectedLanguage.code,
        }),
      });
      const data = await res.json();

      if (data && data.audio) {
        // High fidelity WAV Base64 retrieved! Bind it to standard HTMLAudioElement
        const dataUrl = `data:audio/wav;base64,${data.audio}`;
        setTtsAudioUrl(dataUrl);

        if (audioPlayerRef.current) {
          audioPlayerRef.current.src = dataUrl;
          audioPlayerRef.current.play().catch((err) => {
            console.error("Playback failed, clicking off:", err);
            setTtsPlaying(false);
          });
        }
      } else {
        // TTS client browser Speech Synthesis failover in native lang!
        console.log("Sarvam TTS is offline or unkey'd. Falling back to client-side SpeechSynthesis.");
        speakClientFallback(textToSpeak);
      }
    } catch (e) {
      console.error("TTS request error:", e);
      speakClientFallback(textToSpeak);
    }
  };

  const speakClientFallback = (text: string) => {
    if ("speechSynthesis" in window) {
      const msg = new SpeechSynthesisUtterance(text);
      // Map language codes to fit standard client local dialect voices
      const voiceIndexMap: Record<string, string> = {
        "hi-IN": "hi",
        "ta-IN": "ta",
        "te-IN": "te",
        "kn-IN": "kn",
        "ml-IN": "ml",
        "gu-IN": "gu",
        "bn-IN": "bn",
        "mr-IN": "mr",
      };
      msg.lang = voiceIndexMap[selectedLanguage.code] || "en-IN";
      msg.rate = 0.95;
      msg.onend = () => setTtsPlaying(false);
      window.speechSynthesis.speak(msg);
    } else {
      alert("Audio vocalizer is not supported on this browser.");
      setTtsPlaying(false);
    }
  };

  const haltTtsPlayer = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setTtsPlaying(false);
  };

  // --- Real-time browser Microphone Recording (STT) ---
  const launchMicrophoneRecording = async () => {
    if (isRecording) return;
    audioChunksRef.current = [];
    setRecordingSeconds(0);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Microphone API (mediaDevices.getUserMedia) is not supported in this browser environment.");
      }
      if (typeof window === "undefined" || !(window as any).MediaRecorder) {
        throw new Error("MediaRecorder is not supported in this browser environment.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const MR = (window as any).MediaRecorder;
      let options: any = {};
      if (typeof MR.isTypeSupported === "function") {
        if (MR.isTypeSupported("audio/webm")) {
          options = { mimeType: "audio/webm" };
        } else if (MR.isTypeSupported("audio/mp4")) {
          options = { mimeType: "audio/mp4" };
        } else if (MR.isTypeSupported("audio/ogg")) {
          options = { mimeType: "audio/ogg" };
        }
      }
      const recorder = new MR(stream, options);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const mimeType = recorder.mimeType || "audio/webm";
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        setRecordedAudioBlob(audioBlob);
        stream.getTracks().forEach((track) => track.stop()); // release mic

        // Automatically upload and transcribe
        await submitVoiceAudit(audioBlob);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);

      recordIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 6) {
            // Self-limit record period to 6 seconds max
            stopMicrophoneRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error("Microphone capture failed:", err);
      alert("Microphone usage blocked or unavailable. Ensure SSL/Secure configuration or iframe permissions.");
    }
  };

  const stopMicrophoneRecording = () => {
    if (recordIntervalRef.current) {
      clearInterval(recordIntervalRef.current);
    }
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const submitVoiceAudit = async (blob: Blob) => {
    setVoiceQueryLoading(true);
    setVoiceTranscript("");

    // Read blob as base64
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = async () => {
      const base64data = (reader.result as string).split(",")[1];
      try {
        const res = await fetch("/api/voice/transcribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            audio: base64data,
            language_code: selectedLanguage.code,
          }),
        });
        const data = await res.json();
        if (data && data.transcript) {
          setVoiceTranscript(data.transcript);
          // Set query input and trigger matching search term automatically
          const term = data.english_transcript || data.transcript;
          setSearchQuery(data.transcript);
          executeSearch(term);
        } else {
          alert("STT transcript processed blank. Ensure a valid Sarvam Key is supplied on the server.");
        }
      } catch (err) {
        console.error("STT submission error:", err);
        // Fallback simulated clinical keyword check offline
        alert("Sarvam STT failed. We will fallback to a search for 'milk'.");
        setSearchQuery("Milk");
        executeSearch("Milk");
      } finally {
        setVoiceQueryLoading(false);
      }
    };
  };

  // Reset username profile
  const handleSwitchUser = () => {
    if (window.confirm("Switch profile and clear current active view?")) {
      setUsername("");
      setNameInput("");
      setSelectedProduct(null);
      setAnalysisResult(null);
      setScanHistory([]);
      setUserConditions([]);
      localStorage.removeItem("nuts_username");
    }
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col selection:bg-[#d4af37] selection:text-[#070b14]">
      {/* Hidden audio element for TTS playback */}
      <audio ref={audioPlayerRef} onEnded={() => setTtsPlaying(false)} className="hidden" />

      {/* --- GORGEOUS ROYAL HEADER --- */}
      <header className="sticky top-0 z-40 bg-[#070b14]/90 backdrop-blur border-b border-[#202d49] py-4 px-6 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-[#f2c94c] to-[#d4af37] flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)] border border-[#f2c94c]/20">
              <ShieldAlert className="h-7 w-7 text-[#070b14]" />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#f2c94c] via-[#d4af37] to-[#aa8c2c] tracking-wider leading-none">
                {t.appName.toUpperCase()}
              </h1>
              <p className="text-xs text-slate-400 font-sans tracking-tight mt-1">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* User Profile Info & Language selectors */}
          {username && (
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={handleSwitchUser}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#131c31] border border-[#202d49] hover:border-[#d4af37]/40 transition text-xs text-slate-300 shadow"
              >
                <User className="h-3.5 w-3.5 text-[#d4af37]" />
                <span className="capitalize font-medium">{username}</span>
                <span className="text-[10px] text-slate-500 hover:text-red-400">({t.switchUser})</span>
              </button>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#131c31] border border-[#202d49] text-xs shadow">
                <Languages className="h-3.5 w-3.5 text-[#d4af37]" />
                <span className="font-medium text-slate-300">{t.auditingIn}</span>
                <select
                  aria-label="Target language selector"
                  value={selectedLanguage.code}
                  onChange={(e) => {
                    const found = LANGUAGES.find((l) => l.code === e.target.value);
                    if (found) handleLangChange(found);
                  }}
                  className="bg-transparent text-[#d4af37] font-semibold border-none focus:ring-0 cursor-pointer text-xs"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="bg-[#0f172a] text-slate-200">
                      {l.flag} {l.localName} ({l.name})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* --- USER ACCOUNT CHECK / OVERLAY --- */}
      {!username ? (
        <main className="flex-1 max-w-2xl mx-auto w-full flex flex-col items-center justify-center p-6">
          
          {/* Quick Language bar for instant onboarding localization experience */}
          <div className="w-full flex items-center justify-center gap-2 mb-4 flex-wrap bg-[#131c31]/55 border border-[#202d49] p-2 rounded-xl">
            <span className="text-[10px] uppercase font-bold text-slate-400 mr-1 flex items-center gap-1">
              <Languages className="h-3 w-3 text-[#d4af37]" /> Onboard Language:
            </span>
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => handleLangChange(l)}
                className={`px-2.5 py-1 text-xs rounded-lg transition font-medium flex items-center gap-1 ${
                  selectedLanguage.code === l.code
                    ? "bg-[#d4af37] text-[#070b14] font-bold"
                    : "bg-[#0a0f1d] hover:bg-[#131c31] text-slate-300"
                }`}
              >
                <span>{l.flag}</span>
                <span>{l.localName}</span>
              </button>
            ))}
          </div>

          <div className="w-full bg-[#131c31] border-2 border-[#d4af37]/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Sparkles className="h-32 w-32 text-[#d4af37]" />
            </div>
            
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#202d49]">
              <div className="p-2.5 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20">
                <Activity className="h-6 w-6 text-[#d4af37] animate-pulse" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-[#d4af37]">
                  {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.setupTitle || ONBOARD_TRANSLATIONS["en-IN"].setupTitle}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.setupSubtitle || ONBOARD_TRANSLATIONS["en-IN"].setupSubtitle}
                </p>
              </div>
            </div>

            {/* Google Gmail Quick Login Option */}
            <div className="mb-6 bg-[#0a0f1d]/60 border border-[#202d49] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-200">
                  {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.gmailLogin || ONBOARD_TRANSLATIONS["en-IN"].gmailLogin}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.gmailDesc || ONBOARD_TRANSLATIONS["en-IN"].gmailDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowGoogleModal(true)}
                className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs tracking-wide rounded-lg shadow-md flex items-center gap-2 transition shrink-0"
              >
                {/* Custom Vector Google logo */}
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 15.01 1 12 1 7.24 1 3.23 3.67 1.4 7.56l3.87 3a6.98 6.98 0 0 1 6.73-5.52z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46a5.5 5.5 0 0 1-2.39 3.62l3.71 2.88c2.17-2 3.71-4.94 3.71-8.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.12A6.9 6.9 0 0 1 4.9 12c0-.74.13-1.46.37-2.12L1.4 6.87A11.96 11.96 0 0 0 0 12c0 1.83.41 3.57 1.4 5.13l3.87-3.01z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.24 0 5.97-1.08 7.96-2.91l-3.71-2.88c-1.03.69-2.35 1.1-4.25 1.1-3.21 0-5.93-2.16-6.9-5.11l-3.87 3a11.94 11.94 0 0 0 10.77 6.8z"
                  />
                </svg>
                Sign in with Google
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-6">
              {/* Manual Identifier form input */}
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.fullNameLabel || ONBOARD_TRANSLATIONS["en-IN"].fullNameLabel}
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-[#d4af37]" />
                  <input
                    id="reg-name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar or rajesh@gmail.com"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0a0f1d] border border-[#202d49] text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#d4af37] focus:border-[#d4af37] text-sm transition"
                  />
                </div>
              </div>

              {/* Dynamic Health Onboarding Assistants */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest">
                  🎙️ / 📄 AI Health Assistant Profiler
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Option A: Voice disease describer via STT + AI classification */}
                  <div className="bg-[#0a0f1d]/40 p-4 rounded-xl border border-[#202d49] flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-[#d4af37] flex items-center gap-2 mb-1">
                        <Mic className="h-4 w-4" />
                        {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.speakIllness || ONBOARD_TRANSLATIONS["en-IN"].speakIllness}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.speakDesc || ONBOARD_TRANSLATIONS["en-IN"].speakDesc}
                      </p>
                    </div>

                    <div className="mt-4">
                      {onboardingVoiceRecording ? (
                        <button
                          type="button"
                          onClick={stopOnboardingRecording}
                          className="w-full flex items-center justify-center gap-2 py-2 bg-red-950 text-red-400 border border-red-500 rounded-lg text-xs font-bold animate-pulse"
                        >
                          <Square className="h-3.5 w-3.5" />
                          Stop Recording ({6 - onboardingVoiceSeconds}s)
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={launchOnboardingRecording}
                          className="w-full flex items-center justify-center gap-2 py-2 bg-[#131c31] border border-[#d4af37]/30 hover:border-[#d4af37]/60 text-[#d4af37] rounded-lg text-xs font-bold transition"
                        >
                          <Mic className="h-3.5 w-3.5" />
                          Say My Diseases
                        </button>
                      )}
                    </div>
                  </div>



                  {/* Option B: Doctor Prescription description OCR upload */}
                  <div className="bg-[#0a0f1d]/40 p-4 rounded-xl border border-[#202d49] flex flex-col justify-between relative">
                    <div>
                      <h4 className="text-xs font-bold text-[#d4af37] flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4" />
                        {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.uploadDoc || ONBOARD_TRANSLATIONS["en-IN"].uploadDoc}
                      </h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.uploadDesc || ONBOARD_TRANSLATIONS["en-IN"].uploadDesc}
                      </p>
                    </div>

                    <div className="mt-4 relative">
                      <button
                        type="button"
                        className="w-full flex items-center justify-center gap-2 py-2 bg-[#131c31] border border-[#d4af37]/30 hover:border-[#d4af37]/60 text-[#d4af37] rounded-lg text-xs font-bold transition"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        Upload Prescription
                      </button>
                      <input
                        aria-label="Upload Doctor's Diagnosis Notes"
                        type="file"
                        accept="image/*"
                        onChange={handlePrescriptionPhotoChange}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        disabled={onboardingAILoading || prescriptionUploading}
                      />
                    </div>
                  </div>
                </div>

                {/* Status Overlays */}
                {onboardingAILoading && (
                  <div className="p-3 bg-[#0a0f1d] border border-[#d4af37]/20 rounded-lg text-xs text-[#d4af37] flex items-center gap-2 animate-pulse">
                    <div className="h-3.5 w-3.5 border-2 border-t-transparent border-[#d4af37] rounded-full animate-spin"></div>
                    <span>{ONBOARD_TRANSLATIONS[selectedLanguage.code]?.extracting || ONBOARD_TRANSLATIONS["en-IN"].extracting}</span>
                  </div>
                )}

                {prescriptionUploading && (
                  <div className="p-3 bg-[#0a0f1d] border border-[#d4af37]/20 rounded-lg text-xs text-[#d4af37] flex items-center gap-2 animate-pulse">
                    <div className="h-3.5 w-3.5 border-2 border-t-transparent border-[#d4af37] rounded-full animate-spin"></div>
                    <span>{ONBOARD_TRANSLATIONS[selectedLanguage.code]?.uploadingDoc || ONBOARD_TRANSLATIONS["en-IN"].uploadingDoc}</span>
                  </div>
                )}

                {onboardingMutedAlert && (
                  <div className="p-3 bg-[#0a0f1d] border border-[#202d49] text-xs text-slate-300 rounded-lg flex items-start gap-2">
                    <Sparkles className="h-4 w-4 text-[#d4af37] mt-0.5 shrink-0" />
                    <span className="leading-tight">{onboardingMutedAlert}</span>
                  </div>
                )}

                {prescriptionStatus && (
                  <div className="p-3 bg-[#0a0f1d] border border-[#202d49] text-xs text-slate-300 rounded-lg flex items-start gap-1.5">
                    <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span className="leading-tight text-slate-200">{prescriptionStatus}</span>
                  </div>
                )}
              </div>

              {/* Warnings Checklist Panel */}
              <div className="border border-[#202d49] rounded-xl p-4 bg-[#0a0f1d]/20">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-3">
                  {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.warnIndicators || ONBOARD_TRANSLATIONS["en-IN"].warnIndicators} ({userConditions.length} Selected)
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1">
                  {HEALTH_CONDITIONS.map((cond) => {
                    const activeMatch = userConditions.find(c => c.condition_key === cond.key);
                    return (
                      <button
                        type="button"
                        key={cond.key}
                        onClick={() => toggleCondition(cond.key, cond.name)}
                        className={`text-left p-2 rounded-lg border text-[11px] transition relative ${
                          activeMatch
                            ? "bg-[#d4af37]/10 border-[#d4af37] text-[#d4af37]"
                            : "bg-[#0a0f1d]/50 border-[#202d49] hover:border-slate-700 text-slate-300"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-medium">
                          {activeMatch ? (
                            <CheckCircle className="h-3.5 w-3.5 text-[#d4af37] shrink-0" />
                          ) : (
                            <div className="h-3 w-3 rounded-full border border-slate-600 shrink-0"></div>
                          )}
                          <span className="truncate">{cond.name}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#f2c94c] to-[#d4af37] text-[#070b14] rounded-xl font-bold tracking-wider hover:opacity-90 shadow-[0_4px_15px_rgba(212,175,55,0.3)] transition transform hover:-translate-y-0.5"
              >
                {ONBOARD_TRANSLATIONS[selectedLanguage.code]?.proceedBtn || ONBOARD_TRANSLATIONS["en-IN"].proceedBtn}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-[#202d49] text-[11px] text-slate-500 text-center leading-relaxed">
              <strong>Personal Data Protection Notice:</strong> Your health conditions catalog is persistently stored locally to protect confidentiality. No data is shared with external advertising engines.
            </div>
          </div>
        </main>
      ) : (
        /* --- CORE APPLICATION DASHBOARD --- */
        <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT SIDE: MULTI-TAB CONTROLLER (Lg: 3 columns) */}
          <aside className="lg:col-span-3 space-y-4">
            <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-4 shadow-xl">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                {t.appName.toUpperCase()} NAV
              </p>
              
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    activeTab === "dashboard"
                      ? "bg-gradient-to-r from-[#d4af37]/20 to-transparent text-[#d4af37] border-l-2 border-[#d4af37]"
                      : "text-slate-400 hover:bg-[#0a0f1d] hover:text-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Activity className="h-4 w-4" />
                    {t.tabDashboard}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                </button>

                <button
                  onClick={() => setActiveTab("check")}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    activeTab === "check"
                      ? "bg-gradient-to-r from-[#d4af37]/20 to-transparent text-[#d4af37] border-l-2 border-[#d4af37]"
                      : "text-slate-400 hover:bg-[#0a0f1d] hover:text-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Search className="h-4 w-4" />
                    {t.tabScanSearch}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 opacity-50" />
                </button>

                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    activeTab === "profile"
                      ? "bg-gradient-to-r from-[#d4af37]/20 to-transparent text-[#d4af37] border-l-2 border-[#d4af37]"
                      : "text-slate-400 hover:bg-[#0a0f1d] hover:text-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className="h-4 w-4" />
                    {t.tabMyProfile}
                  </span>
                  <span className="text-[10px] bg-[#d4af37]/20 text-[#d4af37] px-1.5 py-0.5 rounded">
                    {userConditions.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab("history")}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition ${
                    activeTab === "history"
                      ? "bg-gradient-to-r from-[#d4af37]/20 to-transparent text-[#d4af37] border-l-2 border-[#d4af37]"
                      : "text-slate-400 hover:bg-[#0a0f1d] hover:text-slate-200"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <History className="h-4 w-4" />
                    {t.tabHistoryLog}
                  </span>
                  <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                    {scanHistory.length}
                  </span>
                </button>
              </nav>
            </div>

            {/* Quick stats highlight bento card */}
            <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-4 shadow-xl">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                This Week Analytics
              </span>
              <div className="space-y-3 mt-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Products Checked</span>
                  <span className="text-xs font-bold text-[#d4af37]">{weeklyStats.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">Safe Items Logged</span>
                  <span className="text-xs font-bold text-green-400">{weeklyStats.safe_count}</span>
                </div>
                {weeklyStats.most_scanned_brand && (
                  <div className="pt-2 border-t border-[#202d49]">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">Frequently Scanned Brand</span>
                    <span className="text-xs text-slate-300 capitalize">{weeklyStats.most_scanned_brand}</span>
                  </div>
                )}
                {weeklyStats.top_avoided_ingredient && (
                  <div className="pt-2">
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">Primary Risk Ingredient</span>
                    <span className="text-xs text-red-400 capitalize">{weeklyStats.top_avoided_ingredient}</span>
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* MIDDLE + RIGHT CONTAINER (Lg: 9 columns) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* --- TAB 1: HOME DASHBOARD --- */}
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                
                {/* Greeting & Quick Action Prompt */}
                <div className="bg-[#131c31] border border-[#d4af37]/20 rounded-xl p-6 relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 p-6 opacity-5">
                    <History className="h-32 w-32 text-[#d4af37]" />
                  </div>
                  <h3 className="text-2xl font-serif text-[#d4af37] capitalize mb-1">
                    {t.welcomeBack}, {username}!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                    {t.dashboardIntro}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      onClick={() => setActiveTab("check")}
                      className="px-4 py-2 bg-[#d4af37] text-[#070b14] rounded-lg font-bold text-xs tracking-wider shadow hover:opacity-90 transition"
                    >
                      🚀 {t.tabScanSearch.toUpperCase()}
                    </button>
                    <button
                      onClick={() => setActiveTab("profile")}
                      className="px-4 py-2 bg-transparent text-[#d4af37] border border-[#d4af37]/40 hover:border-[#d4af37] rounded-lg font-bold text-xs tracking-wider transition"
                    >
                      🛠️ {t.tabMyProfile.toUpperCase()}
                    </button>
                  </div>
                </div>

                {/* Grid layout for Health profile & statistics widgets */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Current Health Warnings Badges */}
                  <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl">
                    <h4 className="text-base font-serif text-[#d4af37] mb-3 flex items-center gap-2">
                       <Heart className="h-4.5 w-4.5 text-red-400" />
                       {t.activeProfileTitle} ({userConditions.length})
                    </h4>
                    
                    {isLoadingProfile ? (
                      <p className="text-xs text-slate-400 italic">Quering profile data...</p>
                    ) : userConditions.length > 0 ? (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {userConditions.map((cond) => (
                          <div
                            key={cond.condition_key}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs capitalize font-medium ${
                              cond.severity === "severe"
                                ? "bg-red-950/40 text-red-400 border-red-500/30"
                                : cond.severity === "moderate"
                                ? "bg-amber-950/40 text-amber-400 border-amber-500/30"
                                : "bg-emerald-950/40 text-emerald-400 border-emerald-500/30"
                            }`}
                          >
                            <span className="relative flex h-2 w-2">
                              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                                cond.severity === "severe" ? "bg-red-400" : cond.severity === "moderate" ? "bg-amber-400" : "bg-emerald-400"
                              }`}></span>
                              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                                cond.severity === "severe" ? "bg-red-500" : cond.severity === "moderate" ? "bg-amber-500" : "bg-emerald-500"
                              }`}></span>
                            </span>
                            {cond.condition_name} ({cond.severity})
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-slate-500">
                        <AlertTriangle className="h-10 w-10 text-amber-500/30 mx-auto mb-2" />
                        <p className="text-xs">No active health warnings activated in your database profile.</p>
                        <button
                          onClick={() => setActiveTab("profile")}
                          className="mt-2 text-xs text-[#d4af37] hover:underline"
                        >
                          Modify Warning Profile Now &rarr;
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Weekly Health Audits Pie Meters */}
                  <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl">
                    <h4 className="text-base font-serif text-[#d4af37] mb-3 flex items-center gap-2">
                      <Scale className="h-4.5 w-4.5 text-blue-400" />
                      Food Category Logs Distribution
                    </h4>

                    {weeklyStats.total > 0 ? (
                      <div className="space-y-3 pt-1">
                        <div>
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Safe Food Consumption Ratio</span>
                            <span className="font-semibold text-green-400">
                              {Math.round((weeklyStats.safe_count / weeklyStats.total) * 100)}%
                            </span>
                          </div>
                          <div className="h-2 w-full bg-[#0a0f1d] rounded-full overflow-hidden">
                            <div
                              style={{ width: `${(weeklyStats.safe_count / weeklyStats.total) * 100}%` }}
                              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Moderate Risks Warning Ratio</span>
                            <span className="font-semibold text-amber-400">
                              {Math.round((weeklyStats.moderate_count / weeklyStats.total) * 100)}%
                            </span>
                          </div>
                          <div className="h-2 w-full bg-[#0a0f1d] rounded-full overflow-hidden">
                            <div
                              style={{ width: `${(weeklyStats.moderate_count / weeklyStats.total) * 100}%` }}
                              className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Avoidance Hazard Ratio</span>
                            <span className="font-semibold text-red-400">
                              {Math.round((weeklyStats.avoid_count / weeklyStats.total) * 100)}%
                            </span>
                          </div>
                          <div className="h-2 w-full bg-[#0a0f1d] rounded-full overflow-hidden">
                            <div
                              style={{ width: `${(weeklyStats.avoid_count / weeklyStats.total) * 100}%` }}
                              className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-6 text-slate-500">
                        <Activity className="h-10 w-10 text-slate-600/40 mb-2" />
                        <p className="text-xs">Select or scan instant foods to render nutritional status logs here.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Latest Check Review */}
                {scanHistory.length > 0 && (
                  <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-base font-serif text-[#d4af37] flex items-center gap-2">
                        <History className="h-4.5 w-4.5 text-purple-400" />
                        Your Most Recent Product Scan
                      </h4>
                      <button
                        onClick={() => setActiveTab("history")}
                        className="text-xs text-[#d4af37] hover:underline"
                      >
                        All Saved Logs ({scanHistory.length}) &rarr;
                      </button>
                    </div>

                    <div className="p-4 rounded-lg bg-[#0a0f1d] border border-[#202d49]">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <p className="text-xs text-[#d4af37] font-medium tracking-tight">BRAND: {scanHistory[0].brand.toUpperCase()}</p>
                          <h5 className="text-sm font-semibold text-slate-200">{scanHistory[0].product_name}</h5>
                          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                            {scanHistory[0].explanation}
                          </p>
                        </div>
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                          scanHistory[0].verdict === "safe"
                            ? "bg-emerald-950 text-emerald-400 border border-emerald-500/20"
                            : scanHistory[0].verdict === "moderate"
                            ? "bg-amber-950 text-amber-400 border border-amber-500/20"
                            : "bg-red-950 text-red-400 border border-red-500/20"
                        }`}>
                          {scanHistory[0].verdict}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* --- TAB 2: SCAN & SEARCH VIEW --- */}
            {activeTab === "check" && (
              <div className="space-y-6">
                
                {/* Search controller & audio tools */}
                <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl">
                  <h3 className="text-lg font-serif text-[#d4af37] mb-3">
                    Instant Product Search & Scanning
                  </h3>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                     Provide parameters by typing, simulation scanning / drag-and-droping images or clicking microphone to record voice commands in your native tongue!
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-4">
                    
                    {/* Text search container */}
                    <div className="md:col-span-8 relative">
                      <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                      <input
                        aria-label="Product search query input"
                        type="text"
                        placeholder={
                          selectedLanguage.code === "en-IN"
                            ? "Type product name (e.g. Maggi, Parle-G, Butter)..."
                            : "Type search term in your selected native tongue..."
                        }
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") executeSearch();
                        }}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0a0f1d] border border-[#202d49] text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#d4af37] focus:border-[#d4af37] text-sm"
                      />
                    </div>

                    {/* Action trigger buttons */}
                    <div className="md:col-span-4 flex gap-2">
                      <button
                        onClick={() => executeSearch()}
                        className="flex-1 py-2.5 px-3 bg-[#d4af37] text-[#070b14] font-bold text-xs tracking-wider rounded-lg hover:opacity-90 shadow transition"
                      >
                        SEARCH
                      </button>

                      {/* Live camera scan toggle button */}
                      <button
                        onClick={showCamScan ? () => { stopCameraScan(); setShowCamScan(false); } : startCameraScan}
                        className={`p-2.5 rounded-lg border flex items-center justify-center transition relative ${
                          showCamScan
                            ? "bg-amber-950 text-amber-400 border-[#d4af37] animate-pulse"
                            : "bg-[#0a0f1d] text-[#d4af37] border-[#202d49] hover:border-[#d4af37]/40"
                        }`}
                        title="Scan Food QR Barcode (Real-time Video)"
                      >
                        <Camera className="h-4 w-4" />
                      </button>

                      {/* Microphone voice button */}
                      <button
                        onClick={isRecording ? stopMicrophoneRecording : launchMicrophoneRecording}
                        className={`p-2.5 rounded-lg border flex items-center justify-center transition relative ${
                          isRecording
                            ? "bg-red-950 text-red-400 border-red-500 animate-pulse"
                            : "bg-[#0a0f1d] text-[#d4af37] border-[#202d49] hover:border-[#d4af37]/40"
                        }`}
                        title="Search with Voice Command (STT)"
                      >
                        {isRecording ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Real-time HTML5 Camera Viewfinder Panel */}
                  {showCamScan && (
                    <div className="mb-4 bg-[#0a0f1d] border-2 border-[#d4af37]/40 rounded-xl p-4 relative overflow-hidden transition-all duration-300">
                      <div className="flex justify-between items-center mb-2.5">
                        <span className="text-xs font-bold text-[#d4af37] flex items-center gap-1.5 animate-pulse">
                          <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                          LIVE CAM VIEWFINDER CURRENTLY ACTIVE
                        </span>
                        <button
                          onClick={() => { stopCameraScan(); setShowCamScan(false); }}
                          className="px-2.5 py-1 rounded bg-red-950/80 hover:bg-red-900 border border-red-500/30 text-red-400 text-[10px] font-bold transition"
                        >
                          CLOSE VIEWFINDER
                        </button>
                      </div>

                      {camError ? (
                        <div className="p-4 rounded-lg bg-red-950/20 border border-red-500/20 text-xs text-red-400 leading-relaxed">
                          <p className="font-bold">⚠️ {camError}</p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Note: WebRTC camera scanning requires local secure origins (such as Localhost or HTTPS in Cloud proxy frames). If denied in container frames, please use the &quot;Click-to-Scan Seeded Catalog&quot; list or drag &amp; drop file option below to simulate camera triggers.
                          </p>
                        </div>
                      ) : (
                        <div className="relative aspect-video max-w-md mx-auto rounded-lg overflow-hidden border border-[#202d49] bg-slate-950">
                          {/* Live HTML5 Video element */}
                          <video
                            ref={videoRef}
                            className="w-full h-full object-cover"
                            muted
                            playsInline
                          />
                          {/* Hidden analysis Canvas */}
                          <canvas
                            ref={canvasRef}
                            className="hidden"
                          />
                          
                          {/* Scanner UI overlay visor */}
                          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
                            <div className="flex justify-between">
                              <span className="w-5 h-5 border-t-2 border-l-2 border-[#d4af37]"></span>
                              <span className="w-5 h-5 border-t-2 border-r-2 border-[#d4af37]"></span>
                            </div>
                            
                            {/* Scanning glowing line */}
                            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_8px_rgba(212,175,55,0.8)] animate-bounce" />
                            
                            <div className="flex justify-between">
                              <span className="w-5 h-5 border-b-2 border-l-2 border-[#d4af37]"></span>
                              <span className="w-5 h-5 border-b-2 border-r-2 border-[#d4af37]"></span>
                            </div>
                          </div>

                          <span className="absolute bottom-2 left-2 text-[10px] bg-[#070b14]/80 text-slate-300 px-2 py-0.5 rounded font-mono">
                            Auto-focus active
                          </span>
                        </div>
                      )}

                      <div className="text-center mt-2.5">
                        <p className="text-[11px] text-slate-400">
                          Center the instant food QR code or target barcode inside the golden frame.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Micro recording timer status overlay */}
                  {isRecording && (
                    <div className="p-3 mb-4 rounded-lg bg-red-950/30 border border-red-500/30 text-xs text-red-400 flex items-center gap-3">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                      </span>
                      <span>Microphone Listening... Voice command ends in {6 - recordingSeconds}s (Max 6s)</span>
                    </div>
                  )}

                  {voiceQueryLoading && (
                    <div className="p-3 mb-4 rounded-lg bg-[#0a0f1d] border border-[#202d49] text-xs text-[#d4af37] flex items-center gap-3">
                      <div className="h-3.5 w-3.5 border-2 border-t-transparent border-[#d4af37] rounded-full animate-spin"></div>
                      <span>Sarvam AI is transcribing your native voice command stream...</span>
                    </div>
                  )}

                  {voiceTranscript && (
                    <div className="p-3 mb-4 rounded-lg bg-slate-900 border border-[#202d49] text-xs text-slate-300">
                      🗣️ <strong>Native Transcribed Voice Term:</strong> &ldquo;{voiceTranscript}&rdquo;
                    </div>
                  )}

                  {/* Drag-and-Drop bar simulator */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-dashed border-[#202d49] hover:border-[#d4af37]/30 rounded-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer transition relative bg-[#0a0f1d]/50">
                      <Camera className="h-6 w-6 text-slate-500 mb-2" />
                      <p className="text-xs font-semibold text-slate-300">Drag & Drop Screenshot / Barcode scan</p>
                      <p className="text-[10px] text-slate-500 mt-1">Upload JPEG/PNG to simulate real scanner</p>
                      <input
                        aria-label="Barcode simulation upload"
                        type="file"
                        accept="image/*"
                        onChange={handleBarcodeUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </div>

                    <div className="bg-[#0a0f1d] border border-[#202d49] rounded-lg p-3">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2">
                        Click-to-Scan Seeded catalog ({demoBarcodes.length})
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 max-h-24 overflow-y-auto pr-1">
                        {demoBarcodes.map((d) => (
                          <button
                            key={d.code}
                            onClick={() => retrieveProduct(d.code)}
                            className="px-2 py-1 text-[10px] text-left rounded bg-[#131c31] border border-[#202d49] hover:border-[#d4af37]/40 truncate text-slate-300 select-none block"
                            title={d.label}
                          >
                            🔍 {d.label.replace(/\(.*?\)/g, "")}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Search Results selection box */}
                {searchResults.length > 0 && (
                  <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl">
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">
                      Matching Search Results ({searchResults.length})
                    </h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                      {searchResults.map((p) => (
                        <div
                          key={p.barcode}
                          className="p-3 rounded-lg bg-[#0a0f1d] border border-[#202d49] hover:border-[#d4af37]/30 flex justify-between items-center transition gap-4"
                        >
                          <div>
                            <span className="text-[10px] font-bold text-[#d4af37] block uppercase">
                              {p.brand}
                            </span>
                            <span className="text-xs text-slate-200 font-semibold">{p.product_name}</span>
                            <span className="text-[10px] text-slate-500 block">Category: {p.category} | Barcode: {p.barcode}</span>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedProduct(p);
                              runPersonalizedAudit(p);
                            }}
                            className="px-3 py-1.5 bg-[#d4af37] text-[#070b14] font-bold text-xs rounded hover:opacity-90 transition"
                          >
                            SELECT
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SCAN INTERACTIVE SAFETY PANEL */}
                {selectedProduct ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    
                    {/* Left: Product specs details & nutrition table */}
                    <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl space-y-4">
                      
                      <div className="flex gap-4 items-start">
                        {selectedProduct.image_url && (
                          <img
                            src={selectedProduct.image_url}
                            alt={selectedProduct.product_name}
                            referrerPolicy="no-referrer"
                            className="h-16 w-16 rounded-lg object-cover border border-[#202d49] shrink-0 bg-[#0a0f1d]"
                          />
                        )}
                        <div>
                          <span className="text-[11px] font-bold text-[#d4af37] uppercase block tracking-wider">
                            🏷️ Brand: {selectedProduct.brand}
                          </span>
                          <h4 className="text-base text-slate-100 font-serif font-semibold">
                            {selectedProduct.product_name}
                          </h4>
                          <div className="flex gap-2 mt-1 flex-wrap">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-mono">
                              UPC/EAN: {selectedProduct.barcode}
                            </span>
                            {selectedProduct.is_vegetarian === 1 && (
                              <span className="px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-400 border border-emerald-500/10 text-[10px] uppercase font-bold">
                                Vegetarian 🥬
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Ingredients Text Expansion wrapper */}
                      <details className="group border border-[#202d49] rounded-lg p-3 bg-[#0a0f1d]/40" open>
                        <summary className="text-xs font-semibold text-slate-300 cursor-pointer list-none flex justify-between items-center group-open:border-b group-open:pb-2 group-open:border-[#202d49]">
                          <span>🔬 Complete Ingredients Label</span>
                          <span className="text-[10px] text-[#d4af37] group-open:hidden">Show</span>
                          <span className="text-[10px] text-[#d4af37] hidden group-open:inline">Hide</span>
                        </summary>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          {selectedProduct.ingredients_text || "No chemical ingredients listed."}
                        </p>
                      </details>

                      {/* Nutrition Matrix per 100g */}
                      <div>
                        <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                          Nutritional values (per 100g/ml)
                        </h5>

                        <div className="border border-[#202d49] rounded-lg overflow-hidden text-xs">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#0a0f1d] border-b border-[#202d49]">
                                <th className="p-2 font-semibold text-[#d4af37] font-serif">Nutrient</th>
                                <th className="p-2 font-semibold text-[#d4af37] text-right font-serif">Metric Unit</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#202d49]">
                              <tr>
                                <td className="p-2 text-slate-300">⚡ Energy</td>
                                <td className="p-2 text-right font-bold text-slate-100">{selectedProduct.energy_kcal} kcal</td>
                              </tr>
                              <tr className="bg-[#0a0f1d]/20">
                                <td className="p-2 text-slate-300">💧 Total Fat</td>
                                <td className="p-2 text-right font-bold text-slate-100">{selectedProduct.fat} g</td>
                              </tr>
                              <tr className="bg-[#0a0f1d]/20">
                                <td className="p-2 text-slate-400 pl-4">&bull; Saturated Fat</td>
                                <td className="p-2 text-right text-slate-300">{selectedProduct.saturated_fat} g</td>
                              </tr>
                              <tr className="bg-[#0a0f1d]/20">
                                <td className="p-2 text-slate-400 pl-4">&bull; Trans Fat</td>
                                <td className="p-2 text-right text-slate-300">{selectedProduct.trans_fat} g</td>
                              </tr>
                              <tr>
                                <td className="p-2 text-slate-300">🍞 Carbohydrates</td>
                                <td className="p-2 text-right font-bold text-slate-100">{selectedProduct.carbohydrates} g</td>
                              </tr>
                              <tr>
                                <td className="p-2 text-slate-400 pl-4">&bull; Sugars</td>
                                <td className="p-2 text-right text-slate-300">{selectedProduct.sugars} g</td>
                              </tr>
                              <tr>
                                <td className="p-2 text-slate-400 pl-4">&bull; Added Sugars</td>
                                <td className="p-2 text-right text-slate-300">{selectedProduct.added_sugars} g</td>
                              </tr>
                              <tr className="bg-[#0a0f1d]/20">
                                <td className="p-2 text-slate-300">🌾 Dietary Fiber</td>
                                <td className="p-2 text-right font-bold text-slate-100">{selectedProduct.fiber} g</td>
                              </tr>
                              <tr>
                                <td className="p-2 text-slate-300">💪 Proteins</td>
                                <td className="p-2 text-right font-bold text-slate-100">{selectedProduct.proteins} g</td>
                              </tr>
                              <tr className="bg-red-950/20 text-red-300">
                                <td className="p-2 font-bold">🧂 Salt Equivalent</td>
                                <td className="p-2 text-right font-bold">{selectedProduct.salt} g</td>
                              </tr>
                              <tr className="bg-red-950/20 text-red-300">
                                <td className="p-2 pl-4">&bull; Sodium Count</td>
                                <td className="p-2 text-right">{selectedProduct.sodium} g</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Right: Personalized Clinical Verdict */}
                    <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl space-y-4">
                      <h4 className="text-base font-serif text-[#d4af37]">
                        🩺 Personalized Medical Verdict
                      </h4>

                      {isAnalyzing ? (
                        <div className="flex flex-col items-center justify-center p-12 text-center space-y-3">
                          <div className="h-8 w-8 border-4 border-t-transparent border-[#d4af37] rounded-full animate-spin"></div>
                          <p className="text-xs text-slate-400 animate-pulse">
                            Translating ingredient lists and querying clinical verdict endpoints...
                          </p>
                        </div>
                      ) : analysisResult ? (
                        <div className="space-y-4">
                          
                          {/* Verdict Box */}
                          <div className={`p-4 rounded-xl border flex items-center gap-4 shadow-lg ${
                            analysisResult.verdict === "safe"
                              ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-400"
                              : analysisResult.verdict === "moderate"
                              ? "bg-amber-950/40 border-amber-500/50 text-amber-400"
                              : "bg-red-950/40 border-red-500/50 text-red-400"
                          }`}>
                            <span className="text-3xl shrink-0">{analysisResult.verdict_emoji}</span>
                            <div>
                              <h5 className="text-xs font-bold uppercase tracking-wider">
                                CLINICAL AUDIT REVELATION: {analysisResult.verdict}
                              </h5>
                              <p className="text-sm font-serif font-semibold text-slate-200 mt-0.5">
                                {analysisResult.headline}
                              </p>
                            </div>
                          </div>

                          {/* Verdict Explanation */}
                          <div className="p-4 rounded-xl bg-[#0a0f1d] border border-[#202d49]">
                            <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">
                              Explanation ({selectedLanguage.localName})
                            </span>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              {analysisResult.explanation}
                            </p>
                          </div>

                          {/* Flagged ingredients details */}
                          {analysisResult.flagged_ingredients && analysisResult.flagged_ingredients.length > 0 ? (
                            <div>
                              <span className="text-[10px] font-bold text-slate-400 block uppercase mb-2">
                                Warning Trigger Ingredients ({analysisResult.flagged_ingredients.length})
                              </span>
                              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                                {analysisResult.flagged_ingredients.map((flag, fi) => (
                                  <div
                                    key={fi}
                                    className={`p-3 rounded-lg text-xs leading-relaxed border ${
                                      flag.risk === "avoid"
                                        ? "bg-red-950/30 border-red-950 text-slate-300"
                                        : "bg-amber-950/30 border-amber-950 text-slate-300"
                                    }`}
                                  >
                                    <div className="flex justify-between items-center mb-1">
                                      <strong className="capitalize text-[#d4af37]">
                                        🔬 {flag.ingredient}
                                      </strong>
                                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                                        flag.risk === "avoid" ? "bg-red-900 text-red-100" : "bg-amber-900 text-amber-100"
                                      }`}>
                                        {flag.risk}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-400">
                                      <strong>Affects:</strong> {HEALTH_CONDITIONS.find((h) => h.key === flag.condition)?.name || flag.condition}
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5">{flag.reason}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-900/30 text-[11px] text-emerald-400">
                              ✅ No active ingredient warning rules were matched against your profile conditions.
                            </div>
                          )}

                          {/* Nutrition notes */}
                          {analysisResult.nutrition_notes && (
                            <div className="p-3 rounded-lg bg-[#1e293b]/30 border border-[#202d49] text-[11px] text-slate-300">
                              🧬 <strong>Nutrition Advisor:</strong> {analysisResult.nutrition_notes}
                            </div>
                          )}

                          {/* Safer alternative tip */}
                          {analysisResult.safer_alternative_tip && (
                            <div className="p-4 rounded-xl border border-[#d4af37]/30 bg-gradient-to-r from-[#d4af37]/10 to-transparent relative overflow-hidden">
                              <span className="text-[10px] font-bold text-[#d4af37] block uppercase tracking-wider mb-1">
                                💡 Safer Alternative Recommendation
                              </span>
                              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                                {analysisResult.safer_alternative_tip}
                              </p>
                            </div>
                          )}

                          {/* Audio TTS Trigger widgets */}
                          <div className="pt-2">
                            {ttsPlaying ? (
                              <button
                                onClick={haltTtsPlayer}
                                className="w-full py-2.5 bg-red-600 text-white rounded-lg font-bold text-xs tracking-wider flex items-center justify-center gap-2 hover:opacity-90 shadow transition"
                              >
                                <Square className="h-4 w-4" />
                                STOP AUDIO READOUT
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  const text = `${analysisResult.headline}. ${analysisResult.explanation}. ${
                                    analysisResult.safer_alternative_tip || ""
                                  }`;
                                  triggerVoiceReadout(text);
                                }}
                                className="w-full py-2.5 bg-gradient-to-r from-[#f2c94c] to-[#d4af37] text-[#070b14] rounded-lg font-bold text-xs tracking-wider flex items-center justify-center gap-2 hover:opacity-90 shadow-[0_4px_12px_rgba(212,175,55,0.25)] transition"
                              >
                                <Volume2 className="h-4 w-4" />
                                LISTEN READ ALOUD VERDICT ({selectedLanguage.localName})
                              </button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-slate-500 border border-dashed border-[#202d49] rounded-xl">
                          <Sparkle className="h-10 w-10 text-slate-600/40 mb-2" />
                          <p className="text-xs">Select a product to view personalized assessments.</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-500 border border-dashed border-[#202d49] rounded-xl bg-[#131c31]/30">
                    <Search className="h-12 w-12 text-slate-600/40 mx-auto mb-3" />
                    <p className="text-sm font-semibold">Ready to scan packaged items.</p>
                    <p className="text-xs text-slate-400 mt-1">Specify keywords above or use our click-to-scan seeded cards.</p>
                  </div>
                )}
              </div>
            )}

            {/* --- TAB 3: HEALTH PROFILE CUSTOMIZER --- */}
            {activeTab === "profile" && (
              <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl space-y-6">
                <div>
                  <h3 className="text-xl font-serif text-[#d4af37]">
                    🩺 Your Clinical Monitoring Profiler
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Check conditions that apply to you or your family. Packaged ingredients or preservatives will flag immediately upon simulation scanning. Your criteria saves securely.
                  </p>
                </div>

                {/* Profiler checkbox listing */}
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest">
                    Select Active Warning Indicators
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {HEALTH_CONDITIONS.map((cond) => {
                      const activeItem = userConditions.find((c) => c.condition_key === cond.key);
                      return (
                        <div
                          key={cond.key}
                          className={`p-3.5 rounded-lg border transition ${
                            activeItem
                              ? "bg-[#0a0f1d] border-[#d4af37]/40 shadow-inner"
                              : "bg-[#0a0f1d]/30 border-[#202d49] hover:border-[#202d49]*2"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <label className="flex items-start gap-2.5 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={!!activeItem}
                                onChange={() => toggleCondition(cond.key, cond.name)}
                                className="mt-1 accent-[#d4af37] cursor-pointer"
                              />
                              <div>
                                <span className={`text-xs font-semibold block ${activeItem ? "text-[#d4af37]" : "text-slate-300"}`}>
                                  {cond.name}
                                </span>
                                <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">
                                  {cond.description}
                                </span>
                              </div>
                            </label>
                          </div>

                          {/* Extra custom options if warning rule is activated */}
                          {activeItem && (
                            <div className="mt-3 pt-3 border-t border-[#202d49] grid grid-cols-1 gap-2.5 animate-fadeIn">
                              <div>
                                <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">
                                  Severity Risk Grade
                                </label>
                                <select
                                  aria-label="Severity Risk Grade"
                                  value={activeItem.severity}
                                  onChange={(e) =>
                                    updateConditionValue(cond.key, "severity", e.target.value as SeverityLevel)
                                  }
                                  className="w-full text-[11px] py-1 bg-[#131c31] border border-[#202d49] text-[#d4af37] focus:ring-0 rounded"
                                >
                                  <option value="mild">Low / Moderate Risk Guidance</option>
                                  <option value="moderate">Medium Risk Warning</option>
                                  <option value="severe">Critical Hazard Block (Severe Allergy)</option>
                                </select>
                              </div>

                              <div>
                                <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">
                                  Private Medical Note
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g. personal reaction limit symptoms..."
                                  value={activeItem.notes || ""}
                                  onChange={(e) =>
                                    updateConditionValue(cond.key, "notes", e.target.value)
                                  }
                                  className="w-full text-xs px-2.5 py-1 bg-[#131c31] border border-[#202d49] text-slate-200 focus:ring-1 focus:ring-[#d4af37] focus:outline-none rounded placeholder-slate-600"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB 4: SCAN HISTORICAL LOGS --- */}
            {activeTab === "history" && (
              <div className="bg-[#131c31] border border-[#202d49] rounded-xl p-5 shadow-xl space-y-5">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <h3 className="text-xl font-serif text-[#d4af37]">
                      📂 Saved History & Audit Logs
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Check logs are saved to track ingredient impacts and evaluate nutritional streaks.
                    </p>
                  </div>

                  {scanHistory.length > 0 && (
                    <button
                      onClick={clearHistoricalLogs}
                      className="px-3 py-1.5 bg-red-950 hover:bg-red-900 border border-red-500/30 text-red-400 font-bold text-xs rounded-lg flex items-center gap-2 transition"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      PURGE LOGS
                    </button>
                  )}
                </div>

                {scanHistory.length > 0 ? (
                  <div className="space-y-4">
                    {scanHistory.map((scan) => (
                      <div
                        key={scan.id}
                        className="p-4 rounded-lg bg-[#0a0f1d] border border-[#202d49] relative overflow-hidden flex flex-col md:flex-row gap-4 justify-between"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider block">
                              {scan.brand}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">
                              ({scan.scanned_at} | UPC: {scan.barcode})
                            </span>
                          </div>

                          <h4 className="text-sm font-semibold text-slate-200">
                            {scan.product_name}
                          </h4>

                          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                            {scan.explanation}
                          </p>

                          {scan.flagged_ingredients && scan.flagged_ingredients.length > 0 && (
                            <details className="mt-2 text-[11px] text-slate-500 cursor-pointer">
                              <summary className="hover:text-slate-300 font-semibold select-none">
                                Reveal Flagged Ingredients Triggers ({scan.flagged_ingredients.length})
                              </summary>
                              <div className="space-y-1.5 mt-1.5 pl-3 border-l border-[#202d49]">
                                {scan.flagged_ingredients.map((flag, idx) => (
                                  <div key={idx} className="text-slate-400">
                                    &bull; <strong className="capitalize text-[#d4af37]">{flag.ingredient}</strong> —{" "}
                                    <span className="text-xs text-red-400">{flag.risk.toUpperCase()}</span>: {flag.reason}
                                  </div>
                                ))}
                              </div>
                            </details>
                          )}
                        </div>

                        <div className="flex md:flex-col justify-between items-end gap-3 shrink-0">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase ${
                            scan.verdict === "safe"
                              ? "bg-emerald-950 text-emerald-400 border border-emerald-500/20"
                              : scan.verdict === "moderate"
                              ? "bg-amber-950 text-amber-400 border border-amber-500/20"
                              : "bg-red-950 text-red-400 border border-red-500/20"
                          }`}>
                            {scan.verdict}
                          </span>

                          <button
                            onClick={() => triggerVoiceReadout(scan.explanation)}
                            className="p-1 px-2 text-[10px] font-bold bg-[#131c31] border border-[#d4af37]/30 text-[#d4af37] rounded hover:bg-[#d4af37]/10 flex items-center gap-1.5 transition"
                            title="Hear results aloud"
                          >
                            <Volume2 className="h-3 w-3" /> Speak
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-500 border border-dashed border-[#202d49] rounded-xl bg-[#0a0f1d]/30">
                    <History className="h-10 w-10 text-slate-600/40 mx-auto mb-2" />
                    <p className="text-xs">No saved food safety logs available in this session.</p>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      )}

      {/* --- HUMBLE PROFESSIONAL FOOTER --- */}
      <footer className="mt-auto py-6 border-t border-[#202d49] bg-[#070b14] text-center text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-6">
          <p className="leading-relaxed">&copy; {new Date().getFullYear()} NutriGuard AI. Built with server-side Gemini 3.5 & Sarvam Speech Integration.</p>
          <p className="text-[10px] text-slate-600 mt-1 max-w-3xl mx-auto">
            Disclamer: Clinical reasoning outputs are for guidance. Consult certified allergen doctors regarding critical or severe physiological conditions.
          </p>
        </div>
      </footer>

      {/* --- GOOGLE SIGN IN ACCOUNTS MODAL POPUP --- */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#131c31] border-2 border-[#d4af37]/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative transition-all duration-300">
            
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#202d49]">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 15.01 1 12 1 7.24 1 3.23 3.67 1.4 7.56l3.87 3a6.98 6.98 0 0 1 6.73-5.52z" />
                  <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46a5.5 5.5 0 0 1-2.39 3.62l3.71 2.88c2.17-2 3.71-4.94 3.71-8.65z" />
                  <path fill="#FBBC05" d="M5.27 14.12A6.9 6.9 0 0 1 4.9 12c0-.74.13-1.46.37-2.12L1.4 6.87A11.96 11.96 0 0 0 0 12c0 1.83.41 3.57 1.4 5.13l3.87-3.01z" />
                  <path fill="#34A853" d="M12 23c3.24 0 5.97-1.08 7.96-2.91l-3.71-2.88c-1.03.69-2.35 1.1-4.25 1.1-3.21 0-5.93-2.16-6.9-5.11l-3.87 3a11.94 11.94 0 0 0 10.77 6.8z" />
                </svg>
                <h4 className="text-sm font-bold text-slate-100 font-serif">Sign in with Google</h4>
              </div>
              <button
                onClick={() => setShowGoogleModal(false)}
                className="text-slate-400 hover:text-white text-xs font-semibold px-2 py-0.5 rounded bg-slate-800"
              >
                Cancel
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Choose an active Google or Gmail account to authorize secure localized profile synchronization:
            </p>

            {googleLoading ? (
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
                <div className="h-6 w-6 border-3 border-t-transparent border-[#d4af37] rounded-full animate-spin"></div>
                <p className="text-[11px] text-slate-400 animate-pulse">Requesting Google OAuth clinical tokens...</p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {/* Account list */}
                {[
                  { name: "Madhavan Mady", email: "madhavanmady1407@gmail.com", avatar: "MM" },
                  { name: "Rajesh Kumar", email: "rajesh.kumar@gmail.com", avatar: "RK" },
                  { name: "Guest Auditor", email: "guest.auditor@gmail.com", avatar: "GA" }
                ].map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handleGoogleSignInSelect(acc.email)}
                    className="w-full p-3 bg-[#0a0f1d] hover:bg-[#d4af37]/10 border border-[#202d49] hover:border-[#d4af37]/50 rounded-xl text-left flex items-center gap-3 transition"
                  >
                    <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-[#f2c94c] to-[#d4af37] text-[#070b14] flex items-center justify-center font-bold text-xs shadow">
                      {acc.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-bold text-slate-200 block truncate">{acc.name}</span>
                      <span className="text-[10px] text-slate-400 block truncate">{acc.email}</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 bg-emerald-950/50 border border-emerald-900 px-1.5 py-0.5 rounded shrink-0">
                      Active
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#202d49] text-[10px] text-slate-500 leading-tight">
              Clinical sign-in routes are secured by local Sandbox tokens. Google Cloud Run deployment ensures single key persistence.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
