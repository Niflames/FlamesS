import React, { useState } from "react";
import { motion } from "framer-motion";
import ChefOne from "./assets/chef-one.jpeg";
import ChefTwo from "./assets/chef-two.jpeg";
import ChefThree from "./assets/chef-three.jpeg";
import foodSvg from "./assets/food.svg";
import reactSvg from "./assets/react.svg";
import facebookSvg from "./assets/facebook-color-svgrepo-com.svg";
import pinterestSvg from "./assets/pinterest-color-svgrepo-com.svg";
import linkedinSvg from "./assets/linkedin-svgrepo-com.svg";
const imageData = {
  interContinental: [
    "https://images.unsplash.com/photo-1528451635828-f28cd48439a7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29udGluZW50YWwlMjBjdWlzaW5lfGVufDB8fDB8fHww",
    "https://plus.unsplash.com/premium_photo-1664391861823-0108d5b5fe87?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29udGluZW50YWwlMjBjdWlzaW5lfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1592119747782-d8c12c2ea267?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNvbnRpbmVudGFsJTIwY3Vpc2luZXxlbnwwfHwwfHx8MA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1664391874754-39fe79e23900?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    "https://plus.unsplash.com/premium_photo-1664472682525-0c0b50534850?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
  ],
  grills: [
    "https://plus.unsplash.com/premium_photo-1663036447682-8f0d918adbed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1527324688151-0e627063f2b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1700077103136-9b516d7ed412?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIyfHx8ZW58MHx8fHx8",
    "https://plus.unsplash.com/premium_photo-1661419883163-bb4df1c10109?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI4fHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1628294895950-9805252327bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D",
    "https://plus.unsplash.com/premium_photo-1663012872761-33dd73e292cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D",
  ],
  pastries: [
    "https://images.unsplash.com/photo-1657314100759-9549d7772298?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
    "https://plus.unsplash.com/premium_photo-1675871810360-932ba768e5db?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1727290894317-e1cd142a5043?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
    "https://images.unsplash.com/photo-1716393263758-b7a8fe876764?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1710971695085-dcf98fd2f56a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
    "https://images.unsplash.com/photo-1638199023658-1c771bafafda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D",
  ],

  smoothies: [
    "https://plus.unsplash.com/premium_photo-1663089587926-ff5a03d17b48?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1663089848541-cbf36438f130?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8",
    "https://plus.unsplash.com/premium_photo-1681826664053-5f50e4a0c513?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=2016&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1643094263180-9ca517fe03b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D",
    "https://images.unsplash.com/flagged/photo-1565192835791-7b3069d9eea4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8",
  ],

  africanDishes: [
    "https://i.pinimg.com/474x/9b/e2/4f/9be24fbf1f6813408e8abe29e4699dc1.jpg",
    "https://i.pinimg.com/474x/7b/b2/e2/7bb2e29fe1fb7cb9c2205d331734e492.jpg",
    "https://i.pinimg.com/474x/03/bc/21/03bc21b4d8a1e3184f4d6deb68ef3769.jpg",
    "https://i.pinimg.com/474x/04/56/9b/04569bf525c42ca32653e909cef022fb.jpg",
    "https://i.pinimg.com/474x/b4/41/b7/b441b74f7335e11520beec74f3b7aacd.jpg",
    "https://i.pinimg.com/474x/60/49/9f/60499fb2200a0f09832af10b2593b7f9.jpg",
  ],

  asianDishes: [
    "https://i.pinimg.com/enabled/474x/2c/79/7c/2c797cf9048f50616ff008f09aff8971.jpg",
    "https://plus.unsplash.com/premium_photo-1700746098327-f11a83735f6d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QXNpYW4lMjBEaXNoZXN8ZW58MHx8MHx8fDA%3D",
    "https://plus.unsplash.com/premium_photo-1700746099289-08f4b0424e1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.cm3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D",
    "https://i.pinimg.com/564x/97/14/4a/97144aecff0b6bdb1e635cb2b631b707.jpg",
    "https://images.unsplash.com/photo-1503764654157-72d979d9af2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D",
    "https://i.pinimg.com/enabled/474x/97/44/22/974422d8e6b4eba5a7fe43b9e12f55e9.jpg",
  ],
};

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState("interContinental");

  const imageContainerVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { delay: 0.1, duration: 0.6 } },
    exit: { opacity: 0, transition: { duration: 0.5 } },
  };

  const gridSquareVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  return (
    <div className="max-sm:absolute max-sm:top-[1500px] max-lg:absolute max-lg:bottom-[-1900px]">
      <div className="">
        <div className="p-9 max-lg:m-[-100px] max-lg:my-[-60px] max-lg:mx-[200px] max-sm:m-0">
          <h1 className="text-center my-2 max-sm:my-2 text-5xl max-sm:m-0">
            Browse by Categories
          </h1>
          <p className="text-center">See a category of different foods</p>
        </div>
      </div>
      <div>
        <div className="p-8 max-sm:p-5 max-sm:m-0">
          {/* Category Buttons */}
          <div
            initial={{ opacity: 0, rotateX: "80deg" }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 2 }}
            className="flex space-x-4 mb-8 max-sm:size-9 max-sm:w-0"
          >
            <button
              whileTap={{ scale: 0.9 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#d1d5db",
                color: "white",
              }}
              transition={{ bounceDamping: 10, bounceStiffness: 600 }}
              // transition={{ duration: 2, }}
              onClick={() => setSelectedCategory("interContinental")}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === "interContinental"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              } bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105`}
            >
              InterContinental
            </button>
            <button
              whileTap={{ scale: 0.9 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#d1d5db",
                color: "white",
              }}
              transition={{ bounceDamping: 10, bounceStiffness: 600 }}
              onClick={() => setSelectedCategory("grills")}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === "grills"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              } bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105`}
            >
              Grills
            </button>
            <button
              whileTap={{ scale: 0.9 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#d1d5db",
                color: "white",
              }}
              transition={{ bounceDamping: 10, bounceStiffness: 600 }}
              onClick={() => setSelectedCategory("pastries")}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === "pastries"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              } bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105`}
            >
              Pastries
            </button>

            <button
              whileTap={{ scale: 0.9 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#d1d5db",
                color: "white",
              }}
              transition={{ bounceDamping: 10, bounceStiffness: 600 }}
              onClick={() => setSelectedCategory("smoothies")}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === "smoothies"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              } bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105 max-sm:hidden`}
            >
              Smoothies
            </button>

            <button
              whileTap={{ scale: 0.9 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#d1d5db",
                color: "white",
              }}
              transition={{ bounceDamping: 10, bounceStiffness: 600 }}
              onClick={() => setSelectedCategory("africanDishes")}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === "africanDishes"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              } bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105 max-sm:hidden`}
            >
              African Dishes
            </button>

            <button
              whileTap={{ scale: 0.9 }}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#d1d5db",
                color: "white",
              }}
              transition={{ bounceDamping: 10, bounceStiffness: 600 }}
              onClick={() => setSelectedCategory("asianDishes")}
              className={`px-4 py-2 rounded-lg ${
                selectedCategory === "asianDishes"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              } bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-1 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105 max-sm:hidden`}
            >
              Asian Dishes
            </button>
          </div>

          {/* Animated grid */}
          <div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {imageData[selectedCategory].map((image, index) => (
              <div
                key={index}
                initial={{ opacity: 0, rotateX: "80deg" }}
                whileInView={{ opacity: 1, rotateX: 0 }}
                transition={{
                  duration: 0.3,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
                className="w-full max-sm:w-[335px] h-60 rounded-lg overflow-hidden shadow-lg"
              >
                <img
                  src={image}
                  alt="food"
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
          delay: 1.9,
        }}
        className="m-11 flex justify-between max-lg:m-6 max-sm:block max-sm:text-center max-lg:block max-lg:text-center"
      >
        <h1 className="text-2xl text-gray-500">Top Chefs</h1>
        <p className="text-gray-500">All Chefs</p>
      </div>
      <div className="underline bg-gray-600 w-11/17 h-[0.3px] m-10 max-sm:m-0 max-lg:m-0"></div>

      <div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
          delay: 0.9,
        }}
        className="flex justify-around max-sm:block max-sm:m-0 max-sm:gap-y-10  max-lg:m-[30px] max-lg:grid"
      >
        <div className="flex border border-black bg-gray- w-[340px] rounded-2xl p-4 max-sm:w-[340px] max-sm:h-[200px] max-sm:m-4 max-lg:w-[700px]">
          <img
            src={ChefOne}
            alt=""
            className="rounded-full w-[100px] h-[100px] "
          />
          <div className="m-6">
            <p className="text-xl ">Maggie Beer</p>
            <p className="text-gray-400">Executive Chef</p>
          </div>
        </div>
        <div className="flex border border-black bg-gray- w-[340px] rounded-2xl p-4  max-sm:w-[340px] max-sm:h-[200px] max-sm:m-4 max-lg:w-[700px]">
          <img
            src={ChefTwo}
            alt=""
            className="rounded-full w-[100px] h-[100px]"
          />
          <div className="m-6">
            <p className="text-xl ">Nigella Lawson</p>
            <p className="text-gray-400">Banquet Chef</p>
          </div>
        </div>
        <div className="flex border border-black bg-gray- w-[340px] rounded-2xl p-4  max-sm:w-[340px] max-sm:h-[200px] max-sm:m-4 max-lg:w-[700px]">
          <img
            src={ChefThree}
            alt=""
            className="rounded-full w-[100px] h-[100px]"
          />
          <div className="m-6">
            border-4
            <p className="text-xl ">Lisa Faulkner</p>
            <p className="text-gray-400">Chef de Cuisine</p>
          </div>
        </div>
      </div>
      <div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
          delay: 1.9,
        }}
        className="m-10 max-sm:ml-0 max-lg:ml-[230px] max-sm:m-5"
      >
        <h1 className="text-2xl m-2 max-sm:m-4 max-sm:text-center">
          Subscribe to Taste Quest
        </h1>
        <div className="flex max-sm:block max-lg:block">
          <p className="text-base m-2 max-sm:m-4 max-sm:text-center w-[400px] max-sm:w-auto">
            Provide your email to get notification when we shows more news in
            the food on new articles
          </p>
          <div className="flex m-2 ml-[300px] max-sm:ml-10 max-lg:ml-0 max-sm:block">
            <input
              type="text"
              placeholder="Enter Your Email"
              className="border-solid bg-gray-400 text-black p-3 rounded-lg w-[20rem]"
            />
            <button className="bg-gradient-to-t from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-purple-300 active:bg-blue-700 px-6 py-3 rounded-xl text-white font-semibold shadow-md transition-duration-900 ease-in-out transform hover:scale-105 max-sm:m-[25px] max-sm:ml-[105px] m-[3.1px] flex">
              Suscribe
            </button>
          </div>
        </div>
      </div>
      <footer
        initial={{ opacity: 0, translateX: "-100%" }}
        whileInView={{ opacity: 1, translateX: 0 }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
          delay: 1.9,
        }}
        className="m-10 flex justify-between max-sm:block gap-1"
      >
        <p>@Copy 2025 Clarity. All rights reserved</p>
        <div className="flex gap-8">
          <p>Privacy</p>
          <li>Terms</li>
          <li>Contact</li>
          <li>Contribute</li>
        </div>
        <div className="flex gap-8 max-sm:gap-2 max-lg:gap-3">
          <h2>Follow Us:</h2>
          <img src={facebookSvg} alt="Food" height={20} width={20} />
          <img src={pinterestSvg} alt="Food" height={20} width={20} />
          <img
            src={linkedinSvg}
            alt="Food"
            height={20}
            width={20}
            className="max-sm:hidden max-lg:hidden"
          />
        </div>
      </footer>
    </div>
  );
};

export default Categories;
