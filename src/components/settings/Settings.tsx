import { useState, useEffect } from "react";
import { Sun, Moon, Monitor, Settings as SettingsIcon } from "lucide-react";
import bg1 from "../../assets/bg3.png";
import b2 from "../../assets/bg.jpg";
import b3 from "../../assets/bg.png";

type WallpaperOption = {
  id: string;
  name: string;
  image: string;
  preview: string;
};

type SettingsProps = {
  isOpen?: boolean;
  onClose?: () => void;
  onWallpaperChange?: (wallpaper: string) => void;
  onBrightnessChange?: (brightness: number) => void;
  currentWallpaper?: string;
  currentBrightness?: number;
};

function Settings({
  isOpen,
  onClose,
  onWallpaperChange,
  onBrightnessChange,
  currentWallpaper,
  currentBrightness,
}: SettingsProps) {
  const [selectedWallpaper, setSelectedWallpaper] = useState<string>("bg1");
  const [brightness, setBrightness] = useState<number>(currentBrightness || 75);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Use your local assets for wallpapers
  const wallpaperOptions: WallpaperOption[] = [
    {
      id: "bg1",
      name: "Abstract Gradient",
      image: bg1,
      preview: bg1,
    },
    {
      id: "bg2",
      name: "Nature View",
      image: b2,
      preview: b2,
    },
    {
      id: "bg3",
      name: "Dark Abstract",
      image: b3,
      preview: b3,
    },
  ];

  // Sync with props when component opens
  useEffect(() => {
    if (isOpen) {
      if (currentWallpaper) {
        const found = wallpaperOptions.find(
          (opt) => opt.image === currentWallpaper,
        );
        if (found) {
          setSelectedWallpaper(found.id);
        }
      }
      if (currentBrightness !== undefined) {
        setBrightness(currentBrightness);
      }
    }
  }, [isOpen, currentWallpaper, currentBrightness]);

  const handleWallpaperSelect = (wallpaperId: string) => {
    setSelectedWallpaper(wallpaperId);
    const selected = wallpaperOptions.find((opt) => opt.id === wallpaperId);
    if (selected && onWallpaperChange) {
      onWallpaperChange(selected.image);
    }
  };

  const handleBrightnessChange = (value: number) => {
    setBrightness(value);
    if (onBrightnessChange) {
      onBrightnessChange(value);
    }
  };

  return (
    <>
      {/* Settings Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="fixed top-4 right-4 z-50 p-2 rounded-xl bg-white/10 backdrop-blur-md 
                   border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-300
                   hover:scale-105 active:scale-95 group"
      >
        <SettingsIcon className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Settings Panel */}
      <div
        className={`fixed top-16 right-4 z-50 w-80 
                    bg-black/50 backdrop-blur-3xl text-white 
                    rounded-2xl shadow-2xl border border-neutral-200/50 dark:border-neutral-700/50
                    transition-all duration-300 ease-out
                    ${isExpanded ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
      >
        {/* Header */}
        <div className="p-4 border-b border-neutral-200/50 dark:border-neutral-700/50">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-neutral-100">
              Settings
            </h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 
                         dark:hover:text-neutral-200 transition-colors"
            >
              ✕
            </button>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Customize your workspace
          </p>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Wallpaper Section */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
              Wallpaper
            </label>
            <div className="grid grid-cols-3 gap-3">
              {wallpaperOptions.map((option) => (
                <div
                  key={option.id}
                  onClick={() => handleWallpaperSelect(option.id)}
                  className="group cursor-pointer"
                >
                  <div
                    className={`
                    relative rounded-xl overflow-hidden border-2 transition-all duration-200
                    ${
                      selectedWallpaper === option.id
                        ? "border-blue-500 dark:border-blue-400 shadow-lg scale-95"
                        : "border-transparent hover:border-neutral-300 dark:hover:border-neutral-600"
                    }
                  `}
                  >
                    <img
                      src={option.preview}
                      alt={option.name}
                      className="w-full h-24 object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                    />
                    {selectedWallpaper === option.id && (
                      <div className="absolute inset-0 bg-blue-500/20 flex items-center justify-center">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-center mt-2 text-neutral-600 dark:text-neutral-400">
                    {option.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Brightness Control */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Brightness
              </label>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {brightness}%
              </span>
            </div>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="100"
                value={brightness}
                onChange={(e) =>
                  handleBrightnessChange(parseInt(e.target.value))
                }
                className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500
                          [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg
                          [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:scale-125"
              />
              <div className="absolute top-1/2 -translate-y-1/2 left-0  right-0 pointer-events-none">
                
              </div>
            </div>
          </div>

          {/* Apply Button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="w-full py-2.5 px-4 bg-neutral-900 dark:bg-neutral-100 
                       hover:bg-neutral-800 dark:hover:bg-neutral-200
                       text-white dark:text-neutral-900 rounded-xl
                       transition-all duration-200 font-medium text-sm
                       shadow-lg hover:shadow-xl active:scale-95"
          >
            Apply Changes
          </button>
        </div>

        {/* Footer Note */}
        <div className="px-4 pb-4">
          <p className="text-xs text-center text-neutral-500 dark:text-neutral-400">
            Changes apply instantly
          </p>
        </div>
      </div>
    </>
  );
}

export default Settings;
