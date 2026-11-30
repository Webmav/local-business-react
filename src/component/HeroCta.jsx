export default function HeroCta() {
//Function to perform upon clicking order now button.
    function Order() {
        const orderMenu = document.getElementById("order-menu")
        orderMenu.classList.toggle("hidden")
    }

    return(
        <div 
            id='menu' 
            className="max-md:px-[25px] py-[25px] scroll-my-[5rem] max-md:relative max-md:top-[-50px]"
        >
            <div className="flex justify-center">
                <h2 className="font-bold text-m text-center md:text-2xl md:my-[15px] max-md:max-w-[300px]">The True Taste of Nadapuram, Crafted for Connoisseurs.</h2>
            </div>

            <div className="flex justify-center">
                <h3 className="max-w-[900px] text-[12px] text-center my-[12.5px] ">
                        Experience the authentic heritage of Malabari cuisine.
                        We blend time-honored recipes with the finest local ingredients to bring unforgettable flavors
                        straight to your table.
                </h3>
            </div>

            <div className="flex justify-center">
                <div className="my-[12px] md:my-[25px] max-md:text-[12px] ">
                    <button className="mx-[12.5px] rounded border border-black px-[4px] md:px-[10px] py-[1.25px] md:py-[2.5px] hover:bg-green-800 active:bg-green-800 hover:text-yellow-100 hover:cursor-pointer active:cursor-default">
                        Explore Our Menu
                    </button>
                
                    <button
                        className="mx-[12.5px] rounded border border-black px-[4px] md:px-[10px] py-[1.25px] md:py-[2.5px] hover:bg-green-800 active:bg-green-800 hover:text-yellow-100 hover:cursor-pointer active:cursor-default"
                        onClick={Order}
                    >
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    )
}