import { GoogleGenAI } from "@google/genai";
import { User, PointHistory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePointsStrategy = async (user: User, history: PointHistory[]): Promise<string> => {
  try {
    const historyText = history.map(h => `- ${h.date}: ${h.type === 'earned' ? '+' : '-'}${h.amount} (${h.reason})`).join('\n');
    
    const prompt = `
      You are a loyalty program expert for an e-commerce app called EcoPoints.
      
      User Profile:
      - Name: ${user.name}
      - Current Points: ${user.points}
      - Coupon Count: ${user.coupons}
      
      App Rules (Ways to Earn):
      1. Registration: +20 pts (New User)
      2. Orders: 2% cashback in points
      3. Reviews: +5 pts per review
      4. Daily Check-in: +1 pt
      5. Share on Social: +10 pts
      6. Referral: +50 pts
      7. Birthday: Double points
      8. Surveys: +15 pts
      
      Spending Rules (Ways to Redeem):
      1. 1 Point = $1 USD.
      2. Points can be used to deduct cash directly from orders.
      3. Points can be stacked with coupons.
      
      Recent Point History:
      ${historyText}
      
      The user currently has ${user.points} points. 
      Analyze their spending/earning habits based on the history above and the 8 App Rules provided.
      Provide 3 short, actionable, and creative tips on how they can earn more points (e.g., reminding them to share or do a check-in) or best utilize their current points.
      
      Keep the tone encouraging, professional, and concise.
      Format the output as a simple HTML unordered list (<ul><li>...</li></ul>) so I can render it directly. Do not include markdown ticks.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to analyze points at this time.";
  } catch (error) {
    console.error("Gemini analysis failed", error);
    return "AI analysis is currently unavailable. Please try again later.";
  }
};