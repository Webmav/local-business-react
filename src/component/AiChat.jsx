import { GoogleGenAI } from '@google/genai'
import { useState } from 'react';

export default function AiChat() {
    const [memory, setMemory] = useState([])
    const [messages, setMessages] = useState({
        message: "Hi",
    })
    const [responses, setResponses] = useState({
        response: "Hello",
    })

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

        <div className='w-full min-h-[525px] md:min-h-[547px]'>
            <h1> {messages.message} </h1>

            <div>
                <input
                    type="text"
                    name="message"
                    className='border rounded px-3 py-1'
                    value=""
                    onChange={""}
                    placeholder='Type here...'
                />
                
                <button className="border rounded">
                    Send
                </button>
            </div>

            <h1> {responses.response} </h1>
        </div>
    )
}