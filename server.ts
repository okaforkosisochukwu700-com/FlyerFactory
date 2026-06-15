import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Simulated fallback AI content will be used.");
  } else {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
} catch (err) {
  console.error("Failed to initialize GoogleGenAI client:", err);
}

// REST API endpoint: health check
app.get("/api/health", (req, res) => {
  res.json({ status: "alive", hasGeminiKey: !!process.env.GEMINI_API_KEY });
});

// REST API endpoint: Generate creative sermon content utilizing server-side Gemini
app.post("/api/generate-flyer-data", async (req, res) => {
  const { sType, topic, customPrompt } = req.body;
  const targetType = sType || "sunday";
  const targetTopic = topic || "Faith";

  console.log(`Generating flyer content for type=${targetType} topic="${targetTopic}"`);

  // Simple static fallback list just in case Gemini API is not provisioned or fails
  const getStaticFallback = (type: string, keyword: string) => {
    if (type === "revival") {
      return {
        theme: `Power of ${keyword}`,
        scripture: "Joel 2:28-29",
        minister: "Ven. Elochukwu Onyebuchi JP",
        tagline: "Experience the supernatural outpouring on COOU Campus!",
        cta_primary: "Set Reminder",
        cta_secondary: "Share Flyer",
        bgColor1: "#111827", // Dark Slate
        bgColor2: "#f59e0b", // Amber Glow
        raysCount: 16,
        bokehDensity: 25,
        spotlightIntensity: 0.8
      };
    } else if (type === "bible_study") {
      return {
        theme: `Deeper in ${keyword}`,
        scripture: "2 Timothy 2:15",
        minister: "COOU Theological Guild",
        tagline: `Unlocking dynamic dimensional truth of ${keyword}. COOU Uli campus study focus.`,
        cta_primary: "Download Guide",
        cta_secondary: "Copy Verses",
        bgColor1: "#4c0519", // Deep Crimson
        bgColor2: "#ebd471", // Soft Yellow gold
        raysCount: 14,
        bokehDensity: 20,
        spotlightIntensity: 0.7
      };
    } else {
      return {
        theme: `${keyword} to Overcome`,
        scripture: "Hebrews 11:1",
        minister: "COOU Campus Fellowship",
        tagline: "Arise and walk into covenant speed. COOU Uli special.",
        cta_primary: "Join Us",
        cta_secondary: "Invite Someone",
        bgColor1: "#0f172a", // Navy
        bgColor2: "#ebd471", // Gold
        raysCount: 12,
        bokehDensity: 18,
        spotlightIntensity: 0.5
      };
    }
  };

  if (!ai) {
    console.log("No Gemini API client initialized. Returning high-quality contextual fallback.");
    return res.json({ success: true, isSimulated: true, data: getStaticFallback(targetType, targetTopic) });
  }

  try {
    const promptString = `You are a design and theological advisor for Chukwuemeka Odumegwu Ojukwu University (COOU) Uli campus church.
The student congregation is looking for high-impact themes for a ${targetType === "sunday" ? "Sunday Service" : targetType === "bible_study" ? "Monday Bible Study" : "Mid-Week Revival"} booklet.
The user wants a theme centered around: "${targetTopic}".
${customPrompt ? `The user also specifies: "${customPrompt}"` : ""}

Generate a JSON object containing cohesive copy and visualization coordinates:
1. "theme": A short, powerful, modern title (3-5 words, e.g., "Deeper in Grace", "Covenant Realities", "The Undated Covenant", "Apostolic Truths"). Keep it punchy!
2. "scripture": A relevant scripture passage (e.g. "Romans 12:1-2", "2 Timothy 2:15").
3. "minister": The speaker or group. Use "COOU Theological Guild" or "Student Theology Panel" for bible studies, or "Ven. Elochukwu Onyebuchi JP" for revivals, or suggestions for other services.
4. "tagline": A captivating, spiritual tagline directed at university campus students (e.g. "Unveiling systemic dimensions of scriptural truth. COOU Uli.").
5. "cta_primary": Primary text for the promotional button (e.g. "Download Guide", "Set Reminder").
6. "cta_secondary": Secondary promotional action text (e.g. "Copy Verses", "Invite Someone").
7. "bgColor1": Primary dark gradient background color hex string (use crimson e.g. "#4c0519" for bible studies, dark slate e.g. "#111827" or navy e.g. "#0f172a" for others).
8. "bgColor2": Rich secondary glow color hex string (default high contrast gold/amber/orange/yellow e.g. "#ebd471" or "#f59e0b").
9. "raysCount": Integer number of background light beams (between 8 and 24).
10. "bokehDensity": Integer count of background floating particles (between 10 and 40).
11. "spotlightIntensity": Float spotlight alpha value (between 0.3 and 1.0) simulating the spotlights.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptString,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            theme: { type: Type.STRING },
            scripture: { type: Type.STRING },
            minister: { type: Type.STRING },
            tagline: { type: Type.STRING },
            cta_primary: { type: Type.STRING },
            cta_secondary: { type: Type.STRING },
            bgColor1: { type: Type.STRING },
            bgColor2: { type: Type.STRING },
            raysCount: { type: Type.INTEGER },
            bokehDensity: { type: Type.INTEGER },
            spotlightIntensity: { type: Type.NUMBER },
          },
          required: [
            "theme", "scripture", "minister", "tagline", "cta_primary", 
            "cta_secondary", "bgColor1", "bgColor2", "raysCount", "bokehDensity", "spotlightIntensity"
          ]
        }
      }
    });

    const resultText = response.text;
    console.log("Raw Gemini Response received:", resultText);
    
    if (resultText) {
      const parsedData = JSON.parse(resultText.trim());
      return res.json({ success: true, isSimulated: false, data: parsedData });
    } else {
      throw new Error("Empty response text from Gemini API");
    }
  } catch (error: any) {
    console.error("Gemini content generation failed:", error);
    return res.json({
      success: true,
      isSimulated: true,
      error: error.message,
      data: getStaticFallback(targetType, targetTopic)
    });
  }
});

// REST API endpoint: Suggest matching taglines or catchphrases based on sermon theme/topic
app.post("/api/suggest-tagline", async (req, res) => {
  const { theme, type } = req.body;
  const targetTheme = theme || "Divine Restoration";
  const targetType = type || "sunday";

  console.log(`Suggesting matching taglines for theme="${targetTheme}" type=${targetType}`);

  const fallbackSuggestions = [
    `Unlocking divine dimensions of ${targetTheme} on COOU campus.`,
    `A seasonal encounter of dynamic speed, power, and ${targetTheme}.`,
    `Abiding in covenant power: Experiencing ${targetTheme} in Uli campus.`
  ];

  if (!ai) {
    return res.json({ success: true, isSimulated: true, suggestions: fallbackSuggestions });
  }

  try {
    const promptString = `You are a creative theological advisor for Chukwuemeka Odumegwu Ojukwu University (COOU) Uli campus church.
We have a sermon/service with:
- Theme/Sermon Topic: "${targetTheme}"
- Category: "${targetType}" (e.g. sunday service, bible study session, or revival summit)

Provide exactly 3 high-impact, captivating matching taglines or spiritual catchphrases that are beautifully suited to dynamic university campus students. Keep each tagline short (between 8 to 16 words maximum) and punchy.

Generate a JSON object containing a single array:
{
  "suggestions": [
     "Tagline Option 1...",
     "Tagline Option 2...",
     "Tagline Option 3..."
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptString,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
             suggestions: {
               type: Type.ARRAY,
               items: { type: Type.STRING }
             }
          },
          required: ["suggestions"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      const parsed = JSON.parse(resultText.trim());
      return res.json({ success: true, isSimulated: false, suggestions: parsed.suggestions });
    } else {
      throw new Error("Empty response from Gemini API for tagline suggestions");
    }
  } catch (error: any) {
    console.error("Gemini tagline suggestion failed:", error);
    return res.json({
      success: true,
      isSimulated: true,
      error: error.message,
      suggestions: fallbackSuggestions
    });
  }
});

// Configure Vite middleware or production static files
async function serveApp() {
  if (process.env.NODE_ENV !== "production") {
    // Development server with Vite Hot Module Replacement (if enabled in plugin) and dev middle wares
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite development middleware");
  } else {
    // Production serving static files built in 'dist' and backing the App Router
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Mounted production static build assets at path: " + distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FlyerFactory dual-stream app server running on port ${PORT}`);
  });
}

serveApp().catch((err) => {
  console.error("Error starting express + vite server:", err);
});
