import NavButtons from "./NavButtons";
import iphone from "../../assets/iphonelogo.png";
import allapps from "../../assets/allapp.png";
import ipad from "../../assets/ipad.png";
import imac from "../../assets/imaclogo.png";
import mac from "../../assets/macbooknew.png";
import watch from "../../assets/watchnewl.png";
import headphone from "../../assets/headphones.png";
import pods from "../../assets/podslogo.png";
import ass from "../../assets/asslogo.png";
import airtag from "../../assets/airtag.png";
import TV from "../../assets/tv.png";
import HomePods from "../../assets/homepod.png";
import {  type Dispatch, type SetStateAction } from "react";

type props = {
  setActiveItem: (items: string) => void;
  isAppopentab  :()=>void
  opentab: Dispatch<SetStateAction<boolean>>;
  optabvalue : boolean
};

type NavItem = {
  img: string;
  label: string;
};

function BottomNav({isAppopentab, setActiveItem, opentab,optabvalue }: props) {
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

  function handelOnclick(label: string) {
    setActiveItem(label);
    if(!optabvalue)
      opentab(true);
    
  }
  return (
    <div className="fixed h-[4rem]  z-100  bg-black/30 backdrop-blur-2xl bottom-3 left-1/2 -translate-x-1/2 rounded-2xl flex justify-center gap-4 items-center px-4">
      <button onClick={isAppopentab} className="bg-neutral-600 rounded-md ">
       <img src={allapps} alt="" className="w-12 h-12" />
      </button>
      <div className="w-[0.05rem] lg:block hidden h-12 bg-neutral-500">
      </div > 
      {navItems.map((item, index) => (
        <NavButtons
          onClick={() => handelOnclick(item.label)}
          key={index}
          img={item.img}
          label={item.label}
        />
      ))}
    </div>
  );
}

export default BottomNav;
