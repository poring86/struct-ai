import { loadEnv } from "./env";

loadEnv();

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  console.error("No GOOGLE_API_KEY found in .env");
  process.exit(1);
}

async function listModels() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  console.log(`Fetching models from ${url}...`);
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error) {
        console.error("API Error:", data.error);
    } else {
        console.log("Available Models:");
        if (data.models) {
            data.models.forEach((m: any) => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes("generateContent")) {
                     console.log(`- ${m.name} (${m.displayName})`);
                }
            });
        } else {
            console.log("No models found in response:", data);
        }
    }
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

listModels();
