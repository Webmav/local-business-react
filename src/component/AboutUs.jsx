export default function AboutUs() {
    return(
        <div 
            id="about-us"
            className="flex flex-col gap-[12px] items-center px-[75px] scroll-my-[7.5rem] md:scroll-my-[11girem] "
        >
            <h1 className="text-[25px] md:text-[50px] font-bold relative top-[-30px] md:top-[-45px]">Our Story</h1>

            <p className="md:pt-[24px] text-[10px] md:text-[18px] text-center w-[350px] md:w-[1500px] ">
                Fine Food began in Nadapuram with a simple belief: a good meal should feel like being at home. 
                Our recipes come from Malabar kitchens, where spices are ground fresh, rice is cooked with patience, 
                and nobody rushes the flavour.
            </p>

            <p className="md:pt-[24px] text-[10px] md:text-[18px] text-center w-[325px] md:w-[1400px] ">
                We keep things honest. We use local ingredients, cook in small batches, and prepare each dish 
                the way it has been made here for generations. From smoky grilled chicken on fragrant rice to our spicy 
                starters, everything on your table is made with care.
            </p>

            <p className="md:pt-[24px] text-[10px] md:text-[18px] text-center w-[300px] md:w-[1300px] ">
                Today you can find us in Nadapuram, Kallachi, Kozhikode and Thalassery. The warmth is the same 
                in every branch. Come in with family or friends, or order from home, and let us serve you.
            </p>

            <p className="md:pt-[24px] text-[10px] md:text-[18px] ">
                Meals and memories are made here.
            </p>

            <ol className="md:pt-[24px] text-[10px] md:pl-[15px] md:text-[18px] list-disc ">
                <li>Malabari Heritage: time-honoured recipes</li>
                <li>Fresh and Local: ingredients from nearby suppliers</li>
                <li>Four Branches: one taste, wherever you are</li>
            </ol>
        </div>
    )
}