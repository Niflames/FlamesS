import Icon from './assets/i.png';
import Food from './assets/food.svg';
import SearchIcon from './assets/search.png';
import MenuBar from './assets/menubar.png';
import { useState } from 'react';
import { motion } from 'framer-motion'

const navLinks = [
  { name: 'Food', path: '/' },
  { name: 'Home', path: '/' },
  { name: 'Pages', path: '/pages' },
  { name: 'Blogs', path: '/blogs' },
  { name: 'Support', path: '/support' }
];

const NavBar = () => {
  // State to manage the visibility of the mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to toggle the mobile menu
  const toggleNavbar = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className=''>
      <nav className='flex justify-between items-center w-[89%] m-2'>
        <div className='flex align-items-lg-center'>
          <img
            src={Food}
            height={60}
            width={60}
            alt='Logo'
          />
          <h1 className='m-3 text-2xl'>Taste Quest</h1>
        </div>

        <div className=''>
          <ul
            id='nav-link'
            className={`flex items-center gap-[4vw] text-xl
            max-lg:flex-col max-lg:absolute max-lg:bg-white max-lg:top-[80px] max-lg:left-0 max-lg:w-full
            max-lg:z-50 max-lg:shadow-lg ${isMenuOpen ? 'max-lg:flex' : 'max-lg:hidden'}`}>
            {navLinks.map((link, index) => (
              <li key={index} className='p-4 max-lg:w-full text-center'>
                <a href={link.path} className='hover:text-gray-500'>{link.name}</a>
              </li>
            ))}
            <li>
              <a href="">
                <img src={SearchIcon} alt='Search' />
              </a>
            </li>
            <li>
              <button className="bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105">
                Sign Up
              </button>
            </li>
          </ul>

          <img
            src={MenuBar}
            width={30}
            height={30}
            alt="Menu"
            className='hidden max-lg:block cursor-pointer'
            id='menu-bar'
            onClick={toggleNavbar}
          />
        </div>
      </nav>
    </header>
  );
};

export default NavBar;