import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import BackToTop from '../components/BackToTop/BackToTop'

export default function MainContent  ()
{
    return (
        <>
            <Header/>
                <Outlet/>
            <Footer/>
            <BackToTop/>
        </>
    )
}


