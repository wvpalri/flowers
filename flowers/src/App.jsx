import React from 'react'
import Header from './components/header/Header'
import './App.css'
import Katalog from './components/katalog/Katalog'
import Aksya from './components/aksya/Aksya'
import Korobka from './components/korobki/Korobka'
import Footer from './components/footer/Footer'
import Postavchik from './components/postavchik/Postavchik'
import Card from './components/card/Card'

function App() {
  return (
    <div>
        <Header/>
        <Katalog/>
        <Aksya/>
        <Korobka/>
        <Card/>
        <Postavchik/>
        <Footer/>
        
         
    </div>
  )
}

export default App
