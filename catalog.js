/* Demo catalog data. Prices are examples in EGP, not live offers. */
window.PC_CATEGORIES = {
  gaming: { title: "Gaming PCs & Bundles", filterLabel: "Build format", values: ["Desktop", "Bundle"] },
  laptops: { title: "Laptops", filterLabel: "Graphics", values: ["RTX 4050", "RTX 4060", "RTX 5060"] },
  components: { title: "Computer Components", filterLabel: "Component type", values: ["CPU", "Graphics card", "Motherboard", "Memory", "SSD", "Power supply"] },
  monitors: { title: "Monitors", filterLabel: "Screen size", values: ["23.8 inch", "24 inch", "27 inch", "32 inch", "34 inch"] },
  accessories: { title: "Accessories", filterLabel: "Product type", values: ["Keyboard", "Mouse", "Headset", "Combo", "Controller", "Desk mat", "Microphone"] }
};

window.PC_PRODUCTS = [
  // Gaming desktops and bundles.
  {id:"pc-tuf-t500",category:"gaming",name:"ASUS TUF Gaming T500 Bundle",brand:"ASUS",price:94444,type:"Bundle",facet:"RTX 5060",image:"images/hero-pc.png",inStock:true,featured:true,specs:"Core 5 210H · RTX 5060 8GB · 16GB DDR5 · 1TB SSD · 23.8-inch 240Hz display"},
  {id:"pc-hero-4",category:"gaming",name:"HERO 4 Gaming PC Bundle",brand:"PC Hardware Store",price:88500,type:"Bundle",facet:"RX 9070 GRE",image:"images/hero-pc.png",inStock:false,specs:"Core Ultra 5 245KF · RX 9070 GRE 12GB · 16GB DDR5 · 512GB SSD · 27-inch QHD monitor"},
  {id:"pc-7600-5060",category:"gaming",name:"Ryzen 5 RTX 5060 Gaming Build",brand:"PC Hardware Store",price:78900,type:"Desktop",facet:"RTX 5060",image:"images/hero-pc.png",inStock:true,featured:true,specs:"Ryzen 5 7600 · RTX 5060 8GB · 32GB DDR5 · 1TB NVMe SSD"},
  {id:"pc-i5-5060",category:"gaming",name:"Core i5 RTX 5060 Gaming Build",brand:"PC Hardware Store",price:82400,type:"Desktop",facet:"RTX 5060",image:"images/hero-pc.png",inStock:true,specs:"Core i5-14400F · RTX 5060 8GB · 32GB DDR5 · 1TB NVMe SSD"},
  {id:"pc-r7-5060",category:"gaming",name:"Ryzen 7 Performance Build",brand:"PC Hardware Store",price:89900,type:"Desktop",facet:"RTX 5060",image:"images/hero-pc.png",inStock:true,specs:"Ryzen 7 7700 · RTX 5060 8GB · 32GB DDR5 · 1TB NVMe SSD"},
  {id:"pc-7800x3d-5070",category:"gaming",name:"Ryzen 7 X3D Gaming Build",brand:"PC Hardware Store",price:114900,type:"Desktop",facet:"RTX 5070",image:"images/hero-pc.png",inStock:true,specs:"Ryzen 7 7800X3D · RTX 5070 12GB · 32GB DDR5 · 2TB NVMe SSD"},
  {id:"pc-i7-5070",category:"gaming",name:"Core i7 RTX 5070 Gaming Build",brand:"PC Hardware Store",price:119900,type:"Desktop",facet:"RTX 5070",image:"images/hero-pc.png",inStock:true,specs:"Core i7-14700F · RTX 5070 12GB · 32GB DDR5 · 1TB NVMe SSD"},
  {id:"pc-creator-64",category:"gaming",name:"Creator Studio PC",brand:"PC Hardware Store",price:129900,type:"Desktop",facet:"RTX 5070",image:"images/hero-pc.png",inStock:true,specs:"Core i7 · RTX 5070 12GB · 64GB DDR5 · 2TB NVMe SSD"},
  {id:"pc-compact-5060",category:"gaming",name:"Compact RTX 5060 Desktop",brand:"PC Hardware Store",price:74900,type:"Desktop",facet:"RTX 5060",image:"images/hero-pc.png",inStock:true,specs:"Ryzen 5 7500F · RTX 5060 8GB · 16GB DDR5 · 1TB SSD · Compact case"},
  {id:"pc-5060ti",category:"gaming",name:"RTX 5060 Ti 16GB Gaming Build",brand:"PC Hardware Store",price:99900,type:"Desktop",facet:"RTX 5060",image:"images/hero-pc.png",inStock:true,specs:"Ryzen 7 7700 · RTX 5060 Ti 16GB · 32GB DDR5 · 1TB NVMe SSD"},

  // Laptops, with representative configurations from the supplied retailer pages.
  {id:"lap-nitro-v15-r7",category:"laptops",name:"Acer Nitro V15 ANV15-41-R418",brand:"Acer",price:47777,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,featured:true,specs:"Ryzen 7 7735HS · RTX 4060 8GB · 16GB RAM · 1TB SSD · 15.6-inch FHD 165Hz"},
  {id:"lap-tuf-a15",category:"laptops",name:"ASUS TUF A15 FA507NVR",brand:"ASUS",price:49500,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Ryzen 7 7435HS · RTX 4060 8GB · 16GB RAM · 512GB SSD · 15.6-inch FHD 144Hz"},
  {id:"lap-gigabyte-g6x",category:"laptops",name:"Gigabyte G6X 9KG",brand:"Gigabyte",price:49999,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-13650HX · RTX 4060 8GB · 16GB DDR5 · 512GB SSD · 16-inch 165Hz"},
  {id:"lap-g5-kf5",category:"laptops",name:"Gigabyte G5 KF5",brand:"Gigabyte",price:52900,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-13620H · RTX 4060 8GB · 16GB DDR5 · 1TB SSD · 15.6-inch FHD 144Hz"},
  {id:"lap-loq-15irh8",category:"laptops",name:"Lenovo LOQ 15IRH8",brand:"Lenovo",price:53000,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-13620H · RTX 4060 8GB · 16GB DDR5 · 512GB SSD · 15.6-inch FHD 144Hz"},
  {id:"lap-g6-kf",category:"laptops",name:"Gigabyte G6 KF",brand:"Gigabyte",price:47777,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-13620H · RTX 4060 8GB · 16GB RAM · 1TB SSD · 16-inch WUXGA 165Hz"},
  {id:"lap-predator-neo16",category:"laptops",name:"Acer Predator Helios Neo 16",brand:"Acer",price:57000,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-14650HX · RTX 4060 8GB · 16GB DDR5 · 512GB SSD · 16-inch 165Hz"},
  {id:"lap-victus-16",category:"laptops",name:"HP Victus 16-r0042ne",brand:"HP",price:59555,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-13700H · RTX 4060 8GB · 16GB DDR5 · 1TB SSD · 16.1-inch FHD 144Hz"},
  {id:"lap-nitro-v16",category:"laptops",name:"Acer Nitro V16 i7-14650HX",brand:"Acer",price:58888,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:true,specs:"Core i7-14650HX · RTX 4060 8GB · 16GB RAM · 512GB SSD · 16-inch WQXGA"},
  {id:"lap-rog-strix-g17",category:"laptops",name:"ASUS ROG Strix G17",brand:"ASUS",price:61666,type:"Gaming laptop",facet:"RTX 4060",image:"images/gaming-laptop.png",inStock:false,specs:"Ryzen 9 7940HX · RTX 4060 8GB · 16GB RAM · 1TB SSD · 17.3-inch FHD 144Hz"},

  // Desktop components.
  {id:"part-ryzen7600",category:"components",name:"AMD Ryzen 5 7600",brand:"AMD",price:8222,type:"CPU",facet:"AM5",image:"images/motherboard.png",inStock:true,featured:true,specs:"6 cores / 12 threads · Up to 5.1GHz · AM5 · DDR5 support"},
  {id:"part-ryzen7500f",category:"components",name:"AMD Ryzen 5 7500F",brand:"AMD",price:7500,type:"CPU",facet:"AM5",image:"images/motherboard.png",inStock:true,specs:"6 cores / 12 threads · Up to 5.0GHz · AM5 · Tray processor"},
  {id:"part-galax5060",category:"components",name:"GALAX GeForce RTX 5060 EX 8GB",brand:"GALAX",price:19800,type:"Graphics card",facet:"RTX 5060",image:"images/graphics-card.png",inStock:true,featured:true,specs:"8GB GDDR7 · PCIe 5.0 · Dual-fan cooling"},
  {id:"part-asus5060",category:"components",name:"ASUS Dual GeForce RTX 5060 8GB",brand:"ASUS",price:19800,type:"Graphics card",facet:"RTX 5060",image:"images/graphics-card.png",inStock:true,specs:"8GB GDDR7 · PCIe 5.0 · Dual-fan design"},
  {id:"part-b650m",category:"components",name:"ASUS PRIME B650M-A",brand:"ASUS",price:9999,type:"Motherboard",facet:"AM5",image:"images/motherboard.png",inStock:true,specs:"Micro-ATX · AM5 · DDR5 · PCIe 5.0 M.2"},
  {id:"part-mag-b650",category:"components",name:"MSI MAG B650 Tomahawk WiFi",brand:"MSI",price:14999,type:"Motherboard",facet:"AM5",image:"images/motherboard.png",inStock:true,specs:"ATX · AM5 · DDR5 · Wi-Fi 6E · 3× M.2"},
  {id:"part-twinmos32",category:"components",name:"TwinMOS 32GB DDR5 6000MHz Kit",brand:"TwinMOS",price:8999,type:"Memory",facet:"DDR5",image:"images/memory-kit.png",inStock:true,specs:"32GB (2×16GB) · DDR5 · 6000MHz · CL36"},
  {id:"part-apacer16",category:"components",name:"Apacer 16GB DDR5-4800 Desktop RAM",brand:"Apacer",price:2999,type:"Memory",facet:"DDR5",image:"images/memory-kit.png",inStock:true,specs:"16GB single module · DDR5 · 4800MHz · Desktop DIMM"},
  {id:"part-nvme1tb",category:"components",name:"1TB NVMe PCIe 4.0 SSD",brand:"Kingston",price:5999,type:"SSD",facet:"1TB",image:"images/motherboard.png",inStock:true,specs:"1TB capacity · M.2 2280 · PCIe 4.0 · Up to 5,000MB/s"},
  {id:"part-edge850",category:"components",name:"Lian Li EDGE EG0850 850W",brand:"Lian Li",price:9999,type:"Power supply",facet:"850W",image:"images/hero-pc.png",inStock:true,specs:"850W · 80 PLUS Platinum · Fully modular · ATX 3.1"},

  // Gaming, office, and portable displays.
  {id:"mon-philips-24",category:"monitors",name:"Philips 24E2G2200 23.8-inch",brand:"Philips",price:4444,type:"Gaming monitor",facet:"23.8 inch",image:"images/ultrawide-monitor.png",inStock:true,featured:true,specs:"FHD IPS · 144Hz · HDR10 · Adaptive Sync"},
  {id:"mon-msi-pro22",category:"monitors",name:"MSI PRO MP225 22-inch",brand:"MSI",price:3650,type:"Office monitor",facet:"24 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"FHD IPS · 100Hz · HDMI · VGA"},
  {id:"mon-acer-nitro24",category:"monitors",name:"Acer Nitro VG240Y P6BIP",brand:"Acer",price:4999,type:"Gaming monitor",facet:"24 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"23.8-inch FHD Fast IPS · 144Hz · 1ms"},
  {id:"mon-lenovo-legion24",category:"monitors",name:"Lenovo Legion 24-1r",brand:"Lenovo",price:6666,type:"Gaming monitor",facet:"23.8 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"FHD IPS · 280Hz · 0.5ms · FreeSync Premium"},
  {id:"mon-samsung-g527",category:"monitors",name:"Samsung Odyssey G5 G50D 27-inch",brand:"Samsung",price:9999,type:"Gaming monitor",facet:"27 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"QHD Fast IPS · 180Hz · HDR400 · 1ms"},
  {id:"mon-asus-tuf27",category:"monitors",name:"ASUS TUF Gaming VG27AQL3A",brand:"ASUS",price:9500,type:"Gaming monitor",facet:"27 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"QHD Fast IPS · 180Hz · 1ms · Adaptive Sync"},
  {id:"mon-msi-mag275",category:"monitors",name:"MSI MAG 275QF 27-inch",brand:"MSI",price:9595,type:"Gaming monitor",facet:"27 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"QHD Rapid IPS · 180Hz · 0.5ms · Adaptive Sync"},
  {id:"mon-aoc-q27",category:"monitors",name:"AOC Q27G4F 27-inch",brand:"AOC",price:11500,type:"Gaming monitor",facet:"27 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"QHD IPS · 180Hz · HDR10 · G-Sync compatible"},
  {id:"mon-samsung-32",category:"monitors",name:"Samsung Odyssey G5 32-inch",brand:"Samsung",price:13435,type:"Gaming monitor",facet:"32 inch",image:"images/ultrawide-monitor.png",inStock:true,specs:"QHD IPS · 180Hz · HDR400 · FreeSync"},
  {id:"mon-arzopa-a1",category:"monitors",name:"Arzopa A1 Portable Monitor",brand:"Arzopa",price:4600,type:"Portable monitor",facet:"15.6 inch",image:"images/ultrawide-monitor.png",inStock:false,specs:"15.6-inch FHD IPS · 60Hz · USB-C · Mini HDMI"},

  // Accessories for a complete desk setup.
  {id:"acc-acer-nitro-headset",category:"accessories",name:"Acer Nitro NHW820 Gaming Headset",brand:"Acer",price:500,type:"Headset",facet:"Wired",image:"images/gaming-accessories.png",inStock:true,featured:true,specs:"Over-ear · Built-in microphone · 3.5mm connection"},
  {id:"acc-acer-nmw810",category:"accessories",name:"Acer Nitro NMW810 Gaming Mouse",brand:"Acer",price:1350,type:"Mouse",facet:"Wired",image:"images/gaming-accessories.png",inStock:true,specs:"8 programmable buttons · 4000 DPI · USB wired"},
  {id:"acc-rgb-keyboard",category:"accessories",name:"RGB Mechanical Gaming Keyboard",brand:"Redragon",price:2499,type:"Keyboard",facet:"Mechanical",image:"images/gaming-accessories.png",inStock:true,specs:"Full-size · Mechanical switches · RGB backlight · USB"},
  {id:"acc-wireless-mouse",category:"accessories",name:"Wireless Gaming Mouse 2.4GHz",brand:"Fantech",price:2199,type:"Mouse",facet:"Wireless",image:"images/gaming-accessories.png",inStock:true,specs:"2.4GHz wireless · Adjustable DPI · Rechargeable"},
  {id:"acc-headset-h220",category:"accessories",name:"Redragon H220 Themis Headset",brand:"Redragon",price:1250,type:"Headset",facet:"Wired",image:"images/gaming-accessories.png",inStock:true,specs:"Stereo sound · Noise-reducing mic · Volume control"},
  {id:"acc-combo",category:"accessories",name:"Gaming Keyboard & Mouse Combo",brand:"MSI",price:1799,type:"Combo",facet:"Wired",image:"images/gaming-accessories.png",inStock:true,specs:"Full-size keyboard · 6400 DPI mouse · RGB lighting"},
  {id:"acc-8bitdo",category:"accessories",name:"8BitDo Ultimate Controller",brand:"8BitDo",price:3999,type:"Controller",facet:"Wireless",image:"images/gaming-accessories.png",inStock:true,specs:"Wireless controller · Charging dock · PC compatible"},
  {id:"acc-desk-mat",category:"accessories",name:"Extended Gaming Desk Mat 70×30cm",brand:"Generic",price:650,type:"Desk mat",facet:"Desk setup",image:"images/gaming-accessories.png",inStock:true,specs:"70×30cm surface · Non-slip base · Stitched edges"},
  {id:"acc-usb-mic",category:"accessories",name:"USB Desktop Streaming Microphone",brand:"Fifine",price:2999,type:"Microphone",facet:"USB",image:"images/gaming-accessories.png",inStock:true,specs:"USB plug-and-play · Cardioid pickup · Desk stand"},
  {id:"acc-keyboard-61",category:"accessories",name:"61-Key RGB Mechanical Keyboard",brand:"Redragon",price:1899,type:"Keyboard",facet:"Mechanical",image:"images/gaming-accessories.png",inStock:false,specs:"Compact layout · Blue switches · RGB backlight"}
];