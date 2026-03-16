import Register from "../auth/register/Register.jsx";
import Login from "../auth/login/login.jsx";
import UrlShortner from "../component/urlshortner.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import {createBrowserRouter} from "react-router";
import HomePage from '../pages/HomePage.jsx'

const router = createBrowserRouter([
    {
        path:"/",
        element: <LandingPage/>
    },
    {
        path: "/register",
        element: <Register/>
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/urlshortner",
        element: <UrlShortner/>
    },
    {
        path: "/home",
        element: <HomePage/>
    }
])

export default router;