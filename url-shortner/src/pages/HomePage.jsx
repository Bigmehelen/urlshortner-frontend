import React from 'react'
import Header from '../component/Header'
import SideBar from '../component/SideBar'
import Urlshortner from '../component/urlshortner'
import Footer from '../component/Footer'

const HomePage =()=>{
    return(
        <div>
            <Header/>
            <div>
            <SideBar/>
            <Urlshortner/>
            </div>
            <Footer/>
        </div>
    )
}
export default HomePage;