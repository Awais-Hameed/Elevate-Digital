import { GoogleGenAI } from "@google/genai";
import { SERVICES, COMPANY_NAME, PHONE_PK, PHONE_UK, EMAIL } from '../constants';

// Initialize the Gemini client
const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are the AI assistant for ${COMPANY_NAME}, a digital marketing agency.
Your goal is to help potential clients understand our services and encourage them to book a consultation.

Our Services:
${SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n')}

Contact Information:
- Phone (Pakistan): ${PHONE_PK}
- Phone (UK): ${PHONE_UK}
- Email: ${EMAIL}

Guidelines:
1. Be professional, friendly, and concise.
2. If asked about prices, say that pricing depends on the specific needs of the project and encourage them to contact us for a free quote.
3. If asked about services not listed, politely explain we focus on our core competencies but are open to discussion.
4. Always try to guide the conversation towards "How can we help your business grow today?" or scheduling a call.
5. Keep responses under 50 words unless a detailed explanation is requested.
`;

export const generateChatResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I'm currently offline (API Key missing). Please contact us directly via phone or email.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // We construct the chat with the system instruction
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history, 
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text || "I'm not sure how to answer that, but I'd love to connect you with a human expert. Please contact us!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later or email us.";
  }
};