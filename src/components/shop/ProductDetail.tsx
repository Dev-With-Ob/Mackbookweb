// components/shop/PhoneDetail.tsx
import type { Product } from "../../db/shopdata"
import { 
  Cpu, 
  HardDrive, 
  Battery, 
  Camera, 
  Monitor, 
  DollarSign,
  Palette,
  Wifi,
  Droplets,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { useState, useEffect } from 'react'
import RatingStars from './RatingStars'

interface PhoneDetailProps {
  phone: Product | null
}

function PhoneDetail({ phone }: PhoneDetailProps) {
  const [isSpecsExpanded, setIsSpecsExpanded] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      // Auto-collapse specs on mobile
      if (window.innerWidth < 768) {
        setIsSpecsExpanded(false)
      } else {
        setIsSpecsExpanded(true)
      }
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (!phone) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-4 sm:p-6 md:p-8">
        <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-neutral-900 flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
          <svg className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-neutral-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-neutral-400 text-base sm:text-lg">Select a product</p>
        <p className="text-neutral-600 text-xs sm:text-sm mt-1 sm:mt-2">Choose from our collection</p>
      </div>
    )
  }

  // Helper function to render specs dynamically
  const renderSpecs = () => {
    const specItems = [];
    
    if (phone.specs.chip) specItems.push({ icon: Cpu, label: "Chip", value: phone.specs.chip });
    if (phone.specs.processor) specItems.push({ icon: Cpu, label: "Processor", value: phone.specs.processor });
    if (phone.specs.ram) specItems.push({ icon: HardDrive, label: "RAM", value: phone.specs.ram });
    if (phone.specs.storage) specItems.push({ icon: HardDrive, label: "Storage", value: phone.specs.storage });
    if (phone.specs.screen) specItems.push({ icon: Monitor, label: "Display", value: phone.specs.screen });
    if (phone.specs.display) specItems.push({ icon: Monitor, label: "Display", value: phone.specs.display });
    if (phone.specs.battery) specItems.push({ icon: Battery, label: "Battery", value: phone.specs.battery });
    if (phone.specs.camera) specItems.push({ icon: Camera, label: "Camera", value: phone.specs.camera });
    if (phone.specs.connectivity) specItems.push({ icon: Wifi, label: "Connectivity", value: phone.specs.connectivity });
    if (phone.specs.waterResistant) specItems.push({ icon: Droplets, label: "Water Resistant", value: phone.specs.waterResistant });
    
    return specItems;
  };

  const specs = renderSpecs();
  const displayedSpecs = isMobile && !isSpecsExpanded ? specs.slice(0, 4) : specs;

  return (
    <div className="overflow-y-auto h-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6 space-y-4 sm:space-y-5 md:space-y-6">
        
        {/* Hero Image Section - Responsive sizing */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/20 to-transparent rounded-xl sm:rounded-2xl blur-xl" />
          <div className="relative bg-neutral-900/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 border border-neutral-800">
            <div className="flex flex-col items-center">
              <img
                src={phone.image}
                alt={phone.name}
                className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px] h-auto object-contain rounded-xl sm:rounded-2xl drop-shadow-2xl transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Title and Rating - Responsive text sizes */}
        <div className="text-center space-y-1.5 sm:space-y-2">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white px-2">
            {phone.name}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <RatingStars rating={phone.rating} />
            <span className="text-[10px] sm:text-xs text-neutral-500">•</span>
            <span className="text-[10px] sm:text-xs text-neutral-500">{phone.releaseDate}</span>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-lg mx-auto px-4 leading-relaxed">
            {phone.desc}
          </p>
        </div>

        {/* Quick Info Grid - Responsive layout */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3 max-w-md mx-auto w-full px-2 sm:px-0">
          <div className="bg-neutral-900/50 rounded-lg p-2.5 sm:p-3 text-center border border-neutral-800">
            <div className="flex items-center justify-center gap-1 mb-0.5 sm:mb-1">
              <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400" />
              <span className="text-[10px] sm:text-xs text-neutral-500 uppercase">Price</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-white">{phone.price}</p>
          </div>
          
          {phone.colors && phone.colors.length > 0 && (
            <div className="bg-neutral-900/50 rounded-lg p-2.5 sm:p-3 text-center border border-neutral-800">
              <div className="flex items-center justify-center gap-1 mb-0.5 sm:mb-1">
                <Palette className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400" />
                <span className="text-[10px] sm:text-xs text-neutral-500 uppercase">Colors</span>
              </div>
              <div className="flex gap-1 sm:gap-1.5 justify-center mt-0.5 sm:mt-1">
                {phone.colors.slice(0, 4).map((color, index) => (
                  <div
                    key={index}
                    className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-neutral-700 transition-all duration-200 hover:scale-110 hover:ring-1 hover:ring-neutral-500 cursor-pointer"
                    style={{ backgroundColor: color }}
                    title={`Color ${index + 1}`}
                  />
                ))}
                {phone.colors.length > 4 && (
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-neutral-800 flex items-center justify-center text-[8px] sm:text-[10px] text-neutral-400 border border-neutral-700">
                    +{phone.colors.length - 4}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Specifications Section - Collapsible on mobile */}
        {specs.length > 0 && (
          <div className="bg-neutral-900/30 rounded-xl border border-neutral-800 overflow-hidden">
            {/* Specs Header - Clickable on mobile */}
            <div 
              className={`flex items-center justify-between p-3 sm:p-4 ${isMobile ? 'cursor-pointer hover:bg-neutral-800/30' : ''}`}
              onClick={() => isMobile && setIsSpecsExpanded(!isSpecsExpanded)}
            >
              <h3 className="text-xs sm:text-sm font-semibold text-white flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400" />
                <span>Specifications</span>
                <span className="text-[10px] sm:text-xs text-neutral-500 ml-1">
                  ({specs.length})
                </span>
              </h3>
              {isMobile && (
                <button className="text-neutral-400 hover:text-white transition-colors">
                  {isSpecsExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>

            {/* Specs Content */}
            <div className={`
              transition-all duration-300 ease-in-out
              ${isMobile && !isSpecsExpanded ? 'max-h-48' : 'max-h-[2000px]'}
              overflow-hidden
            `}>
              <div className="p-3 sm:p-4 pt-0 sm:pt-0">
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2">
                  {displayedSpecs.map((spec, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-2 p-2 sm:p-2.5 rounded-lg bg-neutral-900/30 hover:bg-neutral-800/30 transition-all duration-200 group"
                    >
                      <spec.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-neutral-500 group-hover:text-neutral-300 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] sm:text-[10px] text-neutral-500 uppercase tracking-wide">
                          {spec.label}
                        </p>
                        <p className="text-[10px] sm:text-xs text-white font-medium truncate group-hover:whitespace-normal group-hover:break-words">
                          {spec.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Show "View More" indicator on mobile when collapsed */}
                {isMobile && !isSpecsExpanded && specs.length > 4 && (
                  <div className="text-center mt-2">
                    <p className="text-[10px] text-neutral-500">
                      +{specs.length - 4} more specifications
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Additional Info - Responsive */}
        <div className="bg-gradient-to-r from-neutral-900/20 to-neutral-950/20 rounded-lg p-2.5 sm:p-3 border border-neutral-800/50">
          <p className="text-[9px] sm:text-[10px] text-center text-neutral-500">
            * Specifications may vary by region. All features subject to change.
          </p>
        </div>
      </div>
    </div>
  )
}

export default PhoneDetail