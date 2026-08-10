import '../App.css'
import { useState } from 'react'
import MyNav from './navbar'
import HeroSection from './herosection'
import Props from './props'
import Productsection from './products_section'
import Categories from './categories'
import Enquiries from './enquiries-section'
import Activities from './activities'
import FooterSection from '../footer_section'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MyNav/>
      <HeroSection/>
      <Props/>
      <Productsection/>
      <Categories/>
      <Activities/>
      <FooterSection/>
    </>
  )
}

export default App
