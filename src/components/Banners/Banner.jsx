import React from "react";
import BannerPng from "../../assets/bann.png";
import { motion } from "framer-motion";
import { FadeUp } from "../../utility/animation";

const Banner = () => {
  return (
    <section className="bg-secondary/10" id="health">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 py-14">
        
        {/* Image Section */}
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            viewport={{ once: true }}
            src={BannerPng}
            alt="Fruit Splash"
            className="w-[400px] md:max-w-[400px] h-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-4 lg:max-w-[450px]">
            
            {/* Title */}
            <motion.h1
              variants={FadeUp(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-green-600 text-3xl lg:text-4xl font-bold uppercase"
            >
              Health Benefits
            </motion.h1>

            {/* Benefit 1 */}
            <motion.p
              variants={FadeUp(0.7)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-gray-700"
            >
              <span className="text-orange-500 lg:text-2xl font-bold uppercase">1. Boosts Immunity: </span>
              <p className="lg:text-2xl">Our drinks are packed with Vitamin C, antioxidants, 
              and nutrients that help strengthen your immune system and keep you healthy.</p>
            </motion.p>

            {/* Benefit 2 */}
            <motion.p
              variants={FadeUp(0.9)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-gray-700"
            >
              <span className="text-orange-500 lg:text-2xl font-bold uppercase">2. Detox & Refresh: </span>
              <p className="lg:text-2xl">Fresh fruits and veggies naturally cleanse your body, 
              remove toxins, and give you a refreshing energy boost.</p>
              
            </motion.p> 
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
