import Header from './Header'
import Footer from './Footer'
import Home from '../pages/Home'
import Messages from '../pages/Messages'
import LogIn from '../pages/LogIn'
import Help from '../pages/Help'
import Contact from '../pages/Contact'
import ProfileDetails from '../pages/ProfileDetails'
import Swipe from '../pages/Swipe'
import { BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';
import ApplicationHistory from '../pages/ApplicationHistory'


export default function Router(){
    const Layout = () =>{
        return(
          <>
            <Header />
            <Outlet />
            <Footer />
        </>
        )
    }

    const BrowserRoutes = () => {
      return(
        <BrowserRouter>
          <Routes>
            <Route path="/logIn" element={<LogIn />} />

            <Route path="/" element={<Layout />}>
              <Route path="/" element={<Home />}/>
              <Route path="Help/" element={<Help />}/>
              <Route path="contact-us" element={<Contact />} />
              <Route path="messages/:id" element={<Messages />}/>
              <Route path="swipe/:id" element={<Swipe />}/>
              <Route path="userDetails/:id" element={<ProfileDetails />}/>
              <Route path="applicationHistory/:id" element={<ApplicationHistory />}/>
            </Route>
          </Routes>
        </BrowserRouter>        
      )
    }

    return (
        <BrowserRoutes />
    )
     
}