import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Helper to instantiate Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API endpoint for generating video SEO
app.post("/api/generate-seo", async (req, res) => {
  try {
    const {
      topic,
      details,
      platform = "youtube",
      tone = "viral",
      targetAudience = "General Audience",
      language = "English",
      includeTimestamps = true,
    } = req.body;

    if (!topic || typeof topic !== "string" || !topic.trim()) {
      return res.status(400).json({ error: "Video topic is required." });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are an elite Video SEO Strategist and Growth Marketer for top YouTube creators, TikTok influencers, and media agencies. 
Your task is to analyze the video topic and details provided by the user, and generate high-converting, search-optimized SEO metadata tailored for ${platform.toUpperCase()} in ${language} language.

The metadata must include:
1. 5 High-CTR Video Titles formatted specifically for ${platform} (varying styles: High CTR, Keyword Heavy, Curiosity Hook, Short & Punchy, Question Format).
2. A comprehensive, search-optimized Description (Hook, Summary, Timestamps/Chapters if applicable, Call To Action, Hashtags, and a pre-assembled fullFormattedText).
3. Strategic Tags & Keywords (Primary keywords, Secondary keywords, Long-tail keywords, a comma-separated list formatted for direct copy paste, character counts).
4. Top trending Hashtags.
5. 3 Visual Thumbnail Ideas (Concept, Text Overlay, Visual Elements, Color Palette array, and an AI Image Generation prompt for Midjourney/Imagen).
6. SEO & Viral Growth Analysis (SEO score out of 100, readability score, search intent, key recommendations, best posting time tip, target keywords).
7. 3 Spoken Hook Ideas for the opening 5 seconds of the video.

Ensure all outputs are highly engaging, non-spammy, and follow the latest algorithmic best practices for ${platform}.
Return strictly valid JSON matching the specified schema. Do not include markdown code block syntax inside the json values.`;

    const prompt = `
Video Topic: ${topic}
Video Details / Context: ${details || "Standard video content about " + topic}
Target Platform: ${platform}
Desired Tone: ${tone}
Target Audience: ${targetAudience}
Output Language: ${language}
Include Timestamps: ${includeTimestamps ? "Yes" : "No"}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  type: {
                    type: Type.STRING,
                    description: "High CTR, Keyword Heavy, Curiosity Hook, Short & Punchy, or Question Format"
                  },
                  characterCount: { type: Type.INTEGER },
                  score: { type: Type.INTEGER, description: "Score from 1 to 100" },
                  explanation: { type: Type.STRING }
                },
                required: ["title", "type", "characterCount", "score", "explanation"]
              }
            },
            description: {
              type: Type.OBJECT,
              properties: {
                hook: { type: Type.STRING },
                summary: { type: Type.STRING },
                timestamps: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      label: { type: Type.STRING }
                    },
                    required: ["time", "label"]
                  }
                },
                callToAction: { type: Type.STRING },
                hashtags: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                fullFormattedText: { type: Type.STRING }
              },
              required: ["hook", "summary", "callToAction", "hashtags", "fullFormattedText"]
            },
            tags: {
              type: Type.OBJECT,
              properties: {
                primary: { type: Type.ARRAY, items: { type: Type.STRING } },
                secondary: { type: Type.ARRAY, items: { type: Type.STRING } },
                longtail: { type: Type.ARRAY, items: { type: Type.STRING } },
                commaSeparatedList: { type: Type.STRING },
                totalCharacterCount: { type: Type.INTEGER }
              },
              required: ["primary", "secondary", "longtail", "commaSeparatedList", "totalCharacterCount"]
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            thumbnailIdeas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  concept: { type: Type.STRING },
                  textOverlay: { type: Type.STRING },
                  visualElements: { type: Type.STRING },
                  colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
                  aiImagePrompt: { type: Type.STRING }
                },
                required: ["concept", "textOverlay", "visualElements", "colorPalette", "aiImagePrompt"]
              }
            },
            seoAnalysis: {
              type: Type.OBJECT,
              properties: {
                seoScore: { type: Type.INTEGER },
                readabilityScore: { type: Type.INTEGER },
                searchIntent: { type: Type.STRING },
                keyRecommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
                bestPostingTimeTip: { type: Type.STRING },
                targetKeywords: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["seoScore", "readabilityScore", "searchIntent", "keyRecommendations", "bestPostingTimeTip", "targetKeywords"]
            },
            viralHooks: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["titles", "description", "tags", "hashtags", "thumbnailIdeas", "seoAnalysis", "viralHooks"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response generated from Gemini AI.");
    }

    const data = JSON.parse(resultText);
    res.json({
      success: true,
      data: {
        ...data,
        topic,
        platform,
        tone,
        createdAt: new Date().toISOString()
      }
    });
  } catch (err: any) {
    console.error("Error generating video SEO:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Failed to generate video SEO metadata."
    });
  }
});

// Start Express server with Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
