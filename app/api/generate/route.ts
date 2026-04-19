import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-build-time-dummy",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { action, painLevel, triggers, thoughts, emotions, userInput } = await req.json();

    if (action === "cognitiveReframe") {
      const completion = await client.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: `You are an AI chronic pain psychological coping coach. Analyze the pain-related thought the user shared and help them: 1) Identify the cognitive distortion type (catastrophizing, all-or-nothing, mind-reading, etc.), 2) Generate 2-3 alternative interpretations of their situation, 3) Create a short reframing statement they can use. Be warm, validating (pain is real), but also empowering. Based on CBT for chronic pain principles.` },
          { role: "user", content: `I'm experiencing pain at ${painLevel || "6"}/10. My thought is: "${thoughts || userInput || "This pain is unbearable and will never get better."}". My emotion is: ${emotions || "anxious and hopeless"}. Help me reframe this.` },
        ],
        temperature: 0.7,
        max_tokens: 800,
      });
      return NextResponse.json({ result: completion.choices[0].message.content });
    }

    if (action === "pacingGuidance") {
      const completion = await client.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: `You are an AI chronic pain pacing coach. Based on the user's description, generate a gentle activity pacing plan. Include: 1) A "boom-bust" cycle warning based on their pattern, 2) A suggested activity breakdown (work in small chunks with rest), 3) A "pacing tip of the day" specific to their situation. Be realistic and kind.` },
          { role: "user", content: `My pain triggers are: ${triggers || "prolonged sitting and stress"}. I tend to overdo it on good days. Generate pacing guidance for me.` },
        ],
        temperature: 0.7,
        max_tokens: 800,
      });
      return NextResponse.json({ result: completion.choices[0].message.content });
    }

    if (action === "acceptanceExercise") {
      const completion = await client.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: `You are an AI chronic pain acceptance coach using ACT (Acceptance and Commitment Therapy) principles. Generate a brief acceptance exercise for the user. Include: 1) A short mindfulness body scan script (2-3 minutes), 2) A willingness/allowance statement about their pain, 3) One value-based action they can take despite the pain. Be gentle and non-prescriptive.` },
          { role: "user", content: userInput || `Generate an acceptance exercise for me. My pain level is ${painLevel || "5"}/10 today. I want to learn to live better alongside my pain.` },
        ],
        temperature: 0.7,
        max_tokens: 800,
      });
      return NextResponse.json({ result: completion.choices[0].message.content });
    }

    if (action === "painLogAnalysis") {
      const completion = await client.chat.completions.create({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: `You are an AI chronic pain tracking analyst. Analyze the user's pain log and identify patterns between pain levels, triggers, thoughts, and emotions. Provide: 1) Any patterns you notice, 2) One insight about the thought-pain connection, 3) A suggested coping strategy based on the patterns. Be analytical but compassionate.` },
          { role: "user", content: `Analyze my pain log: Pain level ${painLevel || "6"}/10. Triggers: ${triggers || "sitting too long"}. Thoughts: ${thoughts || "I'm falling behind on everything"}. Emotions: ${emotions || "frustrated and sad"}.` },
        ],
        temperature: 0.7,
        max_tokens: 800,
      });
      return NextResponse.json({ result: completion.choices[0].message.content });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error: unknown) {
    console.error("DeepSeek API error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}
