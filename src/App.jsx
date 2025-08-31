import React from 'react'
import Navbar from './Navbar'
import SecondBackground from './SecondBackground'
import ThirdComponent from './ThirdComponent'
import Categories from './Categories'

const App = () => {
  return (
    <>
    <div className='m-6 max-lg:m-0 md:d-block lg:d-flex'>
      <Navbar />
      <SecondBackground />
      <ThirdComponent />
      <Categories />
      {/* <RealisticCandle /> */}
    </div>
    </>
  )
}

export default App