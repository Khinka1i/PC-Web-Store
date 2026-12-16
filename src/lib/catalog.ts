import type { Category, CategoryId, Group, Product } from "./types";
import { discountPct } from "./format";
import { imagesFor } from "./images";

export const GROUPS: { id: Group; name: string; blurb: string }[] = [
  { id: "components", name: "PC Components", blurb: "Everything to build or upgrade your rig" },
  { id: "prebuilt", name: "Prebuilt PCs", blurb: "Assembled, tested and ready to plug in" },
  { id: "accessories", name: "Accessories", blurb: "Monitors, peripherals and audio" },
];

export const CATEGORIES: Category[] = [
  { id: "cpu", name: "Processors", group: "components", filters: ["Socket", "Cores", "Series"] },
  { id: "gpu", name: "Graphics Cards", group: "components", filters: ["Chipset", "VRAM", "Chip maker"] },
  { id: "motherboard", name: "Motherboards", group: "components", filters: ["Socket", "Chipset", "Form factor", "Memory"] },
  { id: "ram", name: "Memory (RAM)", group: "components", filters: ["Type", "Capacity", "Speed", "RGB"] },
  { id: "storage", name: "Storage", group: "components", filters: ["Type", "Capacity", "Interface"] },
  { id: "psu", name: "Power Supplies", group: "components", filters: ["Wattage", "Efficiency", "Modular"] },
  { id: "case", name: "Cases", group: "components", filters: ["Form factor", "Color", "Side panel"] },
  { id: "cooling", name: "Cooling", group: "components", filters: ["Type", "Size", "RGB"] },
  { id: "gaming-pc", name: "Gaming PCs", group: "prebuilt", filters: ["CPU", "GPU", "RAM", "Storage", "Tier"] },
  { id: "workstation", name: "Workstations", group: "prebuilt", filters: ["CPU", "GPU", "RAM", "Storage"] },
  { id: "office-pc", name: "Home & Office PCs", group: "prebuilt", filters: ["CPU", "RAM", "Storage", "Form factor"] },
  { id: "monitor", name: "Monitors", group: "accessories", filters: ["Size", "Resolution", "Refresh rate", "Panel"] },
  { id: "keyboard", name: "Keyboards", group: "accessories", filters: ["Layout", "Switch", "Connection"] },
  { id: "mouse", name: "Mice", group: "accessories", filters: ["Connection", "Weight", "Grip"] },
  { id: "headset", name: "Headsets", group: "accessories", filters: ["Connection", "Microphone", "Surround"] },
  { id: "webcam", name: "Webcams", group: "accessories", filters: ["Resolution", "Frame rate"] },
];

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);
export const groupOf = (cat: CategoryId): Group => categoryById(cat)!.group;

type Raw = [CategoryId, string, string, number, Record<string, string>, Partial<Product>?];

// [category, brand, name, price, specs, extra]
const RAW: Raw[] = [
  // ---------- CPUs ----------
  ["cpu", "AMD", "Ryzen 7 9800X3D", 479, { Socket: "AM5", Cores: "8", Threads: "16", "Boost clock": "5.2 GHz", TDP: "120 W", Series: "Ryzen 7" }, { featured: true }],
  ["cpu", "AMD", "Ryzen 9 9950X", 589, { Socket: "AM5", Cores: "16", Threads: "32", "Boost clock": "5.7 GHz", TDP: "170 W", Series: "Ryzen 9" }, { oldPrice: 649 }],
  ["cpu", "AMD", "Ryzen 5 9600X", 229, { Socket: "AM5", Cores: "6", Threads: "12", "Boost clock": "5.4 GHz", TDP: "65 W", Series: "Ryzen 5" }],
  ["cpu", "AMD", "Ryzen 5 7600", 179, { Socket: "AM5", Cores: "6", Threads: "12", "Boost clock": "5.1 GHz", TDP: "65 W", Series: "Ryzen 5" }, { oldPrice: 199 }],
  ["cpu", "Intel", "Core Ultra 9 285K", 579, { Socket: "LGA1851", Cores: "24", Threads: "24", "Boost clock": "5.7 GHz", TDP: "125 W", Series: "Core Ultra 9" }],
  ["cpu", "Intel", "Core Ultra 7 265K", 379, { Socket: "LGA1851", Cores: "20", Threads: "20", "Boost clock": "5.5 GHz", TDP: "125 W", Series: "Core Ultra 7" }, { oldPrice: 399 }],
  ["cpu", "Intel", "Core Ultra 5 245K", 289, { Socket: "LGA1851", Cores: "14", Threads: "14", "Boost clock": "5.2 GHz", TDP: "125 W", Series: "Core Ultra 5" }],
  ["cpu", "Intel", "Core i5-14400F", 169, { Socket: "LGA1700", Cores: "10", Threads: "16", "Boost clock": "4.7 GHz", TDP: "65 W", Series: "Core i5" }],

  // ---------- GPUs ----------
  ["gpu", "ASUS", "ROG Astral GeForce RTX 5090 32GB", 2799, { Chipset: "RTX 5090", VRAM: "32 GB", "Chip maker": "NVIDIA", "Boost clock": "2610 MHz", Length: "357 mm", "Recommended PSU": "1000 W" }, { featured: true }],
  ["gpu", "MSI", "GeForce RTX 5080 Gaming Trio 16GB", 1299, { Chipset: "RTX 5080", VRAM: "16 GB", "Chip maker": "NVIDIA", "Boost clock": "2655 MHz", Length: "338 mm", "Recommended PSU": "850 W" }],
  ["gpu", "Gigabyte", "GeForce RTX 5070 Ti Eagle 16GB", 829, { Chipset: "RTX 5070 Ti", VRAM: "16 GB", "Chip maker": "NVIDIA", "Boost clock": "2452 MHz", Length: "304 mm", "Recommended PSU": "750 W" }, { oldPrice: 879 }],
  ["gpu", "Zotac", "GeForce RTX 5070 Twin Edge 12GB", 579, { Chipset: "RTX 5070", VRAM: "12 GB", "Chip maker": "NVIDIA", "Boost clock": "2512 MHz", Length: "230 mm", "Recommended PSU": "650 W" }],
  ["gpu", "ASUS", "Dual GeForce RTX 5060 Ti 16GB", 449, { Chipset: "RTX 5060 Ti", VRAM: "16 GB", "Chip maker": "NVIDIA", "Boost clock": "2647 MHz", Length: "229 mm", "Recommended PSU": "600 W" }],
  ["gpu", "Sapphire", "Pulse Radeon RX 9070 XT 16GB", 699, { Chipset: "RX 9070 XT", VRAM: "16 GB", "Chip maker": "AMD", "Boost clock": "2970 MHz", Length: "320 mm", "Recommended PSU": "750 W" }, { featured: true }],
  ["gpu", "PowerColor", "Hellhound Radeon RX 9070 16GB", 589, { Chipset: "RX 9070", VRAM: "16 GB", "Chip maker": "AMD", "Boost clock": "2520 MHz", Length: "322 mm", "Recommended PSU": "700 W" }, { oldPrice: 629 }],
  ["gpu", "XFX", "Swift Radeon RX 9060 XT 16GB", 379, { Chipset: "RX 9060 XT", VRAM: "16 GB", "Chip maker": "AMD", "Boost clock": "3130 MHz", Length: "250 mm", "Recommended PSU": "550 W" }],
  ["gpu", "Intel", "Arc B580 12GB", 259, { Chipset: "Arc B580", VRAM: "12 GB", "Chip maker": "Intel", "Boost clock": "2670 MHz", Length: "272 mm", "Recommended PSU": "600 W" }],

  // ---------- Motherboards ----------
  ["motherboard", "ASUS", "ROG Strix X870E-E Gaming WiFi", 499, { Socket: "AM5", Chipset: "X870E", "Form factor": "ATX", Memory: "DDR5", "M.2 slots": "5", WiFi: "Wi-Fi 7" }],
  ["motherboard", "MSI", "MAG B850 Tomahawk WiFi", 259, { Socket: "AM5", Chipset: "B850", "Form factor": "ATX", Memory: "DDR5", "M.2 slots": "4", WiFi: "Wi-Fi 7" }, { featured: true }],
  ["motherboard", "Gigabyte", "B650M Aorus Elite AX", 189, { Socket: "AM5", Chipset: "B650", "Form factor": "Micro-ATX", Memory: "DDR5", "M.2 slots": "2", WiFi: "Wi-Fi 6E" }, { oldPrice: 209 }],
  ["motherboard", "ASRock", "B650I Lightning WiFi", 199, { Socket: "AM5", Chipset: "B650", "Form factor": "Mini-ITX", Memory: "DDR5", "M.2 slots": "2", WiFi: "Wi-Fi 6E" }],
  ["motherboard", "ASUS", "TUF Gaming Z890-Plus WiFi", 299, { Socket: "LGA1851", Chipset: "Z890", "Form factor": "ATX", Memory: "DDR5", "M.2 slots": "4", WiFi: "Wi-Fi 7" }],
  ["motherboard", "MSI", "PRO B860M-A WiFi", 159, { Socket: "LGA1851", Chipset: "B860", "Form factor": "Micro-ATX", Memory: "DDR5", "M.2 slots": "2", WiFi: "Wi-Fi 6E" }],
  ["motherboard", "Gigabyte", "B760 Gaming X DDR4", 139, { Socket: "LGA1700", Chipset: "B760", "Form factor": "ATX", Memory: "DDR4", "M.2 slots": "2", WiFi: "None" }],

  // ---------- RAM ----------
  ["ram", "Corsair", "Vengeance RGB 32GB (2x16) DDR5-6000 CL30", 119, { Type: "DDR5", Capacity: "32 GB", Speed: "6000 MT/s", Latency: "CL30", RGB: "Yes" }, { featured: true }],
  ["ram", "G.Skill", "Trident Z5 Neo RGB 64GB (2x32) DDR5-6000", 219, { Type: "DDR5", Capacity: "64 GB", Speed: "6000 MT/s", Latency: "CL30", RGB: "Yes" }],
  ["ram", "Kingston", "Fury Beast 32GB (2x16) DDR5-5600", 94, { Type: "DDR5", Capacity: "32 GB", Speed: "5600 MT/s", Latency: "CL36", RGB: "No" }, { oldPrice: 109 }],
  ["ram", "Crucial", "Pro 16GB (2x8) DDR5-5600", 52, { Type: "DDR5", Capacity: "16 GB", Speed: "5600 MT/s", Latency: "CL46", RGB: "No" }],
  ["ram", "TeamGroup", "T-Force Delta RGB 48GB (2x24) DDR5-7200", 179, { Type: "DDR5", Capacity: "48 GB", Speed: "7200 MT/s", Latency: "CL34", RGB: "Yes" }],
  ["ram", "Corsair", "Vengeance LPX 16GB (2x8) DDR4-3200", 39, { Type: "DDR4", Capacity: "16 GB", Speed: "3200 MT/s", Latency: "CL16", RGB: "No" }],
  ["ram", "G.Skill", "Ripjaws V 32GB (2x16) DDR4-3600", 69, { Type: "DDR4", Capacity: "32 GB", Speed: "3600 MT/s", Latency: "CL18", RGB: "No" }],

  // ---------- Storage ----------
  ["storage", "Samsung", "990 Pro 2TB NVMe SSD", 169, { Type: "NVMe SSD", Capacity: "2 TB", Interface: "PCIe 4.0", "Read speed": "7450 MB/s", "Write speed": "6900 MB/s" }, { featured: true, oldPrice: 189 }],
  ["storage", "WD", "Black SN850X 1TB NVMe SSD", 89, { Type: "NVMe SSD", Capacity: "1 TB", Interface: "PCIe 4.0", "Read speed": "7300 MB/s", "Write speed": "6300 MB/s" }],
  ["storage", "Crucial", "T705 2TB Gen5 NVMe SSD", 279, { Type: "NVMe SSD", Capacity: "2 TB", Interface: "PCIe 5.0", "Read speed": "14500 MB/s", "Write speed": "12700 MB/s" }],
  ["storage", "Kingston", "NV3 4TB NVMe SSD", 229, { Type: "NVMe SSD", Capacity: "4 TB", Interface: "PCIe 4.0", "Read speed": "6000 MB/s", "Write speed": "5000 MB/s" }],
  ["storage", "Samsung", "870 EVO 1TB SATA SSD", 79, { Type: "SATA SSD", Capacity: "1 TB", Interface: "SATA III", "Read speed": "560 MB/s", "Write speed": "530 MB/s" }],
  ["storage", "Seagate", "BarraCuda 4TB HDD", 84, { Type: "HDD", Capacity: "4 TB", Interface: "SATA III", "Read speed": "190 MB/s", RPM: "5400" }],
  ["storage", "WD", "Red Plus 8TB NAS HDD", 189, { Type: "HDD", Capacity: "8 TB", Interface: "SATA III", "Read speed": "215 MB/s", RPM: "5640" }],

  // ---------- PSUs ----------
  ["psu", "Corsair", "RM850x 850W", 139, { Wattage: "850 W", Efficiency: "80+ Gold", Modular: "Full", "ATX 3.1": "Yes" }, { featured: true }],
  ["psu", "Seasonic", "Prime TX-1000 1000W", 289, { Wattage: "1000 W", Efficiency: "80+ Titanium", Modular: "Full", "ATX 3.1": "Yes" }],
  ["psu", "be quiet!", "Pure Power 12 M 750W", 99, { Wattage: "750 W", Efficiency: "80+ Gold", Modular: "Full", "ATX 3.1": "Yes" }, { oldPrice: 114 }],
  ["psu", "MSI", "MAG A650BN 650W", 59, { Wattage: "650 W", Efficiency: "80+ Bronze", Modular: "Non-modular", "ATX 3.1": "No" }],
  ["psu", "Cooler Master", "MWE Gold 1250 V2", 179, { Wattage: "1250 W", Efficiency: "80+ Gold", Modular: "Full", "ATX 3.1": "Yes" }],
  ["psu", "Thermaltake", "Smart BM3 550W", 54, { Wattage: "550 W", Efficiency: "80+ Bronze", Modular: "Semi", "ATX 3.1": "No" }],

  // ---------- Cases ----------
  ["case", "Lian Li", "O11 Dynamic EVO", 159, { "Form factor": "Mid Tower", Color: "Black", "Side panel": "Tempered glass", "Max GPU length": "426 mm", "Fans included": "0" }, { featured: true }],
  ["case", "Fractal Design", "North", 139, { "Form factor": "Mid Tower", Color: "Black", "Side panel": "Mesh", "Max GPU length": "355 mm", "Fans included": "2" }],
  ["case", "NZXT", "H6 Flow", 109, { "Form factor": "Mid Tower", Color: "White", "Side panel": "Tempered glass", "Max GPU length": "365 mm", "Fans included": "3" }, { oldPrice: 129 }],
  ["case", "Corsair", "4000D Airflow", 94, { "Form factor": "Mid Tower", Color: "White", "Side panel": "Tempered glass", "Max GPU length": "360 mm", "Fans included": "2" }],
  ["case", "Cooler Master", "NR200P V2", 109, { "Form factor": "Mini-ITX", Color: "Black", "Side panel": "Tempered glass", "Max GPU length": "336 mm", "Fans included": "2" }],
  ["case", "be quiet!", "Dark Base Pro 901", 279, { "Form factor": "Full Tower", Color: "Black", "Side panel": "Tempered glass", "Max GPU length": "491 mm", "Fans included": "3" }],
  ["case", "Montech", "Air 903 Max", 89, { "Form factor": "Mid Tower", Color: "Black", "Side panel": "Mesh", "Max GPU length": "400 mm", "Fans included": "4" }],

  // ---------- Cooling ----------
  ["cooling", "Noctua", "NH-D15 G2", 149, { Type: "Air cooler", Size: "140 mm", RGB: "No", "Noise level": "24.8 dBA" }],
  ["cooling", "Thermalright", "Peerless Assassin 120 SE", 39, { Type: "Air cooler", Size: "120 mm", RGB: "No", "Noise level": "25.6 dBA" }, { featured: true }],
  ["cooling", "Arctic", "Liquid Freezer III 360", 119, { Type: "AIO liquid", Size: "360 mm", RGB: "No", "Noise level": "22.5 dBA" }, { oldPrice: 134 }],
  ["cooling", "NZXT", "Kraken Elite 360 RGB", 279, { Type: "AIO liquid", Size: "360 mm", RGB: "Yes", "Noise level": "30 dBA" }],
  ["cooling", "Corsair", "iCUE Link H150i RGB", 219, { Type: "AIO liquid", Size: "360 mm", RGB: "Yes", "Noise level": "28 dBA" }],
  ["cooling", "Lian Li", "Galahad II Trinity 240", 129, { Type: "AIO liquid", Size: "240 mm", RGB: "Yes", "Noise level": "27 dBA" }],
  ["cooling", "be quiet!", "Pure Rock 3", 44, { Type: "Air cooler", Size: "120 mm", RGB: "No", "Noise level": "23.3 dBA" }],

  // ---------- Prebuilt: Gaming ----------
  ["gaming-pc", "VoltForge", "Apex Ultra RTX 5090 Gaming PC", 4899, { CPU: "Ryzen 7 9800X3D", GPU: "RTX 5090", RAM: "64 GB DDR5", Storage: "4 TB NVMe", Tier: "Enthusiast", PSU: "1200 W Platinum", Cooling: "360 mm AIO", OS: "Windows 11 Home" }, { featured: true }],
  ["gaming-pc", "VoltForge", "Apex Pro RTX 5080 Gaming PC", 2799, { CPU: "Ryzen 7 9800X3D", GPU: "RTX 5080", RAM: "32 GB DDR5", Storage: "2 TB NVMe", Tier: "High-end", PSU: "850 W Gold", Cooling: "360 mm AIO", OS: "Windows 11 Home" }, { oldPrice: 2999 }],
  ["gaming-pc", "VoltForge", "Vector RX 9070 XT Gaming PC", 1849, { CPU: "Ryzen 7 9700X", GPU: "RX 9070 XT", RAM: "32 GB DDR5", Storage: "2 TB NVMe", Tier: "High-end", PSU: "850 W Gold", Cooling: "240 mm AIO", OS: "Windows 11 Home" }, { featured: true }],
  ["gaming-pc", "VoltForge", "Vector RTX 5070 Ti Gaming PC", 1999, { CPU: "Core Ultra 7 265K", GPU: "RTX 5070 Ti", RAM: "32 GB DDR5", Storage: "2 TB NVMe", Tier: "High-end", PSU: "850 W Gold", Cooling: "360 mm AIO", OS: "Windows 11 Home" }],
  ["gaming-pc", "VoltForge", "Spark RTX 5060 Ti Gaming PC", 1199, { CPU: "Ryzen 5 9600X", GPU: "RTX 5060 Ti", RAM: "16 GB DDR5", Storage: "1 TB NVMe", Tier: "Mid-range", PSU: "650 W Gold", Cooling: "Air cooler", OS: "Windows 11 Home" }, { oldPrice: 1299 }],
  ["gaming-pc", "VoltForge", "Spark RX 9060 XT Gaming PC", 999, { CPU: "Ryzen 5 7600", GPU: "RX 9060 XT", RAM: "16 GB DDR5", Storage: "1 TB NVMe", Tier: "Mid-range", PSU: "650 W Bronze", Cooling: "Air cooler", OS: "Windows 11 Home" }],
  ["gaming-pc", "VoltForge", "Starter Arc B580 Gaming PC", 799, { CPU: "Core i5-14400F", GPU: "Arc B580", RAM: "16 GB DDR4", Storage: "1 TB NVMe", Tier: "Entry", PSU: "550 W Bronze", Cooling: "Air cooler", OS: "Windows 11 Home" }],
  ["gaming-pc", "VoltForge", "Mini ITX RTX 5070 Gaming PC", 1549, { CPU: "Ryzen 7 9700X", GPU: "RTX 5070", RAM: "32 GB DDR5", Storage: "1 TB NVMe", Tier: "Mid-range", PSU: "750 W SFX Gold", Cooling: "Low-profile air", OS: "Windows 11 Home" }],

  // ---------- Prebuilt: Workstation ----------
  ["workstation", "VoltForge", "Creator X 9950X Workstation", 3499, { CPU: "Ryzen 9 9950X", GPU: "RTX 5080", RAM: "128 GB DDR5", Storage: "4 TB NVMe", PSU: "1000 W Titanium", OS: "Windows 11 Pro" }, { featured: true }],
  ["workstation", "VoltForge", "Creator 285K Workstation", 2899, { CPU: "Core Ultra 9 285K", GPU: "RTX 5070 Ti", RAM: "64 GB DDR5", Storage: "2 TB NVMe", PSU: "850 W Gold", OS: "Windows 11 Pro" }],
  ["workstation", "VoltForge", "Studio Compact 9900X Workstation", 2199, { CPU: "Ryzen 9 9900X", GPU: "RTX 5070", RAM: "64 GB DDR5", Storage: "2 TB NVMe", PSU: "850 W Gold", OS: "Windows 11 Pro" }, { oldPrice: 2399 }],
  ["workstation", "VoltForge", "Render Farm Node 5090", 5999, { CPU: "Ryzen 9 9950X", GPU: "RTX 5090", RAM: "128 GB DDR5", Storage: "8 TB NVMe", PSU: "1600 W Titanium", OS: "Windows 11 Pro" }],

  // ---------- Prebuilt: Office ----------
  ["office-pc", "VoltForge", "Essential Mini PC", 449, { CPU: "Core Ultra 5 225", RAM: "16 GB DDR5", Storage: "512 GB NVMe", "Form factor": "Mini PC", OS: "Windows 11 Home" }],
  ["office-pc", "VoltForge", "Essential Tower", 599, { CPU: "Ryzen 5 8600G", RAM: "16 GB DDR5", Storage: "1 TB NVMe", "Form factor": "Tower", OS: "Windows 11 Home" }, { oldPrice: 649 }],
  ["office-pc", "VoltForge", "Business Pro SFF", 849, { CPU: "Core Ultra 7 265", RAM: "32 GB DDR5", Storage: "1 TB NVMe", "Form factor": "Small form factor", OS: "Windows 11 Pro" }],
  ["office-pc", "VoltForge", "Home Media Mini PC", 379, { CPU: "Ryzen 5 7430U", RAM: "16 GB DDR4", Storage: "512 GB NVMe", "Form factor": "Mini PC", OS: "Windows 11 Home" }],

  // ---------- Monitors ----------
  ["monitor", "ASUS", "ROG Swift PG27UCDM 27\" 4K OLED", 1099, { Size: "27\"", Resolution: "3840x2160", "Refresh rate": "240 Hz", Panel: "OLED", "Response time": "0.03 ms" }, { featured: true }],
  ["monitor", "LG", "UltraGear 27GS95QE 27\" OLED", 799, { Size: "27\"", Resolution: "2560x1440", "Refresh rate": "240 Hz", Panel: "OLED", "Response time": "0.03 ms" }, { oldPrice: 899 }],
  ["monitor", "Samsung", "Odyssey G9 49\" Curved", 1299, { Size: "49\"", Resolution: "5120x1440", "Refresh rate": "240 Hz", Panel: "OLED", "Response time": "0.03 ms" }],
  ["monitor", "Dell", "S2725DS 27\" QHD", 229, { Size: "27\"", Resolution: "2560x1440", "Refresh rate": "100 Hz", Panel: "IPS", "Response time": "4 ms" }],
  ["monitor", "AOC", "24G4X 24\" Gaming", 129, { Size: "24\"", Resolution: "1920x1080", "Refresh rate": "180 Hz", Panel: "IPS", "Response time": "1 ms" }],
  ["monitor", "MSI", "MAG 274QRF X24 27\"", 279, { Size: "27\"", Resolution: "2560x1440", "Refresh rate": "240 Hz", Panel: "IPS", "Response time": "1 ms" }],
  ["monitor", "Gigabyte", "M32U 32\" 4K", 549, { Size: "32\"", Resolution: "3840x2160", "Refresh rate": "144 Hz", Panel: "IPS", "Response time": "1 ms" }, { oldPrice: 599 }],
  ["monitor", "BenQ", "Zowie XL2546X 24.5\"", 499, { Size: "24.5\"", Resolution: "1920x1080", "Refresh rate": "240 Hz", Panel: "TN", "Response time": "0.5 ms" }],

  // ---------- Keyboards ----------
  ["keyboard", "Wooting", "80HE Analog Keyboard", 199, { Layout: "75%", Switch: "Magnetic (Hall effect)", Connection: "Wired", RGB: "Yes" }, { featured: true }],
  ["keyboard", "Keychron", "Q1 Max Wireless", 219, { Layout: "75%", Switch: "Linear", Connection: "Wireless", RGB: "Yes" }],
  ["keyboard", "Logitech", "G915 X TKL Lightspeed", 229, { Layout: "TKL", Switch: "Tactile", Connection: "Wireless", RGB: "Yes" }, { oldPrice: 249 }],
  ["keyboard", "Razer", "Huntsman V3 Pro", 249, { Layout: "Full size", Switch: "Optical", Connection: "Wired", RGB: "Yes" }],
  ["keyboard", "SteelSeries", "Apex 3 TKL", 49, { Layout: "TKL", Switch: "Membrane", Connection: "Wired", RGB: "Yes" }],
  ["keyboard", "Corsair", "K70 Core", 109, { Layout: "Full size", Switch: "Linear", Connection: "Wired", RGB: "Yes" }],
  ["keyboard", "Keychron", "K2 V2", 79, { Layout: "75%", Switch: "Clicky", Connection: "Wireless", RGB: "No" }],

  // ---------- Mice ----------
  ["mouse", "Logitech", "G Pro X Superlight 2", 159, { Connection: "Wireless", Weight: "60 g", Grip: "Symmetrical", DPI: "32000" }, { featured: true }],
  ["mouse", "Razer", "DeathAdder V3 Pro", 149, { Connection: "Wireless", Weight: "63 g", Grip: "Ergonomic", DPI: "30000" }, { oldPrice: 169 }],
  ["mouse", "Zowie", "EC2-CW", 129, { Connection: "Wireless", Weight: "77 g", Grip: "Ergonomic", DPI: "3200" }],
  ["mouse", "Glorious", "Model O 2", 69, { Connection: "Wired", Weight: "59 g", Grip: "Symmetrical", DPI: "26000" }],
  ["mouse", "Logitech", "MX Master 3S", 99, { Connection: "Wireless", Weight: "141 g", Grip: "Ergonomic", DPI: "8000" }],
  ["mouse", "SteelSeries", "Rival 3", 29, { Connection: "Wired", Weight: "77 g", Grip: "Symmetrical", DPI: "8500" }],

  // ---------- Headsets ----------
  ["headset", "SteelSeries", "Arctis Nova Pro Wireless", 349, { Connection: "Wireless", Microphone: "Retractable", Surround: "Yes", "Battery life": "Hot-swap" }, { featured: true }],
  ["headset", "HyperX", "Cloud III Wireless", 149, { Connection: "Wireless", Microphone: "Detachable", Surround: "Yes", "Battery life": "120 h" }, { oldPrice: 169 }],
  ["headset", "Logitech", "G Pro X 2 Lightspeed", 249, { Connection: "Wireless", Microphone: "Detachable", Surround: "Yes", "Battery life": "50 h" }],
  ["headset", "Razer", "BlackShark V2 X", 49, { Connection: "Wired", Microphone: "Fixed", Surround: "Yes", "Battery life": "—" }],
  ["headset", "Corsair", "HS55 Stereo", 59, { Connection: "Wired", Microphone: "Flip-to-mute", Surround: "No", "Battery life": "—" }],
  ["headset", "Audeze", "Maxwell", 299, { Connection: "Wireless", Microphone: "Detachable", Surround: "No", "Battery life": "80 h" }],

  // ---------- Webcams ----------
  ["webcam", "Logitech", "C920s Pro HD", 69, { Resolution: "1080p", "Frame rate": "30 fps", "Field of view": "78°", Microphone: "Stereo" }],
  ["webcam", "Elgato", "Facecam MK.2", 149, { Resolution: "1080p", "Frame rate": "60 fps", "Field of view": "84°", Microphone: "None" }, { featured: true }],
  ["webcam", "Razer", "Kiyo Pro Ultra", 299, { Resolution: "4K", "Frame rate": "30 fps", "Field of view": "82°", Microphone: "None" }, { oldPrice: 349 }],
  ["webcam", "Logitech", "Brio 500", 129, { Resolution: "1080p", "Frame rate": "30 fps", "Field of view": "90°", Microphone: "Dual" }],
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/["']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Deterministic pseudo-random so stock/dates don't change between renders.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const DESCRIPTIONS: Partial<Record<CategoryId, string>> = {
  cpu: "A fast, efficient processor for gaming, streaming and productivity workloads.",
  gpu: "High-performance graphics with modern ray tracing and AI upscaling support.",
  motherboard: "A feature-rich board with robust power delivery and fast connectivity.",
  ram: "Low-latency memory tuned for stable overclocking and smooth multitasking.",
  storage: "Reliable storage with fast load times and plenty of room for your library.",
  psu: "Clean, stable power with quality protections and quiet operation.",
  case: "Great airflow, easy cable management and room for high-end hardware.",
  cooling: "Keeps temperatures low and noise down, even under sustained load.",
  "gaming-pc": "Assembled by our technicians, stress-tested for 24 hours and ready to game out of the box. Includes 2-year warranty.",
  workstation: "Built for rendering, simulation and heavy creative work. Stress-tested and backed by a 3-year warranty.",
  "office-pc": "Quiet, reliable and efficient for everyday work, study and streaming. Includes 2-year warranty.",
  monitor: "Crisp image, fast response and great colors for work and play.",
  keyboard: "A premium typing and gaming experience with durable build quality.",
  mouse: "Precise tracking, comfortable shape and a long-lasting switch design.",
  headset: "Immersive sound and a clear microphone for gaming and calls.",
  webcam: "Look sharp on streams and video calls with clear, well-exposed video.",
};

const perCategory: Partial<Record<CategoryId, number>> = {};

export const PRODUCTS: Product[] = RAW.map(([category, brand, name, price, specs, extra], i) => {
  const nth = (perCategory[category] = (perCategory[category] ?? -1) + 1);
  const fullName = brand === "VoltForge" ? name : `${brand} ${name}`;
  return {
    id: `p${i + 1}`,
    slug: slugify(fullName),
    name: fullName,
    brand,
    category,
    price,
    stock: seeded(i + 200) < 0.12 ? 0 : Math.floor(seeded(i + 300) * 40) + 1,
    added: new Date(Date.UTC(2026, 0, 1) + Math.floor(seeded(i + 400) * 340) * 86400000)
      .toISOString()
      .slice(0, 10),
    description: DESCRIPTIONS[category] ?? "",
    specs,
    images: imagesFor(category, fullName, nth),
    ...extra,
  };
});

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/** Biggest discount on any product you can buy right now, in percent. */
export const MAX_DISCOUNT = Math.max(...PRODUCTS.filter((p) => p.stock > 0).map((p) => discountPct(p.price, p.oldPrice)));

export const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
export const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
