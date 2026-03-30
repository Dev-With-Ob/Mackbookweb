import bg1 from "../../assets/bg3.png";
import Navbar from "../Navbar/Navbar";
import BottomNav from "../BottomNav/BottomNav";
import ShopContainer from "../shop/ShopContainer";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AllApps from "../apps/AllApps";
import Entrybg from "../../assets/entrybg.png";

function Home() {
  const [activeShopItems, setActiveShopItmes] = useState<string>("");
  const [openTab, setOpenTab] = useState<boolean>(false);
  const [isAppsOpen, setIsAppsOpen] = useState<boolean>(false);
  const [currentWallpaper, setCurrentWallpaper] = useState<string>(bg1);
  const [brightness, setBrightness] = useState<number>(100);
  const [showEntry, setShowEntry] = useState<boolean>(true);
  const [mainContentVisible, setMainContentVisible] = useState<boolean>(false);

  useEffect(() => {
    const hasSeenEntry = sessionStorage.getItem("hasSeenEntry");
    
    if (hasSeenEntry) {
      setShowEntry(false);
      setMainContentVisible(true);
    } else {
      setShowEntry(true);
      sessionStorage.setItem("hasSeenEntry", "true");
      
      const timer = setTimeout(() => {
        setShowEntry(false);
        setTimeout(() => {
          setMainContentVisible(true);
        }, 100);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleWallpaperChange = (wallpaperUrl: string) => {
    setCurrentWallpaper(wallpaperUrl);
  };

  const handleBrightnessChange = (value: number) => {
    setBrightness(value);
  };

  const darkOverlayOpacity = (100 - brightness) / 100;

  return (
    <>
      {/* Entry Animation Overlay */}
      <AnimatePresence>
        {showEntry && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ 
              opacity: 0,
              transition: { duration: 1.3, ease: "easeInOut" }
            }}
            className="fixed inset-0 z-[100]"
          >
            <motion.div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${Entrybg})` }}
              initial={{ scale: 1 }}
              exit={{ scale: 1.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />    
          </motion.div>
        )}
      </AnimatePresence> 
      <AnimatePresence>
        {mainContentVisible && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ 
              backgroundImage: `url(${currentWallpaper})`
            }}
            className="relative bg-cover bg-center w-full overflow-hidden h-screen flex flex-col justify-center items-center transition-all "
          >
            {/* Dark overlay for brightness control */}
            <div 
              className="absolute inset-0 bg-black transition-all duration-300"
              style={{ opacity: darkOverlayOpacity }}
            />
            
            {/* Content wrapper with higher z-index */}
            <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
              <Navbar 
                onWallpaperChange={handleWallpaperChange}
                onBrightnessChange={handleBrightnessChange}
                currentWallpaper={currentWallpaper}
                currentBrightness={brightness}
              />
              <AnimatePresence>
                {openTab && (
                  <ShopContainer opentab={setOpenTab} activeTab={activeShopItems} />
                )}
              </AnimatePresence>
              <AnimatePresence>
                {isAppsOpen && (
                  <AllApps
                    isOpen={isAppsOpen}
                    onClose={() => setIsAppsOpen(false)}
                    setActiveItem={setActiveShopItmes}
                    opentab={setOpenTab}
                    optabvalue={openTab}
                  />
                )}
              </AnimatePresence>

              <BottomNav
                isAppopentab={() => setIsAppsOpen(true)}
                optabvalue={openTab}
                opentab={setOpenTab}
                setActiveItem={setActiveShopItmes}
              />
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

export default Home;