import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import BrowseRange from '../components/BrowseRange'
import Products from '../components/Products'
import RoomInspiration from '../components/RoomInspiration'
import FurnitureGallery from '../components/FurnitureGallery'
import Footer from '../components/Footer'



function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <BrowseRange/>
      <Products/>
      <RoomInspiration/>
      <FurnitureGallery/>
      <Footer/>
    </>
  )
}

export default Home
