import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Initialize GoogleGenAI SDK
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// 1. AI Bike Detection
app.post("/api/gemini/detect", async (req, res) => {
  try {
    const { image } = req.body; // base64 string
    if (!image) {
      return res.status(400).json({ error: "Missing image data" });
    }

    // Clean base64 header
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const imagePart = {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64Data,
      },
    };

    const prompt = `You are an expert motorcycle design and engineering AI. Analyze this motorcycle image. 
Identify the brand (must select one of: 'Yamaha', 'KTM', 'Bajaj', 'Dominar', or 'Other'), the specific model name (e.g. R15 V3, R15 V4, Duke 390, Pulsar NS200, Dominar 400, etc.), and estimate a confidence score from 0.0 to 1.0. 
Determine or estimate its technical specs (engine, power, torque, weight).
Finally, recommend 3 to 5 customized modification categories specifically suited for this motorcycle.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brand: { type: Type.STRING, description: "Brand: Yamaha, KTM, Bajaj, Dominar, or Other" },
            model: { type: Type.STRING, description: "Specific model name, e.g. Duke 390, R15 V4, etc." },
            confidence: { type: Type.NUMBER },
            specs: {
              type: Type.OBJECT,
              properties: {
                engine: { type: Type.STRING },
                power: { type: Type.STRING },
                torque: { type: Type.STRING },
                weight: { type: Type.STRING }
              },
              required: ["engine", "power", "torque", "weight"]
            },
            customSpecs: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 recommended modification categories specifically for this model"
            }
          },
          required: ["brand", "model", "confidence", "specs", "customSpecs"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Detect API error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze motorcycle" });
  }
});

// 2. AI Mod concept generation
app.post("/api/gemini/modify", async (req, res) => {
  try {
    const { model, brand, prompt, preset, image } = req.body;
    
    const systemPrompt = `You are a professional automotive design and custom modification consultant for superbikes. 
Based on the motorcycle model "${brand || 'Unknown'} ${model || 'Bike'}" and the custom design request "${prompt}" (Preset applied: ${preset || 'Custom'}), design a comprehensive modification concept.
Generate a structured JSON response details:
- Applied prompt
- Elaborated professional description of the visual and structural alterations
- Expected mechanical performance modifications (Power gain in HP, Weight reduction in kg, Top speed increase in km/h)
- Cost estimate breakdown for parts & labor (Paint/Wrap, Exhaust system, LED Lighting, Body Kit, and Labor charges).
Choose reasonable cost values in USD ($100 to $1800 depending on complexity).`;

    const contents: any[] = [{ text: systemPrompt }];
    if (image) {
      const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
      contents.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: base64Data
        }
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            promptApplied: { type: Type.STRING },
            description: { type: Type.STRING, description: "Detailed summary of modifications made" },
            performanceChange: {
              type: Type.OBJECT,
              properties: {
                powerGain: { type: Type.STRING },
                weightReduction: { type: Type.STRING },
                topSpeedIncrease: { type: Type.STRING }
              },
              required: ["powerGain", "weightReduction", "topSpeedIncrease"]
            },
            partsBreakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING, description: "Paint, Wrap, Exhaust, Lighting, Body Kit, etc." },
                  item: { type: Type.STRING, description: "Specific part details" },
                  cost: { type: Type.NUMBER },
                  labor: { type: Type.NUMBER }
                },
                required: ["category", "item", "cost", "labor"]
              }
            },
            totalCost: { type: Type.NUMBER }
          },
          required: ["promptApplied", "description", "performanceChange", "partsBreakdown", "totalCost"]
        }
      }
    });

    const aiResult = JSON.parse(response.text || "{}");
    
    // Map custom premium rendering asset depending on brand/preset:
    let imageAfter = "";
    const pLower = (prompt || "").toLowerCase();
    const prLower = (preset || "").toLowerCase();
    const bLower = (brand || "").toLowerCase();
    
    if (prLower.includes("motogp") || pLower.includes("motogp") || pLower.includes("yamaha") || bLower === "yamaha" || prLower.includes("racing")) {
      imageAfter = "hero_bike";
    } else if (prLower.includes("streetfighter") || pLower.includes("duke") || bLower === "ktm" || prLower.includes("ktm") || prLower.includes("gold")) {
      imageAfter = "duke_custom";
    } else {
      imageAfter = "pulsar_custom";
    }

    res.json({
      detectedModel: `${brand || 'Custom'} ${model || 'Superbike'}`,
      brand: brand || 'Custom',
      confidence: 1.0,
      promptApplied: aiResult.promptApplied || prompt,
      description: aiResult.description,
      imageAfter: imageAfter, // We will map this code key on the client to the correct imported image asset
      performanceChange: aiResult.performanceChange,
      partsBreakdown: aiResult.partsBreakdown,
      totalCost: aiResult.totalCost
    });

  } catch (error: any) {
    console.error("Modify API error:", error);
    res.status(500).json({ error: error.message || "Failed to generate modifications" });
  }
});

// 3. AI Tuning Chatbot
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: `You are the Expert AI Tuning Consultant at BikeMod AI, a premium motorcycle custom studio. 
You provide expert, inspiring, and highly specific technical advice on motorcycle customization (styling, wraps, exhaust tuning like Akrapovič and SC Project, aerodynamic body kits, LED lights, ergonomics, track dynamics). 
Address the user in an exciting, premium automotive enthusiast tone. Keep your responses compact, formatted with neat bullets, and highly readable.`,
      },
    });

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chat API error:", error);
    res.status(500).json({ error: error.message || "Failed to contact AI Consultant" });
  }
});


// Vite Dev / Static Assets Handler
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite();
