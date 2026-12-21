import { useState } from 'react'

export default function AiChat() {
    const [memory, setMemory] = useState([])
    const [messages, setMessages] = useState({ message: "" })
    const [responses, setResponses] = useState({ response: "" })
    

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


            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify({ contents: updatedHistory })
            })

            const response = await res.json()

            if(chatWindow.contains(thinking)) {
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