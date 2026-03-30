import NavItem from "./NavItem";
import AppleLogo from "./AppleLogo";
import { useState } from "react";
import { navContent } from "../../db/navContent";
import NavContent from "./NavContent";
import Settings from "../settings/Settings";
import {Tv, MessageCircleQuestionMarkIcon,Home,Package} from "lucide-react"

const navItems = {
  Store: "Store",
  Entertainment: "Entertainment",
  Support: "Support",
  Home: "TV & Home",
};

type KeyType = keyof typeof navItems;

type NavbarProps = {
  onWallpaperChange?: (wallpaper: string) => void;
  onBrightnessChange?: (brightness: number) => void;
  currentWallpaper?: string;
  currentBrightness?: number;
};

const Navbar = ({
  onWallpaperChange,
  onBrightnessChange,
  currentWallpaper,
  currentBrightness,
}: NavbarProps) => {
  const [isOpen, setIsOpen] = useState<boolean>();
  const [data, setData] = useState<KeyType | null>(null);
  const [showSettings, setShowSettings] = useState<boolean>(false);

  const handelHover = (key: KeyType) => {
    setData(key);
    setIsOpen(true);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 ${isOpen ? "h-screen backdrop-blur-3xl duration-200 transition-all" : "h-auto"}`}
      >
        <div className="relative ">
          <div
            className={`w-full px-4 flex items-center justify-between ${
              isOpen ? "bg-black/40" : "bg-transparent"
            }`}
          >
            {/* Left side - Logo and Navigation */}
            <div className="flex items-center gap-4">
              <AppleLogo />
              <div className="flex items-center gap-8">
                <NavItem 
                Icon={Package}
                label="Store" onHover={handelHover} isOpen={isOpen} />
                <NavItem
                  isOpen={isOpen}
                  label="Entertainment"
                  onHover={handelHover}
                  Icon={Tv}
                />
                <NavItem
                  label="Support"
                  isOpen={isOpen}
                  onHover={handelHover}
                  Icon={MessageCircleQuestionMarkIcon}
                />
                <NavItem 
                Icon={Home}
                label="Home" isOpen={isOpen} onHover={handelHover} />
              </div>
            </div>
          </div>

          <div
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            className={`
              w-full absolute top-full left-0 
              bg-black/40 backdrop-blur-3xl origin-top
              transform transition-all duration-300 ease-in-out
              ${isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"}
            `}
          >
            {data && <NavContent data={navContent[data]} />}
          </div>
        </div>
      </nav>

      <Settings
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onWallpaperChange={onWallpaperChange}
        onBrightnessChange={onBrightnessChange}
        currentWallpaper={currentWallpaper}
        currentBrightness={currentBrightness}
      />
    </>
  );
};

export default Navbar;
