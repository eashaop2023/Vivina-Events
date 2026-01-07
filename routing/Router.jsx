
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import All from "../components/All";
import PreWedding from '../components/PreWedding';
import EventsandWeddings from "../components/EventsandWeddings";
import Celebraties from '../components/Celebraties';
import OutFitShoots from '../components/OutFitShoots';
import Decorandinteriors from "../components/Decorandinteriors";
import Reception from "../components/Reception";
import Birthdays from "../components/Birthdays";
import Partner from "../headercomponent/Partner";
import Home from "../headercomponent/Home";
import Discoverpaage from "../headercomponent/Discoverpaage";
import OurJourney from '../headercomponent/OurJourney';
import BookingPage from './../homecomponents/BookingPage';
import WeddingPackages from "../homecomponents/WeddingPakages";


export let routes=createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
                {
                index:true,
                element:<Home/>
                },
                {
                    path:"booking",
                    element:<BookingPage/>
                },
                {
                    path:"knowmore",
                    element:<WeddingPackages/>
                },
                {
                    path:"partner",
                    element:<Partner/>
                },
                {
                    path:"ourjourney",
                    element:<OurJourney/>
                },
                {
                    path:"discover",
                    element:<Discoverpaage/>,
                    children:[
                        {
                            index:true,
                            element:<All/>
                        },
                        {
                            path:"eventandweddings",
                            element:<EventsandWeddings/>
                        },
                        {
                            path:"prewedding",
                            element:<PreWedding/>
                        },
                        {
                            path:"clebraties",
                            element:<Celebraties/>
                        },
                        {
                            path:"outfitshoots",
                            element:<OutFitShoots/>
                        },
                        {
                            path:"reception",
                            element:<Reception/>
                        },
                        {
                            path:"birthdays",
                            element:<Birthdays/>
                        },
                        {
                            path:"decorandinteriors",
                            element:<Decorandinteriors/>
                        },]
                },
        ]
    }
])

