import React from "react";
import BannerPng from "../../assets/banner-bg.jpg";
import { motion } from "framer-motion";
import { FadeLeft } from "../../utility/animation";

const bgStyle = {
  backgroundImage: `url(${BannerPng})`,
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
};

const Banner3 = () => {
  return (
    <section className="container mb-12" id="about">
      <div
        style={bgStyle}
        className="relative container py-14 rounded-3xl text-white flex items-center"
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/50 rounded-3xl"></div>

        {/* Text Section (aligned right) */}
        <div className="relative z-10 flex flex-col justify-center items-end space-y-6 px-6 md:px-12 lg:max-w-[600px] text-right ml-auto">
          <motion.h1
            variants={FadeLeft(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl lg:text-6xl font-bold uppercase"
          >
            About Us
          </motion.h1>

          <motion.p
            variants={FadeLeft(0.7)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-base lg:text-lg leading-relaxed"
          >
            At Juice & Smoothie Shop, we believe health should taste delicious.
            That’s why we craft every juice and smoothie using only the freshest,
            all-natural ingredients — no artificial flavors, no preservatives,
            just pure goodness. Our mission is simple: to fuel your day with
            refreshing blends that boost energy, strengthen immunity, and keep
            you feeling your best.
          </motion.p>

          <motion.div
            variants={FadeLeft(0.9)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-3"
          >
            <h2 className="text-orange-500 lg:text-2xl font-bold uppercase">
              Highlights / Values
            </h2>
            <ul className="list-disc list-inside space-y-1">
              <li>🥭 100% fresh fruits & vegetables</li>
              <li>🌱 All natural & preservative-free</li>
              <li>⚡ Packed with energy & nutrients</li>
              <li>🍹 Made fresh to order</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Banner3;
