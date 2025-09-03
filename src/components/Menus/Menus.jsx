import React from "react";
import { motion } from "framer-motion";
import { FadeLeft } from "../../utility/animation";

import Fruit1 from "../../assets/fruits/Strawberry.png";
import Fruit2 from "../../assets/fruits/Green Smoothie.png";
import Fruit3 from "../../assets/fruits/BerryBlast.png";
import Fruit4 from "../../assets/fruits/mango.png";


const MenuData = [
  {
    id: 1,
    title: "Strawberry Smoothie",
    link: "/",
    price: "$5.00",
    img: Fruit1,
    delay:0.6,
  },
  {
    id: 2,
    title: "Green Detox Smoothie",
    link: "/",
    price: "$4.00",
    img: Fruit2,
    delay:0.9,

  },
  {
    id: 3,
    title: "Berry Blast Juice",
    link: "/",
    price: "$6.00",
    img: Fruit3,
    delay:1.2,

  },
  {
    id: 4,
    title: "Mango Juice",
    link: "/",
    price: "$4.00",
    img: Fruit4,
    delay:1.6,

  },
];

const Menus = () => {
  return (
    <section id="shop">
      <div className="container pt-12 pb-20">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-2xl font-bold text-left pb-10 uppercase"
        >
         Our Popular Juices / Smoothies
        </motion.h1>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {MenuData.map((menu) => (
            <motion.div
            variants={FadeLeft(menu.delay)}
            initial="hidden"
            whileInView={'visible'}
            whileHover={{scale:1.1}}
      
              className="bg-white rounded-3xl px-4 py-2 shadow-[0_0_22px_0_rgba(0,0,0,0.15)] flex flex-row justify-around items-center gap-3"
            >
              <img
                src={menu.img}
                alt=''
                className="w-[100px] mb-4 scale-110 transform -translate-y-6"
              />
              <div>
                <h2 className="text-lg font-semibold">{menu.title}</h2>
                <p className="text-lg font-semibold text-secondary">{menu.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menus;
