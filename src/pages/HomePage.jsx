import AboutUs from '../component/AboutUs'
import Contacts from '../component/Contacts'
import Hero from '../component/Hero'
import HeroCta from '../component/HeroCta'
import SlidingMenu from '../component/SlidingMenu'

export default function HomePage() {
    return(
        <div 
            id='HomePage'
            className="bg-green-900 py-[25px] text-white"
        >
            <Hero />

            <AboutUs />

            <HeroCta />

            <SlidingMenu />

            <Contacts />
        </div>
    )
}