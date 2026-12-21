import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

export default function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const [menuVisible, setMenuVisible] = useState(false);

//Check if it's on homepage    
    const isHomePage = location.pathname === "/"

//Changes class after scrolling
    useEffect(() => {
        function handleScroll() {
            const menuButton = document.getElementById("menu-button")

            if(window.getComputedStyle(menuButton).display == "block") {
                if(window.scrollY > 250) {
                    setIsScrolled(true);
                } else {
                    setIsScrolled(false)
                }
            } else {
                if(window.scrollY > 750) {
                    setIsScrolled(true);
                } else {
                    setIsScrolled(false)
                }
            }
        }

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll)
    }, [location.pathname])

//Classes of navbar gets changed according to scroll
    function getNavbarClasses() {
        if(isScrolled) {
            return 'bg-white'
        }
        if(isHomePage) {
            return 'bg-transparent'
        }

        return 'bg-black'
    }

//Classes of logo gets changed according to scroll
    function getLogoClasses() {
        if(isScrolled) {
            return 'hover:text-white text-grey-100'
        }
        if(isHomePage) {
            return 'text-white'
        }

        return 'text-white'
    }

//Classes of menu gets changed according to scroll
    function getMenuClasses() {
        if(isScrolled) {
            return 'md:hover:white md:text-grey-900'
        }
        if(isHomePage) {
            return 'md:text-white'
        }
        return 'md:text-white'
    }


//Function to perform upon clicking order button in the navigation
    function Order() {
        const orderMenu = document.getElementById("order-menu")
        orderMenu.classList.toggle("hidden")
    }

//Function to open and close menu lists
    function menuListOpening() {
        const menuList = document.getElementById("menu-list")
        menuList.classList.remove("max-md:hidden")    
    }
    function menuListClosing() {
        const menuList = document.getElementById("menu-list")
        menuList.classList.add("max-md:hidden")    
    }


    return(
        <nav
            id="nav"
            className={`flex justify-between px-[25px] md:px-[75px] py-[12.5px] md:py-[25px] sticky top-0 z-50 shadow-[0rem_-1.8rem_4rem_0rem_black] ${getNavbarClasses()}`}
        >
            <NavLink to='/'>
                <h1 className={`text-[18px] md:text-[28px] font-bold ${getLogoClasses()}`}>Fine Food</h1>
            </NavLink>

            <ul 
                id='menu-list' 
                className="flex max-md:justify-center items-center font-bold max-md:rounded-[12px] max-md:hidden max-md:flex-col max-md:absolute max-md:top-[200%] max-md:right-[18%] max-md:bg-white max-md:px-[10px] max-md:py-[10px max-md:z-150 max-md:text-black max-md:h-[300px] max-md:w-[250px] max-md:shadow-[0rem_0rem_1rem_black]"
            >
                <a 
                    href="/#"
                >
                    <li 
                        className={`${getMenuClasses()}`}
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Home</li>
                </a>

                <a 
                    href="/#about-us"
                >
                    <li 
                        className={` ${getMenuClasses()} `}
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        About us</li>
                </a>

                <a 
                    href="/#menu"
                >
                    <li 
                        className={` ${getMenuClasses()} `}
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Menu</li>
                </a>

                <a 
                    href="/#contacts"
                >
                    <li 
                        className={` ${getMenuClasses()} `}
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Contacts</li>
                </a>

                <NavLink
                    to='/admin/track-orders'
                >
                    <li 
                        className={` ${getMenuClasses()} `}
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Track Orders</li>
                </NavLink>

                <button
                    className={`text-[] md:text-[24px] font-bold rounded px-[7.5px] py-[2.5px] md:hover:bg-green-800 md:active:md:bg-green-900 ${getMenuClasses()} active:md:text-white`}
                    onClick={() => {
                        setMenuVisible(false)
                        menuListClosing()
                        Order()
                    }}
                >
                    Order
                </button>
            </ul>

            <button 
                id='menu-button'
                className="md:hidden"
                onClick={ () => { 
                    if(menuVisible) {
                        setMenuVisible(false) 
                        menuListClosing()  
                    } else {
                        setMenuVisible(true)   
                        menuListOpening()                
                    }
                } }
            >
                { 
                    (menuVisible) 
                    ?  
                        (
                            <svg className="icon | w-[21px] h-[22px] fill-white" id='close-icon'>
                                <use xlinkHref="/img/menu-icons.svg#close-icon"></use>
                            </svg> 
                        )
                    :
                        ( 
                            <svg className="icon | w-[21px] h-[22px] fill-white" id='burger-icon'>
                                <use xlinkHref="/img/menu-icons.svg#burger-icon"></use>
                            </svg> 
                        )
                }

            </button>
        </nav>
    )
}

//pepsi = small quantity hide