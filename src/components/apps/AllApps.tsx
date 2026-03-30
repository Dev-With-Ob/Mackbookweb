import iphone from "../../assets/iphonelogo.png";
import ipad from "../../assets/tablogo.png";
import imac from "../../assets/imaclogo.png";
import mac from "../../assets/macbooknew.png";
import watch from "../../assets/watchnewl.png";
import headphone from "../../assets/headphones.png";
import pods from "../../assets/podslogo.png";
import ass from "../../assets/asslogo.png";
import airtag from "../../assets/airtag.png";
import TV from "../../assets/tv.png";
import HomePods from "../../assets/homepod.png";
import { type Dispatch, type SetStateAction } from "react";
import { motion } from "framer-motion";

type props = {
  setActiveItem: (items: string) => void;
  opentab: Dispatch<SetStateAction<boolean>>;
  optabvalue: boolean;
  isOpen?: boolean;
  onClose?: () => void;
};

type NavItem = {
  img: string;
  label: string;
};

function AllApps({
  setActiveItem,
  opentab,
  optabvalue,
  isOpen,
  onClose,
}: props) {
  const navItems: NavItem[] = [
    { img: iphone, label: "iPhone" },
    { img: ipad, label: "iPad" },
    { img: imac, label: "iMac" },
    { img: mac, label: "MacBook" },
    { img: watch, label: "Watch" },
    { img: headphone, label: "HeadPhones" },
    { img: pods, label: "AirPods" },
    { img: ass, label: "Accessories" },
    { img: airtag, label: "AirTags" },
    { img: HomePods, label: "HomePods" },
    { img: TV, label: "AppleTV" },
  ];

  function handleOnClick(label: string) {
    setActiveItem(label);
    if (!optabvalue) opentab(true);
    if (onClose) onClose();
  }

  return (
    <>
      {/* All Apps Container - MacOS Dark Mode Style */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{
          type: "tween",
          ease: "easeOut",
          duration: 0.2,
        }}
        className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                    w-[85vw] max-w-6xl h-[80vh] max-h-[700px]
                    bg-neutral-900/70 backdrop-blur-xl rounded-3xl shadow-2xl 
                    border border-neutral-700/50 z-50 transition-all duration-300
                    `}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b border-neutral-500">
          <h2 className="text-neutral-100 text-2xl font-semibold tracking-tight">
            Applications
          </h2>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-100 transition-all duration-200 
                       hover:bg-neutral-800 rounded-lg p-1 text-2xl w-8 h-8 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Apps Grid with dark theme */}
        <div
          className="p-6 overflow-y-auto h-[calc(100%-70px)] 
                       scrollbar-thin scrollbar-track-neutral-800 scrollbar-thumb-neutral-600
                       hover:scrollbar-thumb-neutral-500"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {navItems.map((item, index) => (
              <div
                key={index}
                onClick={() => handleOnClick(item.label)}
                className="group flex flex-col items-center gap-3 cursor-pointer
                           transform transition-all duration-300 hover:scale-105"
              >
                {/* App Icon - Dark neutral theme */}
                <div className=" ">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="w-20 h-20 object-contain brightness-95 group-hover:brightness-100 transition-all"
                  />
                </div>

                {/* App Label - Neutral text */}
                <span
                  className="text-neutral-300 text-sm font-medium text-center 
                               group-hover:text-neutral-100 transition-colors"
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer with page indicator - Dark theme */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-neutral-300"></div>
          <div className="w-2 h-2 rounded-full bg-neutral-500"></div>
          <div className="w-2 h-2 rounded-full bg-neutral-500"></div>
        </div>
      </motion.div>
    </>
  );
}

export default AllApps;
