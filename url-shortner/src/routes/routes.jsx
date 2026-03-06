import Register from "../auth/register/Register.jsx";
import Login from "../auth/login/login.jsx";
import UrlShortner from "../component/urlshortner.jsx";
import {createBrowserRouter} from "react-router";
import HomePage from '../pages/HomePage.jsx'

const router = createBrowserRouter([
    {
        path:"/",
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