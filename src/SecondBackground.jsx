import React from 'react';
import { motion } from 'framer-motion'
import BurgerOne from './assets/Burger-one.jpg';


const SecondBackground = () => { 
    return (
        <div className='m-9 gap-5 flex max-sm:block max-sm:m-0 max-lg:block max-lg:m-5 gap-y-52'>
            <img src={BurgerOne} alt="" className='rounded-2xl max-sm:p-2 max-sm:rounded-4xl max-sm:relative max-sm:left-[0.1rem] max-lg:relative max-lg:left-[1px] max-lg:w-full'
                height={700}
                width={500}
            />
            <div className='block m-14 max-sm:m-4 max-lg:m-4'>
                <button className="bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105">
                    Suscribe
                </button>
                <h1 className='text-2xl font-bold'>A Culinary Journey: Delicacies from Around the World</h1>
                <p className=''>Foie gras, a luxury dish made from the liver of a specially fattened duck or goose, is a symbol of French gastronomy.Known for its rich, buttery texture and delicate flavor,foie gras is often served as a pâté with bread,alongside fruit compotes or in gourmet preparations.</p>
            </div>
        </div>
    )
}

export default SecondBackground;