import React from "react";
import BannerPng from "../../assets/banner-bg.jpg";
import { motion } from "framer-motion";
import { FadeLeft} from "../../utility/animation";

const bgStyle = {
  backgroundImage: `url(${BannerPng})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  
}

const Banner3 = () => {
  return (
    <section className="container mb-12" id="about">
      <div 
      style={bgStyle}
      className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14 rounded-3xl ">
        
        {/* Image Section */}
        <div></div>
        {/* Text Section */}
        <div className="flex flex-col justify-center" >
        <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
          <motion.h1
          variants={FadeLeft(0.5)}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
           className="text-3xl lg:text-6xl font-bold uppercase">About Us</motion.h1>
          <motion.p
           variants={FadeLeft(0.7)}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true}}
          >
            At Juice & Smoothie Shop, we believe health should taste delicious. 
            That’s why we craft every juice and smoothie using only the freshest, 
            all-natural ingredients — no artificial flavors, no preservatives, just pure goodness.
           Our mission is simple: to fuel your day with refreshing blends that boost energy, 
          strengthen immunity, and keep you feeling your best.
          </motion.p>
          

          <motion.div
            variants={FadeLeft(0.9)}
            initial="hidden"
            animate="visible"
            className="flex justify-center md:justify-start"
          >
            <h1 className="text-orange-500 lg:text-2xl font-bold uppercase"> Highlights / Values</h1> <br></br>
            <ul>
              <li>🥭 100% fresh fruits & vegetables</li>
             <li>🌱 All natural & preservative-free</li>
            <li> ⚡ Packed with energy & nutrients</li>
            <li>🍹 Made fresh to order</li>
            </ul>
          </motion.div>
        </div>
       </div>
      </div>
    </section>
  );
};

export default Banner3;
