import React, { useState } from "react";
import assets from "../assets/assets";
import ThemeTogglebtn from "./ThemeTogglebtn";
import { motion } from "motion/react";
const Navbar = ({ theme, settheme }) => {
    const [menuhandler, setmenuhandler] = useState(false);
  return (
    <motion.div
    initial={{opacity:0, y:-50}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.6, ease: "easeInOut"}}
    className="fixed w-full flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 top-0 z-20 backdrop-blur-xl font-medium bg-white/50 dark:bg-gray-900/70">
      <img
        src={theme === "dark" ? assets.logo_dark : assets.logo}
        alt=""
        className="w-32 sm:w-40"
      />

      <div className={`text-gray-700 dark:text-white sm:text-sm 
        ${menuhandler ? "max-sm:w-60 max-sm:pl-10" : 'max-sm:w-0 overflow-hidden'} max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>
        <img src={assets.close_icon} alt="" className="w-5 absolute right-4 top-4 sm:hidden" onClick={()=>setmenuhandler(false)}/>
        <a href="#" className="sm:hover:border-b" onClick={()=>setmenuhandler(false)}>
          Home
        </a>
         <a href="#Services" className="sm:hover:border-b" onClick={()=>setmenuhandler(false)}>
         Services
        </a>
          <a href="#Ourwork" className="sm:hover:border-b" onClick={()=>setmenuhandler(false)}>
         Our Work
        </a>
          <a href="#Contact" className="sm:hover:border-b" onClick={()=>setmenuhandler(false)}>
         Contact Us
        </a>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <ThemeTogglebtn theme={theme} settheme={settheme}/>
        <img src={theme==="dark"?assets.menu_icon_dark : assets.menu_icon} alt="" className="w-8 sm:hidden" onClick={()=>setmenuhandler(true)}/>


        <a href="#Contact" className="text-sm max-sm:hidden flex itmes-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:sacle-103 transition-all">
            Connect <img src={assets.arrow_icon} alt="" width={14} />
        </a>
      </div>
    </motion.div>
  );
};

export default Navbar;
