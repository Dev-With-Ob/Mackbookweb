// components/shop/SideBar.tsx
import type { Product } from "../../db/shopdata"
import { useState, useEffect } from 'react'

interface SideBarProps {
  phone: Product
  isActive: boolean
  onClick: (phone: Product) => void
  isSidebarCollapsed?: boolean
}

function SideBar({ phone, isActive, onClick, isSidebarCollapsed = false }: SideBarProps) {
  const [imageError, setImageError] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <div
      onClick={() => onClick(phone)}
      className={`
        group relative p-2 sm:p-2.5 md:p-3 rounded-lg cursor-pointer
        transition-all duration-300 ease-in-out
        border border-transparent
        ${isActive 
          ? "bg-neutral-900 shadow-lg shadow-black/20 scale-[1.02] border-neutral-700" 
          : "bg-neutral-900/40 hover:bg-neutral-900 hover:scale-[1.01]"
        }
        ${isSidebarCollapsed ? "hover:scale-100" : ""}
      `}
    >
      <div className={`
        flex items-center 
        ${isSidebarCollapsed ? "justify-center" : "gap-2 sm:gap-2.5 md:gap-3"}
      `}>
        {/* Product Icon/Image Preview - Responsive sizing */}
        <div className={`
          rounded-lg flex items-center justify-center
          transition-all duration-300 ease-in-out flex-shrink-0
          ${isActive 
            ? "bg-neutral-200 ring-1 ring-neutral-700" 
            : "bg-neutral-600 group-hover:bg-neutral-200"
          }
          ${isSidebarCollapsed 
            ? "w-10 h-10 sm:w-12 sm:h-12" 
            : "w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10"
          }
        `}>
          {!imageError ? (
            <img 
              src={phone.image} 
              alt={phone.name}
              className={`
                object-contain
                ${isSidebarCollapsed 
                  ? "w-7 h-7 sm:w-9 sm:h-9" 
                  : "w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
                }
              `}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className={`
              flex items-center justify-center
              ${isSidebarCollapsed 
                ? "w-7 h-7 sm:w-9 sm:h-9" 
                : "w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8"
              }
            `}>
              <svg className={`
                text-neutral-500
                ${isSidebarCollapsed ? "w-5 h-5 sm:w-6 sm:h-6" : "w-4 h-4 sm:w-5 sm:h-5"}
              `} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Product Info - Hidden when collapsed or on mobile */}
        {!isSidebarCollapsed && (
          <div className="flex-1 min-w-0 hidden sm:block">
            <span className={`
              text-xs sm:text-sm md:text-base font-medium tracking-wide truncate block
              transition-all duration-300
              ${isActive 
                ? "text-white" 
                : "text-neutral-400 group-hover:text-white"
              }
            `}>
              {phone.name.length > 25 ? `${phone.name.substring(0, 22)}...` : phone.name}
            </span>
            <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 truncate">
              {phone.price}
            </p>
          </div>
        )}

        {/* Tooltip for collapsed sidebar or mobile */}
        {(isSidebarCollapsed || isMobile) && (
          <div className="absolute left-full ml-2 px-2 py-1.5 bg-neutral-900 rounded-md 
                        opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200
                        z-10 whitespace-nowrap border border-neutral-700 shadow-lg">
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm text-white font-medium">{phone.name}</span>
              <span className="text-[10px] sm:text-xs text-neutral-400">{phone.price}</span>
            </div>
          </div>
        )}

        {/* Active Indicator - Responsive height */}
        {isActive && (
          <div className={`
            absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-r-full
            ${isSidebarCollapsed ? "w-0.5 h-8 sm:h-10" : "w-1 h-6 sm:h-7 md:h-8"}
          `} />
        )}
      </div>
    </div>
  )
}

export default SideBar