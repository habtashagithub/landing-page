import { IoBagHandleOutline } from "react-icons/io5";
import HeroPng from "../../assets/back.png";
import LeafPng from "../../assets/leaf.png";
import { motion } from "framer-motion";
import { FadeRight } from "../../utility/animation";

const Hero = () => {
  return (
    <section>
      <div className="container grid gid-cols-1 md:grid-cols-2 min-h-[650px] relative">
        {/* Text Section */}
        <div className="flex flex-col justify-center py-14 md:py-0 relative z-10">
          <div className="text-center md:text-left space-y-6 lg:max-w-[400px]">
            <motion.h1
              variants={FadeRight(0.6)}
              initial="hidden"
              animate="visible"
              className="text-2xl lg:5xl lg:text-4xl font-bold leading-relaxed xl:leading-loose font-averia"
            >
             Fresh Juices
              <br />
             & Smoothies,<span className="text-secondary">Made Daily!</span>
            </motion.h1>

            <motion.p
              variants={FadeRight(0.9)}
              initial="hidden"
              animate="visible"
              className="text-2xl tracking-wide"
            >
              Order Now
            </motion.p>

            <motion.p
              variants={FadeRight(1.2)}
              initial="hidden"
              animate="visible"
              className="text-gray-400"
            >
              “Healthy, Delicious, and Delivered to You"
            </motion.p>

            <motion.div
              variants={FadeRight(1.5)}
              initial="hidden"
              animate="visible"
              className="flex justify-center md:justify-start"
            >
              <button className="primary-btn flex items-center gap-2">
                <IoBagHandleOutline />
                Order Now
              </button>
            </motion.div>
          </div>
        </div>

        {/* Hero Image with fade/scale animation */}
        <div className="flex justify-center items-center">
          <motion.img
            src={HeroPng}
            alt="Fruit plate"
            className="w-[350px] md:w-[350px] drop-shadow"
            initial={{ opacity: 0, x:200, rotate:75 }}
            animate={{ opacity: 1, x:0, rotate:0 }}
            transition={{ duration: 1, delay:0.2 }}
          />
        </div>

        {/* Floating Leaf Animation */}
        <div
          className="absolute top-14 md:top-0 right-1/2 blur-sm opacity-80 rotate-[40deg]"
        >
          <motion.img
           initial={{ opacity: 0, y:-200, rotate:75 }}
            animate={{ opacity: 1, y:0, rotate:0 }}
            transition={{ duration: 1, delay:0.2 }}
            src={LeafPng}
            alt="Leaf decoration"
            className="w-full md:max-w-[300px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
