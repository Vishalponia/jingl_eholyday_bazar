import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Services from './components/Services'
import Destinations from './components/destination'
import Globaldest from './components/Globaldest'
import Features from './components/Features'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hotel from "./components/Hotel"
import Contact from './components/Contact'


function App() {
  

  return (
    <>
    <div>
      <Navbar/>
      <Home/>
      <Services/>
      <Destinations/>
      <Globaldest/>
      <Features/>
      <Gallery/>
      <Hotel/>
      <Contact/> 
      <Footer/>
     </div>
    </>
  )
}

export default App
