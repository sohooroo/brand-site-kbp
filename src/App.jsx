
import './App.css'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import Brand from './components/sections/Brand'
import More from './components/sections/More'
import Pattern from './components/sections/Pattern'
import Work from './components/sections/Work'
import Collaboration from './components/sections/Collaboration'
import Store from './components/sections/Store'
import Footer from './components/layout/Footer'

function App() {

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Brand/>
        <More/>
        <Pattern/>
        <Work/>
        <Collaboration/>
        <Store/>
      </main>
      <Footer/>
    </>
  )
}

export default App
