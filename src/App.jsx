import React from 'react'
import NavBar from './components/NavBar'
import LandingPage from './components/LandingPage'
import Marque from './components/Marque'
import "./index.css"
import About from './components/About'
import Eyes from './components/Eyes'
import Featured from './components/Featured'
import Footer from './components/Footer'
import LastPage from './components/LastPage'


const App = () => {
  return (
    <>
     <div className='main'>
        <div className="page1">
          <NavBar />
          <LandingPage />
        </div>
        <div className="page2">
          <Marque />
          <About />
        </div>
        <div className="page3">
          <Eyes />
        </div>
        <div className="page4">
          <Featured />
          
        </div>
        <div className="page5">
          <Footer />
        </div>
        <div className="page6">
          <LastPage />
        </div>
     </div>
    </>
   
  )
}

export default App
