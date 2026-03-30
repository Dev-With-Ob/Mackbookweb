import type { LucideIcon } from "lucide-react";

type KeyType = "Store" | "Entertainment" | "Support" | "Home";

type NavItemProps = {
  isOpen?: boolean;
  label: KeyType;
  onHover: (type: KeyType) => void;
  Icon?: LucideIcon;
};

const NavItem = ({ isOpen, label, onHover, Icon }: NavItemProps) => {
  return (
    <button
      onMouseEnter={() => onHover(label)}
      onClick={() => onHover(label)}
      className={`
        group relative font-medium cursor-pointer transition-all duration-200 rounded-lg
        /* Mobile styles */
        p-2
        /* Desktop styles */
        md:px-3 md:py-1.5 md:text-sm
        ${isOpen 
          ? "text-white hover:bg-white/10" 
          : "text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100/50"
        }
      `}
    >
      {/* Mobile icon */}
      <span className="block md:hidden">
        {Icon && <Icon className="w-5 h-5" />}
      </span>
      
      {/* Desktop text */}
      <span className="hidden md:block">
        {label}
      </span>
    </button>
  );
};

export default NavItem;