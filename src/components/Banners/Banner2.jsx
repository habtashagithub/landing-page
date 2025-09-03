import React from "react";
import BannerPng from "../../assets/bnn1.png";
import { motion } from "framer-motion";
import { FadeUp } from "../../utility/animation";

const Banner2 = () => {
  return (
    <section className="" id="health" >
      <div className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14">
        
        {/* Image Section */}
        
        {/* Text Section */}
        <div className="flex flex-col justify-center" >
        <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
          <motion.h1
          variants={FadeUp(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
           className="text-green-600 text-3xl lg:text-4xl font-bold uppercase">Health Benefits</motion.h1>
          <motion.p
           variants={FadeUp(0.7)}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
          >
            <span className="text-orange-500 lg:text-3xl font-bold uppercase">3. Energy & Vitality: </span>
               <p className="lg:text-2xl" >The perfect balance of natural sugars, fiber, 
              and minerals provides sustained energy throughout the day</p> 
          </motion.p>
          <motion.p
           variants={FadeUp(0.9)}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
          >
           <span className="text-orange-500 lg:text-2xl font-bold uppercase">4. All Natural Ingredients: </span>
             <p className="lg:text-2xl">Made from 100% fresh fruits and veggies with no artificial flavors or preservatives.</p> 
          </motion.p>
        </div>
       </div>
       <div className="flex justify-center items-center">
          <motion.img
          initial={{opacity:0, x:200, rotate:75}}
          whileInView={{opacity:1, x:0, rotate:0}}
          transition={{duration:1, delay:0.2}}
          viewport={{once:true}}
            src={BannerPng}
            alt="Fruit Splash"
            className="w-[500px] md:max-w-[500px] h-full object-cover drop-shadow"
          />
        </div>

      </div>
    </section>
  );
};

export default Banner2;
