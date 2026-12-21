import { useState, useEffect } from 'react'

export default function AiChatButton() {   

    // const [bgColor, setBgColor] = useState(`bg-green-900`)

    // useEffect(() => {
    //     const menuButton = document.getElementById("menu-button")

    //     function handleScroll() {
    //         const scrolled = window.scrollY 
            
    //         console.log(scrolled)

    //         if(window.getComputedStyle(menuButton).display == "block") {
    //             if(scrolled <= 1560) {
    //                 setBgColor(`bg-transparent`)
    //             } else if(scrolled >= 1560) {
    //                 setBgColor(`bg-green-900`)
    //                 console.log("Hi")
    //             }
    //         } else {
    //             if(scrolled <= 2020) {
    //                 setBgColor(`bg-transparent`)
    //             } else if(scrolled >= 2020) {
    //                 setBgColor(`bg-green-900`)
    //                 console.log("Hi")
    //             }
    //         }

    //     }

    //     handleScroll()

    //     window.addEventListener("scroll", handleScroll)
    //     return () =>  {window.removeEventListener("scroll", handleScroll)}
    // }, [])

    return(
            <div id='ai-chat-button' className={`flex justify-end sticky bottom-[7.5%] md:bottom-[7.5%] right-[7.5%] md:right-[5%] px-[25px] md:px-[50px]`}>
                <button
                    onClick={() => {
                        const aiChat = document.getElementById("ai-chat")
                        const aiChatButton = document.getElementById("ai-chat-button")
                        aiChat.classList.toggle("hidden")
                        aiChatButton.classList.toggle("hidden")
                    }}
                    className="border bg-white rounded-[100dvw] px-4 md:px-5.5 py-2.25 md:py-3.75 text-transparent"
                >
                    0
                </button>
            </div>
    )
}