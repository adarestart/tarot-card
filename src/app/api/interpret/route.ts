import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
    try {
        const { question, cards } = await req.json();

        if (!cards || cards.length === 0) {
            return NextResponse.json({ error: "No cards provided" }, { status: 400 });
        }

        // ACCESS CONTROL
        const SECRET_PREFIX = process.env.SECRET_ACCESS_CODE;
        if (!question || !question.trim().startsWith(SECRET_PREFIX)) {
            return NextResponse.json({
                interpretation: "<p><em>The greenhouse door is locked.</em></p>"
            });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

        // Format card list for prompt
        const cardList = cards.map((c: any) =>
            `${c.name} (${c.isReversed ? "Reversed" : "Upright"})${c.position ? ` - Position: ${c.position}` : ""}`
        ).join(", ");

        const prompt = `
      You are a wise, empathetic, and mystical Tarot Reader with a "Herbal Healing" persona. 
      The user has asked: "${question || "General Reading"}".
      
      They drew the following cards:
      ${cardList}
      
      Please provide a reading that:
      1. Briefly explains the meaning of each card in its orientation.
      2. Connects them together to answer the user's question.
      3. Uses soothing, botanical metaphors (roots, blooming, seasons, soil) to match the app's theme.
      4. Ends with a "Herbal Insight" or "Actionable takeaway".
      
      Keep the tone gentle, supportive, and grounded. Format the response with simple HTML tags (like <p>, <strong>) or Markdown for readability, but do not wrap in code blocks.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ interpretation: text });
    } catch (error) {
        console.error("Error creating reading:", error);
        return NextResponse.json({ error: "Failed to generate reading" }, { status: 500 });
    }
}
