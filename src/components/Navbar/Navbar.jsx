import React from "react";
import { FaLeaf } from "react-icons/fa";
import { MdMenu, MdOutlineShoppingCart } from "react-icons/md";
import ResponsiveMenu from "./ResponsiveMenu";
import { motion } from "framer-motion";


const NavBarMenu = [
  { id: 1, title: "Home", link: "/" },
  { id: 2, title: "Our Popular Juices / Smoothies", link: "#shop" },
  { id: 3, title: "Health Benefits", link: "#health" },
  { id: 4, title: "About", link: "#about" },
  { id: 5, title: "Contacts", link: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = React.useState(false)
  return (
    <>

    <nav className="bg-white shadow-md">
      <motion.div
      initial={{ opacity: 0, x: -50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.3 }}
       className="container flex items-center justify-between py-4 md:pt-4 ">
        {/* Logo section */}
        <div className="text-2xl flex items-center gap-2 font-bold uppercase">
          <p className="text-orange-500">Juice & </p>
          <p className="text-green-600">Smoothie Shop</p>
          <FaLeaf className="text-green-500" />
        </div>

        {/* Menu */}
        <div className="hidden md:block" >
        <ul className="flex items-center gap-6 text-gray-600">
          {NavBarMenu.map((menu) => (
            <li key={menu.id}>
              <a
                href={menu.link}
                className="inline-block py-1 px-3 hover:text-primary hover:shadow-[0_3px_0_-1px_ef4444] font-semibold "
              >
                {menu.title}
              </a>
            </li>
          ))}
          <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-200" >
            <MdOutlineShoppingCart />
          </button>
        </ul>
      </div>
      {/*mobile menu section*/}
      <div className="md:hidden" onClick={() => setOpen(!open) } > 
        <MdMenu className="text-4xl" />
      </div>
      </motion.div>
    </nav>
    <ResponsiveMenu open={open} />
    </>
  );
};

export default Navbar;
