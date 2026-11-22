import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function NavBar() {
    const [menuVisible, setMenuVisible] = useState(false);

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
            className="flex justify-between px-[25px] md:px-[75px] py-[12.5px] md:py-[25px] bg-transparent text-white sticky top-0 z-50"
        >
            <NavLink to='/'>
                <h1 className="text-[] md:text-[] font-bold">Fine Food</h1>
            </NavLink>

            <ul 
                id='menu-list' 
                className="flex max-md:hidden max-md:flex-col max-md:absolute max-md:top-[200%] max-md:right-[18%] max-md:bg-white max-md:px-[10px] max-md:py-[10px] max-md:text-black max-md:h-[300px] max-md:w-[250px] max-md:justify-center max-md:items-center"
            >
                <NavLink 
                    to="/menu"
                >
                    <li 
                        className='hover:text-yellow-100'
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Menu</li>
                </NavLink>

                <NavLink 
                    to="/track"
                >
                    <li 
                        className='hover:text-yellow-100'
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Track</li>
                </NavLink>

                <NavLink 
                    to="/contacts"
                >
                    <li 
                        className='hover:text-yellow-100'
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Contacts</li>
                </NavLink>

                <NavLink 
                    to="/about-us"
                >
                    <li 
                        className='hover:text-yellow-100'
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        About us</li>
                </NavLink>

                <NavLink
                    to='/admin/orders'
                    onClick={ () => {
                        alert("Please wait a minute ( you may experience server lag).")
                    } }
                >
                    <li 
                        className='hover:text-yellow-100'
                        onClick={ () => { 
                            setMenuVisible(false)
                            menuListClosing()    
                        } }
                    >
                        Orders</li>
                </NavLink>
            </ul>

            <button
                className="rounded border border-black px-[7.5px] py-[2.5px] hover:bg-red-600 hover:text-yellow-100 max-md:hidden"
                onClick={Order}
            >
                Order
            </button>

            <button 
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