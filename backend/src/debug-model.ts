
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AskResultSchema } from "./schema";
import { loadEnv } from "./env";

loadEnv();

async function runDebug() {
  console.log("1. Initializing Model (gemini-flash-latest)...");
  const model = new ChatGoogleGenerativeAI({
      model: "gemini-flash-latest",
      temperature: 0,
  });

  try {
    console.log("\n2. Testing Basic Text Generation...");
    const basicRes = await model.invoke("Say 'Hello Debug' and nothing else.");
    console.log("Basic Generation Result:", basicRes.content);
  } catch (err: any) {
    console.error("Basic Generation Failed:", err);
  }

  try {
    console.log("\n3. Testing Structured Output...");
    const structured = model.withStructuredOutput(AskResultSchema);
    const structRes = await structured.invoke([
        { role: "user", content: "Summarize: 'The sky is blue'. Return summary and confidence." }
    ]);
    console.log("Structured Output Result:", structRes);
  } catch (err: any) {
    console.error("Structured Output Failed:", err);
  }
}

runDebug();
