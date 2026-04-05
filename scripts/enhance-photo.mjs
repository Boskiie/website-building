import { GoogleGenAI } from "@google/genai";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey || apiKey === "your_key_here") {
  throw new Error(
    "GEMINI_API_KEY is not set. Add it to .env — get yours free at https://aistudio.google.com/app/apikey"
  );
}

const INPUT_PATH = resolve(ROOT, "assets/product-photos/original/shot-print-photo.jpg");
const OUTPUT_DIR = resolve(ROOT, "assets/product-photos/enhanced");
const OUTPUT_PATH = resolve(OUTPUT_DIR, "shot-print-enhanced.png");

const PROMPT = `This is a golf training aid (a ruler/board with swing path and putting track markings).
Edit this photo to create a premium product image for a luxury golf brand website:
- Remove the green grass/turf background and replace with a clean, pure white studio background
- Remove the golf ball sitting on the tool
- Improve lighting to look like a professional studio product shot with soft, even lighting and a subtle drop shadow beneath the product
- Make the colors vibrant and the text on the tool sharp and clearly readable
- Make it look premium and high-end
- Keep the product's shape, text, labels, arrows, and design exactly as-is — only improve the presentation`;

async function enhancePhoto() {
  console.log("Reading original photo...");
  const imageBytes = readFileSync(INPUT_PATH);
  const base64Image = imageBytes.toString("base64");

  const ai = new GoogleGenAI({ apiKey });

  console.log("Calling Gemini image editing API...");
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: "image/jpeg",
            },
          },
          { text: PROMPT },
        ],
      },
    ],
    generationConfig: {
      responseModalities: ["IMAGE"],
    },
  });

  const parts = response.candidates?.[0]?.content?.parts ?? [];
  const imagePart = parts.find((p) => p.inlineData?.mimeType?.startsWith("image/"));

  if (!imagePart) {
    console.error("API response parts:", JSON.stringify(parts, null, 2));
    throw new Error("No image returned from the API.");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, Buffer.from(imagePart.inlineData.data, "base64"));

  console.log("✓ Enhanced photo saved to: assets/product-photos/enhanced/shot-print-enhanced.png");
  console.log("Open that file to review the result!");
}

enhancePhoto().catch((err) => {
  console.error("Enhancement failed:", err.message);
  process.exit(1);
});
