// db/shopdata.ts
import i15 from "../assets/15.png"
import i15pro from "../assets/15pro.png"
import i5promax from "../assets/15promax.png"
import i17 from "../assets/17.png"
import i17pro from "../assets/17promax.png"

// Import other product images (you'll need to add these assets)

import macbookAir from "../assets/mackbook1.png"
import macbookPro from "../assets/mackbookm3.png"
import macbookProMax from "../assets/macbook4.png"
import macbookbase from "../assets/macbookm5.png"
import ipadPro from "../assets/1pd3.png"
import ipadAir from "../assets/ipad1.png"
import ipadMini from "../assets/1pad2.png"
import ipadnew from "../assets/ipadnew.png"
import imac24 from "../assets/imac.png"
import imac27 from "../assets/pro.png"
import appleWatchUltra from "../assets/applewatch1.png"
import appleWatchSeries9 from "../assets/appleWatch2.png"
import appleWatchSE from "../assets/applewatch3.png"

import headphonesBeats from "../assets/heaimg.png"

import airpodsPro from "../assets/pods.jpg"

import homePod2 from "../assets/homepod.png"

import appleTV4k from "../assets/tv.png"

 import airtag1 from "../assets/ass 2.png"
  import airtag2 from "../assets/airtag.png"


export interface ProductSpecs {
  ram?: string
  storage?: string
  screen?: string
  battery?: string
  camera?: string
  chip?: string
  display?: string
  processor?: string
  connectivity?: string
  waterResistant?: string
  compatibility?: string
  dimensions?: string
  weight?: string
  resolution?: string
  material?:string
  features? :string
  power?:string
  noiseCancellation?:string
    driver?:string
      charging?:string
  
}

export interface Product {
  id: number
  name: string
  image: string
  desc: string
  price: string
  colors?: string[]
  specs: ProductSpecs
  rating: number
  releaseDate: string
  category: string
  
}

// iPhone Data
export const iphones: Product[] = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    image: i17pro,
    desc: "Experience the future with Apple's most advanced iPhone yet. Featuring revolutionary AI capabilities and unprecedented performance.",
    price: "$1,299",
    colors: ["#1C1C1E", "#E8E9EA", "#D4AF37"],
    rating: 4.9,
    releaseDate: "September 2025",
    category: "iPhone",
    specs: {
      ram: "12GB",
      storage: "1TB",
      screen: "6.9-inch Super Retina XDR with ProMotion",
      battery: "Up to 32 hours video playback",
      camera: "48MP Main | 12MP Ultra Wide | 12MP Telephoto",
      chip: "A18 Pro chip with 6-core GPU"
    }
  },
  {
    id: 2,
    name: "iPhone 17 Pro",
    image: i17,
    desc: "Pro-grade camera system with next-generation computational photography.",
    price: "$1,099",
    colors: ["#1C1C1E", "#E8E9EA", "#4A4A4A"],
    rating: 4.8,
    releaseDate: "September 2025",
    category: "iPhone",
    specs: {
      ram: "8GB",
      storage: "512GB",
      screen: "6.3-inch Super Retina XDR with ProMotion",
      battery: "Up to 28 hours video playback",
      camera: "48MP Main | 12MP Ultra Wide | 12MP Telephoto",
      chip: "A18 Pro chip with 5-core GPU"
    }
  },
  {
    id: 3,
    name: "iPhone 17",
    image: i5promax,
    desc: "Powerful performance meets incredible value. The perfect iPhone for everyone.",
    price: "$799",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4", "#87CEEB"],
    rating: 4.7,
    releaseDate: "September 2025",
    category: "iPhone",
    specs: {
      ram: "6GB",
      storage: "256GB",
      screen: "6.1-inch Super Retina XDR",
      battery: "Up to 24 hours video playback",
      camera: "48MP Main | 12MP Ultra Wide",
      chip: "A18 chip with 5-core GPU"
    }
  },
  {
    id: 4,
    name: "iPhone 16 Pro Max",
    image: i15pro,
    desc: "The ultimate iPhone with pro-level features and exceptional battery life.",
    price: "$1,199",
    colors: ["#1C1C1E", "#E8E9EA", "#4A4A4A"],
    rating: 4.8,
    releaseDate: "September 2024",
    category: "iPhone",
    specs: {
      ram: "8GB",
      storage: "1TB",
      screen: "6.7-inch Super Retina XDR with ProMotion",
      battery: "Up to 29 hours video playback",
      camera: "48MP Main | 12MP Ultra Wide | 12MP Telephoto",
      chip: "A17 Pro chip with 6-core GPU"
    }
  },
  {
    id: 5,
    name: "iPhone 16 Pro",
    image: i15,
    desc: "Professional camera system in a more portable design.",
    price: "$999",
    colors: ["#1C1C1E", "#E8E9EA", "#4A4A4A"],
    rating: 4.7,
    releaseDate: "September 2024",
    category: "iPhone",
    specs: {
      ram: "8GB",
      storage: "512GB",
      screen: "6.3-inch Super Retina XDR with ProMotion",
      battery: "Up to 27 hours video playback",
      camera: "48MP Main | 12MP Ultra Wide | 12MP Telephoto",
      chip: "A17 Pro chip with 6-core GPU"
    }
  }
]

//headphones

export const headphones: Product[] = [
  {
    id: 1,
    name: "Beat Studio Pro Max",
    image: headphonesBeats,
    desc: "Studio-quality sound with computational audio and premium design. Over-ear headphones with exceptional noise cancellation.",
    price: "$549",
    colors: ["#1C1C1E", "#E8E9EA", "#87CEEB", "#FF69B4"],
    rating: 4.8,
    releaseDate: "December 2020",
    category: "HeadPhones",
    specs: {
      battery: "Up to 20 hours listening time",
      chip: "H1 chip",
      connectivity: "Bluetooth 5.0",
      noiseCancellation: "Active Noise Cancellation",
      driver: "40mm dynamic drivers",
      charging: "Lightning"
    }
  },
  {
    id: 2,
    name: "Beats Studio Pro",
    image: headphonesBeats,
    desc: "Premium wireless headphones with spatial audio and dynamic head tracking.",
    price: "$349",
    colors: ["#1C1C1E", "#E8E9EA", "#D4AF37", "#FF69B4"],
    rating: 4.7,
    releaseDate: "July 2023",
    category: "HeadPhones",
    specs: {
      battery: "Up to 40 hours listening time",
      chip: "Beats Proprietary",
      connectivity: "Bluetooth 5.3, USB-C",
      noiseCancellation: "Active Noise Cancellation",
      driver: "40mm custom acoustic platform",
      charging: "Fast Fuel USB-C"
    }
  },
  {
    id: 3,
    name: "Beats Studio 3",
    image: headphonesBeats,
    desc: "Wireless noise cancelling headphones with Apple W1 chip and exceptional sound.",
    price: "$249",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4", "#87CEEB"],
    rating: 4.5,
    releaseDate: "September 2017",
    category: "HeadPhones",
    specs: {
      battery: "Up to 22 hours listening time",
      chip: "Apple W1 chip",
      connectivity: "Bluetooth 4.2",
      noiseCancellation: "Pure ANC",
      driver: "40mm drivers",
      charging: "Micro-USB"
    }
  },
  {
    id: 4,
    name: "Beats Solo 4",
    image: headphonesBeats,
    desc: "Wireless on-ear headphones with personalized spatial audio and ultra-light design.",
    price: "$199",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4", "#87CEEB"],
    rating: 4.6,
    releaseDate: "April 2024",
    category: "HeadPhones",
    specs: {
      battery: "Up to 50 hours listening time",
      chip: "Beats Proprietary",
      connectivity: "Bluetooth 5.3, USB-C",
      driver: "40mm drivers",
      charging: "Fast Fuel USB-C"
    }
  }
]

// MacBook Data
export const macbooks: Product[] = [
  {
    id: 1,
    name: "MacBook Pro 16",
    image: macbookPro,
    desc: "The most powerful MacBook ever with M3 Max chip, perfect for professionals and creators.",
    price: "$2,499",
    colors: ["#1C1C1E", "#E8E9EA"],
    rating: 4.9,
    releaseDate: "October 2024",
    category: "MacBook",
    specs: {
      ram: "36GB",
      storage: "1TB SSD",
      screen: "16.2-inch Liquid Retina XDR",
      battery: "Up to 22 hours",
      camera: "1080p FaceTime HD",
      chip: "Apple M3 Max with 16-core GPU"
    }
  },
  {
    id: 2,
    name: "MacBook Pro 14",
    image: macbookProMax,
    desc: "Incredible performance in a compact design, ideal for developers and designers.",
    price: "$1,999",
    colors: ["#1C1C1E", "#E8E9EA"],
    rating: 4.8,
    releaseDate: "October 2024",
    category: "MacBook",
    specs: {
      ram: "18GB",
      storage: "512GB SSD",
      screen: "14.2-inch Liquid Retina XDR",
      battery: "Up to 18 hours",
      camera: "1080p FaceTime HD",
      chip: "Apple M3 Pro with 14-core GPU"
    }
  },
  {
    id: 3,
    name: "MacBook Air 15",
    image: macbookAir,
    desc: "Ultra-thin and lightweight, perfect for everyday use and portability.",
    price: "$1,299",
    colors: ["#1C1C1E", "#E8E9EA", "#D4AF37"],
    rating: 4.7,
    releaseDate: "June 2024",
    category: "MacBook",
    specs: {
      ram: "8GB",
      storage: "256GB SSD",
      screen: "15.3-inch Liquid Retina",
      battery: "Up to 18 hours",
      camera: "1080p FaceTime HD",
      chip: "Apple M3 with 10-core GPU"
    }
  },
  {
    id: 4,
    name: "MacBook Air 13",
    image: macbookbase,
    desc: "Supercharged by the M3 chip, with incredible battery life and stunning display.",
    price: "$1,099",
    colors: ["#1C1C1E", "#E8E9EA", "#D4AF37"],
    rating: 4.7,
    releaseDate: "March 2024",
    category: "MacBook",
    specs: {
      ram: "8GB",
      storage: "256GB SSD",
      screen: "13.6-inch Liquid Retina",
      battery: "Up to 18 hours",
      camera: "1080p FaceTime HD",
      chip: "Apple M3 with 8-core GPU"
    }
  }
]

// iPad Data
export const ipads: Product[] = [
  {
    id: 1,
    name: "iPad Pro 13",
    image: ipadPro,
    desc: "The ultimate iPad experience with M4 chip and Ultra Retina XDR display.",
    price: "$1,299",
    colors: ["#1C1C1E", "#E8E9EA"],
    rating: 4.9,
    releaseDate: "May 2024",
    category: "iPad",
    specs: {
      ram: "8GB",
      storage: "256GB",
      screen: "13-inch Ultra Retina XDR",
      battery: "Up to 10 hours",
      camera: "12MP Wide",
      chip: "Apple M4 chip"
    }
  },
  {
    id: 2,
    name: "iPad Pro 11",
    image: ipadMini,
    desc: "Incredible power and portability in a compact form factor.",
    price: "$999",
    colors: ["#1C1C1E", "#E8E9EA"],
    rating: 4.8,
    releaseDate: "May 2024",
    category: "iPad",
    specs: {
      ram: "8GB",
      storage: "256GB",
      screen: "11-inch Ultra Retina XDR",
      battery: "Up to 10 hours",
      camera: "12MP Wide",
      chip: "Apple M4 chip"
    }
  },
  {
    id: 3,
    name: "iPad Air",
    image: ipadAir,
    desc: "Powerful performance with M2 chip, available in stunning colors.",
    price: "$599",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4", "#87CEEB"],
    rating: 4.7,
    releaseDate: "March 2024",
    category: "iPad",
    specs: {
      ram: "8GB",
      storage: "128GB",
      screen: "10.9-inch Liquid Retina",
      battery: "Up to 10 hours",
      camera: "12MP Wide",
      chip: "Apple M2 chip"
    }
  },
  {
    id: 4,
    name: "iPad Mini",
    image: ipadnew,
    desc: "Full iPad experience in a super-portable design.",
    price: "$499",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4"],
    rating: 4.6,
    releaseDate: "September 2023",
    category: "iPad",
    specs: {
      ram: "4GB",
      storage: "64GB",
      screen: "8.3-inch Liquid Retina",
      battery: "Up to 10 hours",
      camera: "12MP Wide",
      chip: "A15 Bionic chip"
    }
  }
]

// iMac Data
export const imacs: Product[] = [
  {
    id: 1,
    name: "iMac 24",
    image: imac24,
    desc: "Stunning all-in-one desktop with M3 chip and vibrant colors.",
    price: "$1,299",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4", "#87CEEB", "#D4AF37"],
    rating: 4.8,
    releaseDate: "October 2023",
    category: "iMac",
    specs: {
      ram: "8GB",
      storage: "256GB SSD",
      screen: "24-inch 4.5K Retina",
      camera: "1080p FaceTime HD",
      chip: "Apple M3 chip",
      connectivity: "Wi-Fi 6E, Bluetooth 5.3"
    }
  },
  {
    id: 2,
    name: "iMac 27 (Refurbished)",
    image: imac27,
    desc: "Powerful desktop with stunning 5K display, available refurbished.",
    price: "$1,899",
    colors: ["#1C1C1E", "#E8E9EA"],
    rating: 4.7,
    releaseDate: "August 2022",
    category: "iMac",
    specs: {
      ram: "16GB",
      storage: "512GB SSD",
      screen: "27-inch 5K Retina",
      camera: "1080p FaceTime HD",
      chip: "Intel Core i7",
      connectivity: "Wi-Fi 6, Bluetooth 5.0"
    }
  }
]

// Apple Watch Data
export const watches: Product[] = [
  {
    id: 1,
    name: "Apple Watch Ultra 2",
    image: appleWatchUltra,
    desc: "The most rugged and capable Apple Watch, built for exploration and endurance.",
    price: "$799",
    colors: ["#1C1C1E"],
    rating: 4.9,
    releaseDate: "September 2024",
    category: "Watch",
    specs: {
      screen: "49mm Titanium Case",
      battery: "Up to 36 hours",
      waterResistant: "100m",
      chip: "S9 SiP",
      connectivity: "GPS + Cellular"
    }
  },
  {
    id: 2,
    name: "Apple Watch Series 9",
    image: appleWatchSeries9,
    desc: "Essential features with advanced health capabilities.",
    price: "$399",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4", "#87CEEB"],
    rating: 4.8,
    releaseDate: "September 2023",
    category: "Watch",
    specs: {
      screen: "41mm or 45mm Aluminum",
      battery: "Up to 18 hours",
      waterResistant: "50m",
      chip: "S9 SiP",
      connectivity: "GPS"
    }
  },
  {
    id: 3,
    name: "Apple Watch SE",
    image: appleWatchSE,
    desc: "Great features at a great price.",
    price: "$249",
    colors: ["#1C1C1E", "#E8E9EA", "#FF69B4"],
    rating: 4.6,
    releaseDate: "September 2023",
    category: "Watch",
    specs: {
      screen: "40mm or 44mm Aluminum",
      battery: "Up to 18 hours",
      waterResistant: "50m",
      chip: "S8 SiP",
      connectivity: "GPS"
    }
  }
]

// AirPods Data
export const airpods: Product[] = [
  {
    id: 1,
    name: "AirPods Pro (2nd Gen)",
    image: airpodsPro,
    desc: "Active Noise Cancellation, Adaptive Audio, and personalized spatial audio.",
    price: "$249",
    rating: 4.9,
    releaseDate: "September 2023",
    category: "AirPods",
    specs: {
      battery: "Up to 6 hours listening time",
      chip: "H2 chip",
      connectivity: "Bluetooth 5.3",
      waterResistant: "IP54"
    }
  },
  {
    id: 2,
    name: "AirPods Max",
    image: airpodsPro,
    desc: "Studio-quality sound with computational audio and premium design.",
    price: "$549",
    colors: ["#1C1C1E", "#E8E9EA", "#87CEEB", "#FF69B4"],
    rating: 4.8,
    releaseDate: "December 2020",
    category: "AirPods",
    specs: {
      battery: "Up to 20 hours listening time",
      chip: "H1 chip",
      connectivity: "Bluetooth 5.0"
    }
  },
  {
    id: 3,
    name: "AirPods (3rd Gen)",
    image: airpodsPro,
    desc: "Spatial audio, sweat and water resistant, and magical experience.",
    price: "$169",
    rating: 4.7,
    releaseDate: "October 2021",
    category: "AirPods",
    specs: {
      battery: "Up to 6 hours listening time",
      chip: "H1 chip",
      connectivity: "Bluetooth 5.0",
      waterResistant: "IPX4"
    }
  }
]

// HomePod Data
export const homepods: Product[] = [
  {
    id: 1,
    name: "HomePod (2nd Gen)",
    image: homePod2,
    desc: "Room-filling sound, Siri smarts, and smart home hub.",
    price: "$299",
    colors: ["#1C1C1E", "#E8E9EA"],
    rating: 4.7,
    releaseDate: "February 2023",
    category: "HomePods",
    specs: {
      chip: "S7 chip",
      connectivity: "Wi-Fi 4, Bluetooth 5.0",
      dimensions: "6.6 inches tall"
    }
  },
  {
    id: 2,
    name: "HomePod Mini",
    image: homePod2,
    desc: "Big sound in a compact design with Siri and smart home features.",
    price: "$99",
    colors: ["#1C1C1E", "#E8E9EA", "#87CEEB", "#FF69B4"],
    rating: 4.6,
    releaseDate: "November 2020",
    category: "HomePods",
    specs: {
      chip: "S5 chip",
      connectivity: "Wi-Fi 4, Bluetooth 5.0",
      dimensions: "3.3 inches tall"
    }
  }
]

// Apple TV Data
export const appleTVs: Product[] = [
  {
    id: 1,
    name: "Apple TV 4K (3rd Gen)",
    image: appleTV4k,
    desc: "Cinematic experience with A15 Bionic chip, Dolby Vision, and HDR10+.",
    price: "$129",
    rating: 4.8,
    releaseDate: "November 2022",
    category: "AppleTV",
    specs: {
      chip: "A15 Bionic",
      storage: "64GB or 128GB",
      connectivity: "Wi-Fi 6, Bluetooth 5.0",
      resolution: "4K HDR"
    }
  },
  {
    id: 2,
    name: "Apple TV HD",
    image: appleTV4k,
    desc: "Smart entertainment with access to streaming services.",
    price: "$99",
    rating: 4.5,
    releaseDate: "October 2015",
    category: "AppleTV",
    specs: {
      chip: "A8 chip",
      storage: "32GB",
      connectivity: "Wi-Fi 5, Bluetooth 4.0",
      resolution: "1080p HD"
    }
  }
]

// Accessories Data
export const accessories: Product[] = [
 
  {
    id: 1,
    name: "MagSafe Battery Pack",
    image: airtag1,
    desc: "Portable charging on the go with magnetic attachment.",
    price: "$99",
    rating: 4.5,
    releaseDate: "July 2021",
    category: "Accessories",
    specs: {
      battery: "1460mAh",
      connectivity: "Lightning, MagSafe",
      compatibility: "iPhone 12 and later"
    }
  },
   {
    id: 2,
    name: "AirTag",
    image: airtag2,
    desc: "Lose your knack for losing things.",
    price: "$29",
    rating: 4.7,
    releaseDate: "April 2021",
    category: "Accessories",
    specs: {
      battery: "User-replaceable",
      connectivity: "Bluetooth, Ultra-Wideband",
      waterResistant: "IP67"
    }
  },
  {

    id: 3,
    name: "MagSafe Charger",
    image: airtag1,
    desc: "Fast wireless charging with perfect alignment.",
    price: "$39",
    rating: 4.8,
    releaseDate: "October 2020",
    category: "Accessories",
    specs: {
      power: "15W",
      connectivity: "USB-C",
      compatibility: "iPhone 8 and later"
    }
  },
  {
    id: 4,
    name: "Leather Case",
    image: airtag1,
    desc: "Protection with a premium feel, specially designed for iPhone.",
    price: "$59",
    colors: ["#1C1C1E", "#D4AF37", "#4A4A4A"],
    rating: 4.6,
    releaseDate: "September 2023",
    category: "Accessories",
    specs: {
      material: "Leather",
      compatibility: "iPhone 15 series",
      features: "MagSafe compatible"
    }
  }
]

// Combined product map
export const productsByCategory: Record<string, Product[]> = {
  iPhone: iphones,
  iPad: ipads,
  iMac: imacs,
  MacBook: macbooks,
  Watch: watches,
  HeadPhones: headphones,
  AirPods: airpods,
  Accessories: accessories,
  AirTags: accessories.filter(a => a.name === "AirTag"),
  HomePods: homepods,
  AppleTV: appleTVs
}