import axios from "axios";
import { GoogleGenAI } from "@google/genai";
import FormData from "form-data";

const SARVAM_TTS_URL = "https://api.sarvam.ai/text-to-speech";
const SARVAM_TRANSLATE_URL = "https://api.sarvam.ai/translate";
const SARVAM_STT_URL = "https://api.sarvam.ai/speech-to-text";

function getSarvamApiKey(): string {
  const key = process.env.SARVAM_API_KEY || "";
  if (key === "MY_SARVAM_API_KEY" || key.trim() === "your_sarvam_api_key_here") {
    return "";
  }
  return key.trim();
}

/**
 * Translates text using Sarvam Translate API.
 * If Sarvam key is missing, fails over to server-side Gemini to translate into the native language!
 */
export async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> {
  if (!text || !text.trim() || sourceLang === targetLang) {
    return text;
  }

  const apiKey = getSarvamApiKey();
  if (apiKey) {
    try {
      const response = await axios.post(
        SARVAM_TRANSLATE_URL,
        {
          input: text,
          source_language_code: sourceLang,
          target_language_code: targetLang,
          model: "sarvam-translate:v1",
        },
        {
          headers: {
            "api-subscription-key": apiKey,
            "Content-Type": "application/json",
          },
          timeout: 8000,
        }
      );

      if (response.status === 200 && response.data && response.data.translated_text) {
        return response.data.translated_text;
      }
    } catch (err: any) {
      console.error("Sarvam translation failed, attempting Gemini fallback:", err.message);
    }
  }

  // Gemini Fallback translation (Guarantees elegant high-fidelity translation offline)
  const geminiApiKey = process.env.GEMINI_API_KEY || "";
  if (geminiApiKey && geminiApiKey !== "MY_GEMINI_API_KEY") {
    try {
      const ai = new GoogleGenAI({ apiKey: geminiApiKey });
      const prompt = `Translate this food clinical safety audit content from language code "${sourceLang}" to language code "${targetLang}".
Translate in a highly natural, local dialect style (e.g. Hindi, Tamil, Telugu, etc.), keeping food brand names or technical details readable.
Translate directly, returning ONLY the final translated clean text. No preamble or quote formatting.
Text to translate:
${text}`;

      const res = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      if (res.text) {
        return res.text.trim();
      }
    } catch (gemErr: any) {
      console.error("Gemini translation fallback failed:", gemErr.message);
    }
  }

  // Mock mapping dictionary for common food terms in case both are offline
  const fallbackDict: Record<string, Record<string, string>> = {
    "safe": {
      "hi-IN": "सुरक्षित",
      "ta-IN": "பாதுகாப்பானது",
      "te-IN": "సురక్షితం",
      "kn-IN": "ಸುರಕ್ಷಿತ",
      "ml-IN": "സുരക്ഷിതം",
    },
    "moderate": {
      "hi-IN": "सीमित मात्रा में",
      "ta-IN": "மிதமான பயன்பாடு",
      "te-IN": "మితంగా వినియోగించండి",
      "kn-IN": "ಮಿತವಾಗಿ ಬಳಸಿ",
      "ml-IN": "മിതമായ അളവിൽ",
    },
    "avoid": {
      "hi-IN": "परहेज करें (हानिकारक)",
      "ta-IN": "தவிர்க்கவும்",
      "te-IN": "నిషేధించండి / దూరంగా ఉండండి",
      "kn-IN": "ದೂರವಿರಿ",
      "ml-IN": "ഒഴിവാക്കുക",
    }
  };

  const cleanTextLower = text.toLowerCase().trim();
  if (fallbackDict[cleanTextLower] && fallbackDict[cleanTextLower][targetLang]) {
    return fallbackDict[cleanTextLower][targetLang];
  }

  return text; // Return source text if no translator online
}

/**
 * Text-to-speech using Sarvam AI. Returns Base64 audio string or null.
 */
export async function speakTextSarvam(
  text: string,
  languageCode: string
): Promise<string | null> {
  const apiKey = getSarvamApiKey();
  if (!apiKey) {
    console.log("Sarvam API key not set. Skipping server TTS, will trigger client-side Web Speech synthesis.");
    return null;
  }

  try {
    const response = await axios.post(
      SARVAM_TTS_URL,
      {
        text: text,
        target_language_code: languageCode,
        speaker: "meera", // High-fidelity female voice alias in India
        pitch: 0,
        pace: 1.0,
        loudness: 1.5,
      },
      {
        headers: {
          "api-subscription-key": apiKey,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      }
    );

    if (response.status === 200 && response.data && response.data.audio) {
      return response.data.audio; // returns base64
    }
  } catch (err: any) {
    console.error("Sarvam TTS failed:", err.message);
  }

  return null;
}

/**
 * Speech-to-Text (STT) transcribing user voice audio bytes.
 * Handles audio files as multipart buffer uploads.
 */
export async function transcribeAudioSarvam(
  audioBuffer: Buffer,
  languageCode: string
): Promise<string | null> {
  const apiKey = getSarvamApiKey();
  if (!apiKey) {
    console.warn("Sarvam API Key missing. Skipping STT transcription.");
    return null;
  }

  try {
    // Construct FormData manually for axios Node compatibility
    const form = new FormData();
    form.append("file", audioBuffer, {
      filename: "audio.webm",
      contentType: "audio/webm",
    });
    form.append("model", "saaras:v3");
    form.append("language_code", languageCode);

    const response = await axios.post(SARVAM_STT_URL, form, {
      headers: {
        "api-subscription-key": apiKey,
        ...form.getHeaders(),
      },
      timeout: 15000,
    });

    if (response.status === 200 && response.data && response.data.transcript) {
      return response.data.transcript;
    }
  } catch (err: any) {
    console.error("Sarvam STT failed:", err.response?.data || err.message);
  }

  return null;
}
