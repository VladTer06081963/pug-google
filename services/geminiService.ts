import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Message, Role } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const streamGeminiResponse = async (
  messages: Message[],
  modelName: string,
  onChunk: (text: string) => void
): Promise<void> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Filter out system messages from the history passed to chat, 
  // as system instruction is set in the config.
  const history = messages
    .filter(m => m.role !== Role.SYSTEM)
    .map(m => ({
      role: m.role,
      parts: [{ text: m.content }],
    }));

  // We want to send the whole history minus the very last user message 
  // to 'start' the chat history, then sendMessageStream with the last one.
  // However, simpler is to just use sendMessageStream with the history provided if using startChat
  // But strictly using the SDK guidelines:
  
  const chat = ai.chats.create({
    model: modelName,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
    history: history.slice(0, -1), // All except the new message
  });

  const lastMessage = messages[messages.length - 1];
  
  try {
    const resultStream = await chat.sendMessageStream({ 
        message: lastMessage.content 
    });

    for await (const chunk of resultStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
            onChunk(c.text);
        }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
