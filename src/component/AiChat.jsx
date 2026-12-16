import { GoogleGenAI } from '@google/genai'
import { useState } from 'react';

export default function AiChat() {
    const [memory, setMemory] = useState([])
    const [messages, setMessages] = useState([])
    const [responses, setResponses] = useState([])

    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY })
    const mySystemInstructions = `
        <role>
            You are a customer support bot.
        </role>

        <formatting_and_length>
            - Keep resources under 100 words.
        </formatting_and_length>
    `;

    async function aiRun() {
        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: "",
                config: {
                    systemInstruction: mySystemInstructions,
                },
            })
        } catch(err) {
            console.error("Couldn't fetch because of : ", err)
        }
    }

    return(

        <div>
            
        </div>
    )
}