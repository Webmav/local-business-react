export default function Contacts() {
    return(
        <div 
            id="contacts"
            className="flex flex-col md:items-center px-[50px] py-[24px] md:gap-[12px] scroll-my-[5rem] "
        >
            <h1 className="text-yellow-300 text-[8px] md:text-[14px] max-md:text-center">CONTACT</h1>
            <h1 className="font-bold text-[16px] md:text-[28px] max-md:text-center">Get in Touch</h1>
            <h2 className="text-[12px] md:text-[20px] text-green-100 max-md:text-center">We'd love to hear from you. Table bookings and bulk orders welcome.</h2>

            <div className="flex max-md:flex-col gap-[24px] py-[24px] justify-center mx-auto">
                <div className="flex flex-col gap-[12px] md:gap-[24px] bg-white w-[250px] md:w-[600px] h-[306px] md:h-[575px] text-black px-[24px] md:px-[50px] py-[7px] py-[12.5px] rounded-[24px] ">
                    <h1 className="font-bold md:text-[28px] ">Quick contact</h1>

                    <a 
                        href="https://wa.me//971583070144?text=Hi, I'd like to order"
                        className="px-[16px] md:px-[24px] gap-[16px] py-[12px] md:py-[24px] md:gap-[24px] rounded-[18px] bg-yellow-400 flex w-full hover:shadow-[0rem_0rem_1.5rem_black]"
                    >
                        <div className="flex justify-center items-center">
                            <svg className="icon | h-[20px] md:h-[40px] w-[20px] md:w-[40px] ">
                                <use xlinkHref="img/whatsapp.svg#whatsapp-svgrepo-com"></use>
                            </svg>
                        </div>

                        <div>
                            <h1 className="text-green-900 text-[12px] md:text-[20px] font-bold ">WhatsApp Us</h1>
                            <h2 className="text-green-800 text-[8px] md:text-[16px] ">Fastest way to order or book</h2>
                        </div>
                    </a>

                    <a 
                        href="tel:+91939393****"
                        className="px-[16px] md:px-[24px] gap-[16px] py-[12px] md:py-[24px] md:gap-[24px] rounded-[18px] bg-green-800 flex w-full text-white hover:shadow-[0rem_0rem_1.5rem_black]"
                    >
                        <div className="flex justify-center items-center">
                            <svg className="icon | h-[20px] md:h-[40px] w-[20px] md:w-[40px]">
                                <use xlinkHref="img/phone.svg#phone-svgrepo-com"></use>
                            </svg>
                        </div> 

                        <div>
                            <h1 className="text-[12px] md:text-[20px] font-bold ">Call now</h1>
                            <h2 className="text-[8px] md:text-[16px] text-gray-200">+91 939393****</h2>
                        </div>
                    </a>

                    <a 
                        href="mailto:finefood****@gmail.com"
                        className="px-[16px] md:px-[24px] gap-[16px] py-[12px] md:py-[24px] md:gap-[24px] rounded-[18px] border-2 border-green-800 flex w-full text-green-800 hover:shadow-[0rem_0rem_1.5rem_black]"
                    >
                        <div className="flex justify-center items-center">
                            <svg className="icon | h-[20px] md:h-[40px] w-[20px] md:w-[40px]">
                                <use xlinkHref="img/email.svg#email-1-svgrepo-com"></use>
                            </svg>
                        </div>

                        <div>
                            <h1 className="text-[12px] md:text-[20px] font-bold">Email Us</h1>
                            <h2 className="text-[8px] md:text-[16px] text-green-800">fine****@gmail.com</h2>
                        </div>
                    </a>

                    <hr className="border-t border-gray-200"/>

                    <div
                        className="px-[16px] md:px-[24px] gap-[16px] md:gap-[24px] rounded-[18px] flex w-full"
                    >
                        <div className="flex justify-center items-center">
                            <svg className="icon | h-[20px] md:h-[40px] w-[20px] md:w-[40px] ">
                                <use xlinkHref="img/clock.svg#clock-svgrepo-com"></use>
                            </svg>
                        </div>

                        <div>
                            <h1 className="text-[12px] md:text-[20px] font-bold">Opening Hours</h1>
                            <h2 className="text-[8px] md:text-[16px] ">Mon–Sun · 11am – 11pm</h2>
                        </div>
                    </div>
                </div>

                <div>
                    <h1 className="font-bold text-[] md:text-[24px] max-md:text-center">Our Branches</h1>

                    <div className="grid grid-cols-2 max-md:grid-cols-1 ">
                        <a 
                            href="https://www.google.com/maps?cid=15744182683446636236&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF"
                            target="_blank"
                            className="flex flex-col justify-center md:gap-[12px] w-[250px] md:w-[350px] h-[150px] md:h-[250px] md:mx-[12px] my-[6px] md:my-[12px] px-[24px] py-[24px] bg-gray-200 text-black rounded-[12px] hover:shadow-[0rem_0rem_1.5rem_black]"
                        >
                            <div>
                                <svg className="icon | w-[25px] h-[25px]">
                                    <use xlinkHref="img/location-icon.svg#location-svgrepo-com"></use>
                                </svg>
                            </div>

                            <h1 className="font-bold text-[16px] md:text-[24px] ">Nadapuram</h1>
                        
                            <div>
                                <p className="text-green-800 text-[12px] md:text-[16px]">[ Address line ]</p>
                                <p className="text-green-800 text-[12px] md:text-[16px]">+91 93939 3****</p>
                            </div>

                            <h3 className="font-bold text-[12px] md:text-[16px] text-green-900 ">Get directions &#8594;</h3>
                        </a>

                        <a 
                            href="https://www.google.com/maps/place/Kallachi,+Keralam+673506/@11.6869097,75.6730073,16z/data=!3m1!4b1!4m6!3m5!1s0x3ba68034b52c5171:0x67133b5da4e76ad7!8m2!3d11.6863255!4d75.6775363!16s%2Fg%2F1tdz37rm?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            className="flex flex-col justify-center md:gap-[12px] w-[250px] md:w-[350px] h-[150px] md:h-[250px] md:mx-[12px] my-[6px] md:my-[12px] px-[24px] py-[24px] bg-gray-200 text-black rounded-[12px] hover:shadow-[0rem_0rem_1.5rem_black]"
                        >
                            <div className=" ">
                                <svg className="icon | w-[25px] h-[25px]">
                                    <use xlinkHref="img/location-icon.svg#location-svgrepo-com"></use>
                                </svg>
                            </div>

                            <h1 className="font-bold text-[16px] md:text-[24px] ">Kallachi</h1>
                        
                            <div>
                                <p className="text-green-800 text-[12px] md:text-[16px]">[ Address line ]</p>
                                <p className="text-green-800 text-[12px] md:text-[16px]">+91 93939 3****</p>
                            </div>

                            <h3 className="font-bold text-[12px] md:text-[16px] text-green-900 ">Get directions &#8594;</h3>
                        </a>

                        <a
                            href="https://www.google.com/maps/place/Thalassery,+Keralam/@11.7655312,75.4591216,13z/data=!3m1!4b1!4m6!3m5!1s0x3ba4265aa19eeb65:0xf5e6181d3e97d10e!8m2!3d11.7491424!4d75.4890346!16zL20vMDRrdzQx?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank" 
                            className="flex flex-col justify-center md:gap-[12px] w-[250px] md:w-[350px] h-[150px] md:h-[250px] md:mx-[12px] my-[6px] md:my-[12px] px-[24px] py-[24px] bg-gray-200 text-black rounded-[12px] hover:shadow-[0rem_0rem_1.5rem_black]"
                        >
                            <div className=" ">
                                <svg className="icon | w-[25px] h-[25px]">
                                    <use xlinkHref="img/location-icon.svg#location-svgrepo-com"></use>
                                </svg>
                            </div>

                            <h1 className="font-bold text-[16px] md:text-[24px] ">Thalassery</h1>
                        
                            <div>
                                <p className="text-green-800 text-[12px] md:text-[16px]">[ Address line ]</p>
                                <p className="text-green-800 text-[12px] md:text-[16px]">+91 93939 3****</p>
                            </div>

                            <h3 className="font-bold text-[12px] md:text-[16px] text-green-900 ">Get directions &#8594;</h3>
                        </a>

                        <a
                            href="https://www.google.com/maps/place/Kozhikode,+Keralam/@11.2555555,75.7284136,12z/data=!3m1!4b1!4m6!3m5!1s0x3ba65938563d4747:0x32150641ca32ecab!8m2!3d11.2488425!4d75.783921!16zL20vMGZrYmg?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank" 
                            className="flex flex-col justify-center md:gap-[12px] w-[250px] md:w-[350px] h-[150px] md:h-[250px] md:mx-[12px] my-[6px] md:my-[12px] px-[24px] py-[24px] bg-gray-200 text-black rounded-[12px] hover:shadow-[0rem_0rem_1.5rem_black]"
                        >
                            <div className=" ">
                                <svg className="icon | w-[25px] h-[25px]">
                                    <use xlinkHref="img/location-icon.svg#location-svgrepo-com"></use>
                                </svg>
                            </div>

                            <h1 className="font-bold text-[16px] md:text-[24px] ">Kozhikode</h1>
                        
                            <div>
                                <p className="text-green-800 text-[12px] md:text-[16px]">[ Address line ]</p>
                                <p className="text-green-800 text-[12px] md:text-[16px]">+91 93939 3****</p>
                            </div>

                            <h3 className="font-bold text-[12px] md:text-[16px] text-green-900 ">Get directions &#8594;</h3>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}