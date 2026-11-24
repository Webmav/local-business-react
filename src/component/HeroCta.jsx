export default function HeroCta() {
//Function to perform upon clicking order now button.
    function Order() {
        const orderMenu = document.getElementById("order-menu")
        orderMenu.classList.toggle("hidden")
    }

    return(
        <div 
            id='menu' 
            className="py-[25px] scroll-my-[5rem]"
        >
            <div className="flex justify-center">
                <h2 className="font-bold text-xl text-center md:text-2xl my-[15px] max-md:max-w-[300px]">The True Taste of Nadapuram, Crafted for Connoisseurs.</h2>
            </div>

            <div className="flex justify-center">
                <h3 className="max-w-[900px] text-center my-[12.5px] ">
                        Experience the authentic heritage of Malabari cuisine.
                        We blend time-honored recipes with the finest local ingredients to bring unforgettable flavors
                        straight to your table.
                </h3>
            </div>

            <div className="flex justify-center">
                <div className="my-[25px] ">
                    <button className="mx-[12.5px] rounded border border-black px-[10px] py-[2.5px] hover:bg-green-800 hover:text-yellow-100 hover:cursor-pointer active:cursor-default">
                        Explore Our Menu
                    </button>
                
                    <button
                        className="mx-[12.5px] rounded border border-black px-[10px] py-[2.5px] hover:bg-green-800 hover:text-yellow-100 hover:cursor-pointer active:cursor-default"
                        onClick={Order}
                    >
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    )
}