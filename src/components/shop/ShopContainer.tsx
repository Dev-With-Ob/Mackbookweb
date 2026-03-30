import { useState, useEffect } from "react";
import MenuBtn from "./MenuBtn";
import SideBar from "./SideBar";
import PhoneDetail from "./ProductDetail";
import { productsByCategory } from "../../db/shopdata";
import type { Product } from "../../db/shopdata";
import { type Dispatch, type SetStateAction } from "react";
import { motion } from "framer-motion";
type props = {
  activeTab: string;
  opentab: Dispatch<SetStateAction<boolean>>;
};

function ShopContainer({ activeTab, opentab }: props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentProducts, setCurrentProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (activeTab && productsByCategory[activeTab]) {
      const products = productsByCategory[activeTab];
      setCurrentProducts(products);
      setSelectedProduct(products[0] || null);
    } else if (activeTab === "") {
      // Default to iPhone if no tab selected
      const defaultProducts = productsByCategory["iPhone"];
      setCurrentProducts(defaultProducts);
      setSelectedProduct(defaultProducts[0]);
    }
  }, [activeTab]);

  const [fullScreen , setFullScreen] = useState<boolean>(false)

  return (
    <motion.div 
     initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{
          duration :0.2
        }}
    className={`w-full h-full   flex justify-center items-start ${fullScreen ?"pt-0 px-0" :"pt-14 md:px-8 px-2"} overflow-hidden`}>
      <div

        className={` h-[83vh]    backdrop-blur-3xl bg-black/70  flex flex-col overflow-hidden ${fullScreen  ?"w-full h-full transition-all duration-400  rounded-0 z-[200]" :"w-full max-w-7xl rounded-md "} `}
      >
        <div className=" flex w-full h-full overflow-hidden">
          {/* Sidebar - Product List */}
          <div className=" border-r border-neutral-800/60 p-3 overflow-y-auto custom-scrollbar">
            <div className="space-y-1.5 lg:w-60">
              <MenuBtn open={() => opentab(false)}
              fullscreen ={setFullScreen}
              />
              {currentProducts.map((product) => (
                <SideBar
                  key={product.id}
                  phone={product}
                  isActive={selectedProduct?.id === product.id}
                  onClick={setSelectedProduct}
                />
              ))}
            </div>
          </div>

          {/* Product Detail View */}
          <div className="flex-1 overflow-y-auto">
            <PhoneDetail phone={selectedProduct} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default ShopContainer;
