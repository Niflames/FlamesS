import React from 'react'
import BurgerOne from './assets/Burger-one.jpg';
import FoodOne from './assets/l.jpg';
import CupCake from './assets/cupcake.jpg';
import Dessert from './assets/Dessert.jpg';
import { motion } from 'framer-motion'

const ThirdComponent = () => {
    return (
        <div
            className='flex w-full h-[200px] max-sm:block  max-lg:w-screen max-lg:h-[220px] m-4 max-sm:m-0 max-lg:m-0'>
            <div className='flex max-sm:block max-sm:m-0 max-lg:block max-lg:m-5  m-5'>
                <img src={FoodOne} alt="" className='rounded-2xl max-sm:p-2 max-sm:rounded-4xl max-sm:relative max-sm:left-[0.1rem] max-lg:relative max-lg:left-[1px] max-lg:w-[400px]'
                    height={300} 
                    width={300}
                />
                <div className='block m-14 max-sm:m-14 max-sm:relative max-sm:left-[-40px] max-lg:m-15  max-lg:relative max-lg:right-14 relative bottom-11 '>
                    <button className="bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105 max-sm:hidden max-lg:hidden">
                        Suscribe
                    </button>
                    <div className='w-[220px] max-lg:w-[250px]'>
                        <h1 className='text-2xl font-bold'>A Culinary Journey: Delicacies</h1>
                        <p className=''>Foie gras, a luxury dish made from the liver of a specially</p>
                    </div>
                </div>
            </div>


            <div className='flex max-sm:block max-sm:m-0 max-lg:block max-lg:m-5  m-4'>
                <img src={CupCake} alt="" className='rounded-2xl max-sm:p-2 max-sm:rounded-4xl max-sm:relative max-sm:left-[0.1rem] max-lg:relative max-lg:left-[1px] max-lg:w-[400px] max-lg:h-[229px] max-sm:block'
                    height={300}
                    width={300}
                />
                <div className='block m-14 max-sm:m-23 max-sm:relative max-sm:left-[-40px] max-lg:m-15 max-lg:relative max-lg:right-14  relative bottom-11'>
                    <button className="bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105 max-lg:hidden">
                        Suscribe
                    </button>
                    <div className='w-[210px] max-lg:w-[250px]'>
                        <h1 className='text-2xl font-bold'>A Culinary Journey: Delicacies</h1>
                        <p className=''>Foie gras, a luxury dish made from the liver of a specially</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ThirdComponent