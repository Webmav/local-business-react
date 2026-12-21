import { Outlet, useRevalidator, useNavigation, useLocation } from 'react-router-dom';
import { supabase } from '../lib/supabase'
import Skeleton from 'react-loading-skeleton';
import { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

import NavBar from '../component/NavBar';
import Footer from '../component/Footer';
import OrderTaking from '../component/OrderTaking';
import AiChatWidgetPack from '../component/AiChatWidgetPack';

export default function MainLayout() {
    const { revalidate } = useRevalidator()
    const navigation = useNavigation()
    const location = useLocation()
    const isLoading = navigation.state === "loading";

    // //Add Order locally
    // async function AddOrder(newOrder) {

    //     const res = await fetch("/api/orders", {
    //         method: "POST",
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify(newOrder)
    //     });
    //     console.log("Order Confirmed");
    //     return;
    // }

    //Add order remotely
    async function AddOrder(newOrder) {
        const { data, error } = await supabase
            .from("orders")
            .insert(newOrder)
            .select()
            .single()

        if(error) {
            console.error("Could not create Order : ", error.message)
            return
        } else {
            revalidate();
        }

        console.log(data)
    }

    return (
        <>
            <NavBar/>
            <OrderTaking addOrderSubmit={ AddOrder }/>
            { isLoading ? 
                ( 
                    ( (navigation.location?.pathname == "/admin/track-orders") ? 
                        (
                            <div className='grid justify-center mx-[50px] my-[50px] min-h-[535px] '>
                                <h1 className='justify-self-center text-3xl my-[25px]'>Orders :</h1>

                                <div className="flex max-md:hidden">
                                    <Skeleton count={1} width={250} height={322.5} className="grid border border-black my-[25px] mx-[25px] px-[15px] py-[10px] " /> 

                                    <Skeleton count={1} width={250} height={322.5} className="grid border border-black my-[25px] mx-[25px] px-[15px] py-[10px] " /> 
                                </div>

                                <div className="flex flex-col md:hidden">
                                    <Skeleton count={1} width={250} height={250} className="grid border border-black my-[25px] mx-[25px] px-[15px] py-[10px] " /> 

                                    <Skeleton count={1} width={250} height={250} className="grid border border-black my-[25px] mx-[25px] px-[15px] py-[10px] " /> 
                                </div>
                            </div>
                        ) :
                        ( <h1>Hi</h1> )
                    )

                ) : 
                <Outlet /> 
            }
            <AiChatWidgetPack />
            <Footer />
        </>
    )
}