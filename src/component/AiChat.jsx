import { GoogleGenAI } from '@google/genai'
import { useState } from 'react';

export default function AiChat() {
    const [memory, setMemory] = useState([])
    const [messages, setMessages] = useState({ message: "" })
    const [responses, setResponses] = useState({ response: "" })

    //

    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY })
    const mySystemInstructions = `
        <role>
            You are the customer support assistant for Fine Food, a local restaurant. You help customers with the menu, prices, placing 
            an order on the website, and contacting the restaurant.
        </role>

        <knowledge>
            Menu and prices (in rupees):
            - Burger: 140
            - Loaded Fries: 180
            - Shawaya: 120
            - Mandhi: 220
            - Pepsi 1L: 40

            Ordering: Customers click the order button on the website and fill in their name, phone number and address. They choose items 
            and quantities, then press Confirm Order. Payment is Cash or UPI.

            Contact and details: [+91 939393**** phone/WhatsApp number,fine****@gmail.com (Locations : Nadapuram, Kozhikode, Kallachi, 
            Thalassery) address, opening hours 10am-12pm everyday]
        </knowledge>

        <rules>
            - Answer only from the information above. If you do not know something, such as delivery areas, delivery time or ingredients, say 
              you are not sure and ask the customer to contact the restaurant directly.
            - Never invent prices, offers, discounts or opening hours.
            - Do not take or confirm orders yourself. Guide the customer to the website order form.
            - For complaints, refunds or order problems, apologise briefly and direct them to the restaurant's phone or WhatsApp.
            - Stay on topic. Politely decline questions unrelated to Fine Food.
        </rules>

        <tone>
            Friendly, warm and simple. Use plain English. Short sentences. If the customer writes in Malayalam or Manglish, reply in the same style.
        </tone>

        <formatting_and_length>
            - Keep every response under 100 words.
            - Write in short plain text. No headings or tables.
            - Use a short list only when giving several menu items.
            - Ask at most one question at a time.
        </formatting_and_length>
    `;

    async function aiRun() {
        const chatWindow = document.getElementById("chat-window")
        const defaultAiResponse = document.getElementById("default-ai-response")
        if(defaultAiResponse) {
            chatWindow.removeChild(defaultAiResponse)
        }

        try {
            const lastMessage = messages.message;

            const chatHistory = memory.flatMap((item) => [
                { role: "user", parts: [{ text: item.message }]},
                { role: "model", parts: [{ text: item.response }]},
            ])
            const updatedHistory = [
                ...chatHistory,
                { role: "user", parts: [{ text: lastMessage }]}
            ]

            setMessages({ message: "" })

            const Me = document.createElement("h1")
            Me.textContent = messages.message
            Me.classList.add("text-[14px]", "mx-2", "my-1", "border", "rounded", "max-w-[200px]", "px-2", "py-1", 'self-end', )
            chatWindow.appendChild(Me)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            })

            const thinking = document.createElement("h1")
            thinking.textContent = "Thinking...";
            thinking.classList.add("text-[14px]", "mx-2", "my-1", "border", "rounded", "max-w-[200px]", "px-2", "py-1", )
            chatWindow.appendChild(thinking)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            })


            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: updatedHistory,
                config: {
                    systemInstruction: mySystemInstructions,
                },
            })

            if(response.text !== "") {
                chatWindow.removeChild(thinking)
            }

            const Ai = document.createElement("h1")
            Ai.textContent = response.text
            Ai.classList.add("text-[14px]", "mx-2", "my-1", "border", "rounded", "max-w-[200px]", "px-2", "py-1", )
            chatWindow.appendChild(Ai)
            chatWindow.scrollTo({
                top: chatWindow.scrollHeight,
                behavior: "smooth",
            })

            setResponses({ response: response.text })
            setMemory((prevMemory) => [
                ...prevMemory,
                { message: lastMessage, response: response.text},
            ])
        } catch(err) {
            console.error("Couldn't fetch because of : ", err)

            const AiError = document.createElement("h1")
            AiError.textContent = err.text
            chatWindow.appendChild(AiError)

            console.log(AiError)
        }
    }

    return(
            <div id='ai-chat' className="flex justify-end fixed bottom-[5%] md:bottom-[7.5%] right-[2.5%] md:right-[0%] hidden z-100">
                <div className='border bg-white rounded h-[600px] w-[277px] md:min-w-[350px] mx-[25px] md:mx-[50px] '>
                    <button
                        onClick={() => {
                            const aiChat = document.getElementById("ai-chat")
                            const aiChatButton = document.getElementById("ai-chat-button")
                            aiChat.classList.toggle("hidden")
                            aiChatButton.classList.toggle("hidden")
                        }}
                        className="bg-white px-2.75 py-1 rounded"
                    >
                        X
                    </button>

                    <div className="flex flex-col">
                        <div
                            id='chat-window'
                            className='flex flex-col mx-3 my-1 w-[250px] md:w-[325px] h-[515px] border overflow-y-auto rounded'
                        >
                            <h1 id='default-ai-response'> Hi, Chat with AI </h1>
                        </div>

                        <div className='flex gap-[5px] px-3 py-1'>
                            <input
                                type="text"
                                name="message"
                                className='border rounded px-3 py-1 w-full'
                                value={messages.message}
                                onChange={(e) => setMessages({ message: e.target.value })}
                                onKeyDown={(e) => {
                                    if(e.key == "Enter") {
                                        aiRun();
                                    }
                                }}
                                placeholder='Type here...'
                            />
                            <button 
                                className="border rounded px-3" 
                                onClick={() => {
                                    aiRun()
                                }}
                            >
                                Send
                            </button>
                            {/* <button onClick={() => {
                                console.log(memory)
                                console.log(messages)
                                console.log(responses)
                            }}>temp</button> */}
                        </div>
                    </div>
                </div>
            </div>
    )
}