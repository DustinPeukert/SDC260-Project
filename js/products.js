const products = [
    {
        id: "GPU-1001",
        name: "PNY GeForce RTX 5070 Ti",
        category: "Graphics Cards",
        group: "PC Components",
        brand: "PNY",
        description: "A high-performance graphics card designed for modern gaming, streaming, and content creation.",
        price: 1099.99,
        stock: 24,
        rating: 4.7,
        image: "images/GPU-1001.png",
        specifications: [
            "Graphics Memory: 16 GB GDDR7",
            "Interface: PCI Express 5.0",
            "Cooling: Triple-fan cooling system",
            "Recommended Power Supply: 750 watts"
        ]
    },

    {
        id: "KEY-1001",
        name: "HyperX Alloy Mechanical Keyboard",
        category: "Gaming Keyboards",
        group: "Gaming Accessories",
        brand: "HyperX",
        description: "A full-size mechanical gaming keyboard with RGB lighting and a durable aluminum frame.",
        price: 149.99,
        stock: 6,
        rating: 4.6,
        image: "images/KEY-1001.png",
        specifications: [
            "Keyboard Layout: Full Size",
            "Switch Type: Mechanical Linear Switches",
            "Connection Type: Wired USB-C",
            "Lighting: Customizable RGB",
            "Compatibility: Windows PC"
        ]
    },

    {
        id: "CPU-1001",
        name: "AMD Ryzen 7 7800X3D",
        category: "Processors",
        group: "PC Components",
        brand: "AMD",
        description: "An eight-core desktop processor designed for high-performance gaming and multitasking.",
        price: 399.99,
        stock: 18,
        rating: 4.9,
        image: "images/CPU-1001.png",
        specifications: [
            "Socket: AM5",
            "Cores: 8",
            "Threads: 16",
            "Base Clock: 4.2 GHz",
            "Integrated Graphics: Yes"
        ]
    },

    {
        id: "MB-1001",
        name: "ASUS TUF Gaming B650-PLUS WiFi",
        category: "Motherboards",
        group: "PC Components",
        brand: "ASUS",
        description: "An ATX gaming motherboard designed for AMD AM5 processors with built-in Wi-Fi and modern connectivity.",
        price: 219.99,
        stock: 12,
        rating: 4.5,
        image: "images/MB-1001.png",
        specifications: [
            "Socket: AM5",
            "Form Factor: ATX",
            "Memory Type: DDR5",
            "Wireless: Wi-Fi",
            "Storage Support: M.2 NVMe"
        ]
    },

    {
        id: "RAM-1001",
        name: "Corsair Vengeance 32GB DDR5",
        category: "Memory",
        group: "PC Components",
        brand: "Corsair",
        description: "A 32GB DDR5 memory kit designed for gaming, productivity, and modern desktop systems.",
        price: 109.99,
        stock: 30,
        rating: 4.8,
        image: "images/RAM-1001.png",
        specifications: [
            "Capacity: 32 GB",
            "Modules: 2 x 16 GB",
            "Memory Type: DDR5",
            "Speed: 6000 MT/s",
            "Desktop Memory: Yes"
        ]
    },

    {
        id: "SSD-1001",
        name: "Samsung 990 PRO 2TB NVMe SSD",
        category: "Storage",
        group: "PC Components",
        brand: "Samsung",
        description: "A high-speed NVMe solid state drive designed for gaming, large applications, and fast file transfers.",
        price: 179.99,
        stock: 20,
        rating: 4.8,
        image: "images/SSD-1001.png",
        specifications: [
            "Capacity: 2 TB",
            "Drive Type: NVMe SSD",
            "Form Factor: M.2 2280",
            "Interface: PCI Express",
            "Use: Desktop and compatible laptops"
        ]
    },

    {
        id: "PSU-1001",
        name: "Corsair RM850x Power Supply",
        category: "Power Supplies",
        group: "PC Components",
        brand: "Corsair",
        description: "An 850-watt modular power supply designed for gaming PCs and high-performance components.",
        price: 149.99,
        stock: 9,
        rating: 4.8,
        image: "images/PSU-1001.png",
        specifications: [
            "Wattage: 850 watts",
            "Modular: Fully Modular",
            "Efficiency Rating: 80 PLUS Gold",
            "Cooling: 135 mm Fan",
            "Form Factor: ATX"
        ]
    },

    {
        id: "MOUSE-1001",
        name: "Logitech G502 X Gaming Mouse",
        category: "Gaming Mice",
        group: "Gaming Accessories",
        brand: "Logitech",
        description: "A wired gaming mouse designed for accurate tracking, customizable controls, and comfortable everyday use.",
        price: 79.99,
        stock: 25,
        rating: 4.6,
        image: "images/MOUSE-1001.png",
        specifications: [
            "Connection Type: Wired USB",
            "Sensor Type: Optical",
            "Programmable Buttons: Yes",
            "Adjustable DPI: Yes",
            "Compatibility: Windows PC"
        ]
    },

    {
        id: "HEAD-1001",
        name: "HyperX Cloud III Gaming Headset",
        category: "Gaming Headsets",
        group: "Gaming Accessories",
        brand: "HyperX",
        description: "A gaming headset designed for long sessions with clear audio, a detachable microphone, and comfortable ear cushions.",
        price: 99.99,
        stock: 15,
        rating: 4.5,
        image: "images/HEAD-1001.png",
        specifications: [
            "Connection Type: Wired",
            "Microphone: Detachable",
            "Audio Type: Stereo",
            "Ear Cup Design: Over-Ear",
            "Compatibility: PC and Console"
        ]
    },

    {
        id: "NET-1001",
        name: "TP-Link Archer AX55 Wi-Fi Router",
        category: "Networking",
        group: "Networking & Accessories",
        brand: "TP-Link",
        description: "A dual-band wireless router designed for gaming, streaming, and multiple connected devices.",
        price: 119.99,
        stock: 4,
        rating: 4.4,
        image: "images/NET-1001.png",
        specifications: [
            "Wireless Standard: Wi-Fi 6",
            "Frequency Bands: Dual-Band",
            "Ethernet Ports: Gigabit",
            "Security: WPA3 Support",
            "Use: Home Networking"
        ]
    }
];