import { Category, Product, Supplier, ContractorReview, Order, SiteMaterialEstimate } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'cement',
    name: 'Cement',
    tagline: 'OPC 53, PPC & Slag Cement',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80',
    itemCount: '48 Products',
    popularBrands: ['UltraTech', 'ACC', 'Ambuja', 'Birla Super']
  },
  {
    id: 'steel',
    name: 'Steel & Iron',
    tagline: 'Fe 550D, TMT Bars & Stirrups',
    image: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
    itemCount: '62 Products',
    popularBrands: ['Tata Tiscon', 'JSW NeoSteel', 'Jindal Panther', 'Kamdhenu']
  },
  {
    id: 'sand',
    name: 'Sand & Aggregates',
    tagline: 'M-Sand, P-Sand & Blue Metals',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    itemCount: '34 Products',
    popularBrands: ['Metro Blue Metals', 'RoboSand', 'Apex Quarries']
  },
  {
    id: 'bricks',
    name: 'Bricks & Blocks',
    tagline: 'Wirecut Red Bricks, AAC Blocks',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80',
    itemCount: '40 Products',
    popularBrands: ['Siporex', 'Magicrete', 'Sri Lakshmi Kilns']
  },
  {
    id: 'paints',
    name: 'Paints & Colors',
    tagline: 'Emulsions, Primers & Waterproofing',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=600&q=80',
    itemCount: '120 Products',
    popularBrands: ['Asian Paints', 'Berger', 'Dulux', 'Nerolac']
  },
  {
    id: 'tiles',
    name: 'Tiles & Flooring',
    tagline: 'Vitrified, Ceramic & Granite',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    itemCount: '85 Products',
    popularBrands: ['Kajaria', 'Somany', 'Nitco', 'Johnson']
  },
  {
    id: 'plumbing',
    name: 'Plumbing Materials',
    tagline: 'CPVC, UPVC Pipes & Fittings',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    itemCount: '76 Products',
    popularBrands: ['Supreme', 'Astral', 'Ashirvad', 'Finolex']
  },
  {
    id: 'electrical',
    name: 'Electrical Supplies',
    tagline: 'Conduits, Copper Wires & MCBs',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=600&q=80',
    itemCount: '94 Products',
    popularBrands: ['Havells', 'Polycab', 'Schneider', 'Anchor']
  },
  {
    id: 'chemicals',
    name: 'Construction Chemicals',
    tagline: 'Admixtures, Grouts & Sealants',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    itemCount: '52 Products',
    popularBrands: ['Dr. Fixit', 'Fosroc', 'Sika', 'Pidilite']
  },
  {
    id: 'tools',
    name: 'Tools & Hardware',
    tagline: 'Power Cutters, Drills & Fasteners',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=600&q=80',
    itemCount: '65 Products',
    popularBrands: ['Bosch', 'Stanley', 'DeWalt', 'Makita']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'UltraTech Super Weather Plus PPC Cement',
    brand: 'UltraTech',
    category: 'cement',
    price: 385,
    mrp: 420,
    unit: 'per 50kg bag',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-1',
    supplierName: 'Deccan Infra Supplies Ltd.',
    supplierDistance: 3.2,
    supplierRating: 4.8,
    supplierReviewCount: 142,
    isVerifiedSupplier: true,
    stock: 450,
    moq: 20,
    estimatedDelivery: '2 - 4 Hours',
    deliveryType: 'both',
    deliveryFee: 450,
    rating: 4.8,
    reviewsCount: 184,
    description: 'UltraTech Super is an engineered PPC cement with special water-repelling properties, high initial strength, and micro-fine particles providing exceptional damp protection for slabs and columns.',
    specs: {
      'Grade': 'Portland Pozzolana Cement (PPC)',
      'Packaging': '50 kg Tamper-proof HDPE bag',
      'Initial Setting Time': '30+ minutes',
      'Compressive Strength': '53 MPa @ 28 Days',
      'IS Standard': 'IS 1489 (Part 1)'
    },
    isTrending: true,
    isQuickDelivery: true,
    quotes: [
      {
        supplierId: 'sup-1',
        supplierName: 'Deccan Infra Supplies Ltd.',
        isVerified: true,
        unitPrice: 385,
        deliveryFee: 400,
        distance: 3.2,
        deliveryWindow: '2 - 3 Hours',
        rating: 4.8,
        reviewCount: 142,
        minOrderQty: 20,
        availableQty: 450,
        tag: 'Best Value',
        deliveryType: 'Platform Truck'
      },
      {
        supplierId: 'sup-2',
        supplierName: 'Bangalore Cements & Steel Direct',
        isVerified: true,
        unitPrice: 375,
        deliveryFee: 750,
        distance: 7.8,
        deliveryWindow: 'Tomorrow morning',
        rating: 4.6,
        reviewCount: 89,
        minOrderQty: 50,
        availableQty: 1200,
        tag: 'Lowest Price',
        deliveryType: 'Supplier Self'
      },
      {
        supplierId: 'sup-3',
        supplierName: 'BuildPro Logistics Hub & Yard',
        isVerified: true,
        unitPrice: 388,
        deliveryFee: 0,
        distance: 2.1,
        deliveryWindow: '90 Minutes',
        rating: 4.9,
        reviewCount: 310,
        minOrderQty: 15,
        availableQty: 800,
        tag: 'Fastest Delivery',
        deliveryType: 'Platform Truck'
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'Tata Tiscon 550D High Ductility TMT Rebars (12mm)',
    brand: 'Tata Tiscon',
    category: 'steel',
    price: 64500,
    mrp: 68000,
    unit: 'per tonne',
    image: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-4',
    supplierName: 'Bharat Steel Traders & Stockists',
    supplierDistance: 5.8,
    supplierRating: 4.9,
    supplierReviewCount: 220,
    isVerifiedSupplier: true,
    stock: 35,
    moq: 1,
    estimatedDelivery: 'Same Day Dispatch',
    deliveryType: 'both',
    deliveryFee: 1200,
    rating: 4.9,
    reviewsCount: 312,
    description: 'Tata Tiscon 550D rebars are manufactured using pristine iron ore and advanced thermo-mechanical treatment. Offers superior earthquake resistance, high bendability, and anti-corrosive properties.',
    specs: {
      'Diameter': '12 mm',
      'Yield Strength': '550 N/mm²',
      'Elongation': '16% minimum',
      'Length per piece': '12 Metres standard',
      'Certification': 'GreenPro Certified, BIS 1786'
    },
    isTrending: true,
    quotes: [
      {
        supplierId: 'sup-4',
        supplierName: 'Bharat Steel Traders & Stockists',
        isVerified: true,
        unitPrice: 64500,
        deliveryFee: 1200,
        distance: 5.8,
        deliveryWindow: 'Today 5:00 PM',
        rating: 4.9,
        reviewCount: 220,
        minOrderQty: 1,
        availableQty: 35,
        tag: 'Best Value',
        deliveryType: 'Platform Truck'
      },
      {
        supplierId: 'sup-2',
        supplierName: 'Bangalore Cements & Steel Direct',
        isVerified: true,
        unitPrice: 63800,
        deliveryFee: 2000,
        distance: 7.8,
        deliveryWindow: 'Tomorrow Afternoon',
        rating: 4.6,
        reviewCount: 89,
        minOrderQty: 2,
        availableQty: 50,
        tag: 'Lowest Price',
        deliveryType: 'Supplier Self'
      }
    ]
  },
  {
    id: 'prod-3',
    name: 'First Class Kiln-Burnt Red Clay Bricks (Standard 9x4x3")',
    brand: 'Sri Lakshmi Kilns',
    category: 'bricks',
    price: 9.5,
    mrp: 11.0,
    unit: 'per piece',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-5',
    supplierName: 'Sri Lakshmi Brick Kilns & Yard',
    supplierDistance: 11.4,
    supplierRating: 4.7,
    supplierReviewCount: 95,
    isVerifiedSupplier: true,
    stock: 25000,
    moq: 1000,
    estimatedDelivery: 'Tomorrow Morning',
    deliveryType: 'supplier',
    deliveryFee: 1500,
    rating: 4.6,
    reviewsCount: 78,
    description: 'High-density, uniform red clay bricks baked in automated Hoffman kilns. Low water absorption, sharp edges, and high acoustic insulation ideal for residential load-bearing walls.',
    specs: {
      'Size': '9" x 4.25" x 2.75"',
      'Crushing Strength': '7.5 N/mm²',
      'Water Absorption': '< 15%',
      'Efflorescence': 'Nil to slight'
    },
    isTrending: true,
    quotes: [
      {
        supplierId: 'sup-5',
        supplierName: 'Sri Lakshmi Brick Kilns & Yard',
        isVerified: true,
        unitPrice: 9.5,
        deliveryFee: 1500,
        distance: 11.4,
        deliveryWindow: 'Tomorrow 9:00 AM',
        rating: 4.7,
        reviewCount: 95,
        minOrderQty: 1000,
        availableQty: 25000,
        tag: 'Best Value',
        deliveryType: 'Supplier Self'
      },
      {
        supplierId: 'sup-1',
        supplierName: 'Deccan Infra Supplies Ltd.',
        isVerified: true,
        unitPrice: 10.2,
        deliveryFee: 800,
        distance: 3.2,
        deliveryWindow: 'Today within 4 hrs',
        rating: 4.8,
        reviewCount: 142,
        minOrderQty: 500,
        availableQty: 8000,
        tag: 'Fastest Delivery',
        deliveryType: 'Platform Truck'
      }
    ]
  },
  {
    id: 'prod-4',
    name: 'Manufactured M-Sand (Zone II - Double Washed for Concreting)',
    brand: 'Metro Blue Metals',
    category: 'sand',
    price: 1450,
    mrp: 1600,
    unit: 'per tonne',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-6',
    supplierName: 'Metro Blue Metals & Aggregates Yard',
    supplierDistance: 8.5,
    supplierRating: 4.8,
    supplierReviewCount: 164,
    isVerifiedSupplier: true,
    stock: 120,
    moq: 5,
    estimatedDelivery: '3 - 5 Hours (Tipper Truck)',
    deliveryType: 'platform',
    deliveryFee: 1800,
    rating: 4.8,
    reviewsCount: 139,
    description: 'VSI crushed granite cubical sand, hydro-washed to remove silt under 5%. Complies with IS 383 Zone II standards for structural RCC columns, beams, and slabs.',
    specs: {
      'Grading': 'IS 383 Zone II',
      'Silt Content': '< 4.2%',
      'Bulk Density': '1650 kg/m³',
      'Transport': '10-Wheeler Tipper / 6-Wheeler'
    },
    isTrending: true,
    quotes: [
      {
        supplierId: 'sup-6',
        supplierName: 'Metro Blue Metals & Aggregates Yard',
        isVerified: true,
        unitPrice: 1450,
        deliveryFee: 1800,
        distance: 8.5,
        deliveryWindow: 'Today in 4 hrs',
        rating: 4.8,
        reviewCount: 164,
        minOrderQty: 5,
        availableQty: 120,
        tag: 'Best Value',
        deliveryType: 'Platform Truck'
      }
    ]
  },
  {
    id: 'prod-5',
    name: 'Asian Paints Apex Ultima Exterior Emulsion (20 Litres)',
    brand: 'Asian Paints',
    category: 'paints',
    price: 6850,
    mrp: 7500,
    unit: 'per 20L bucket',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-3',
    supplierName: 'BuildPro Logistics Hub & Yard',
    supplierDistance: 2.1,
    supplierRating: 4.9,
    supplierReviewCount: 310,
    isVerifiedSupplier: true,
    stock: 80,
    moq: 1,
    estimatedDelivery: '90 Minutes',
    deliveryType: 'both',
    deliveryFee: 150,
    rating: 4.9,
    reviewsCount: 92,
    description: 'Water-based, modified acrylic silicone exterior wall finish with advanced anti-algal technology and 7-year performance warranty. Resists extreme monsoon rainfall and UV fading.',
    specs: {
      'Finish': 'High Sheen',
      'Coverage': '55 - 65 sq.ft/litre (2 coats)',
      'Drying Time': '30 minutes to touch',
      'Warranty': '7 Years Performance Warranty'
    },
    isTrending: false,
    isQuickDelivery: true,
    quotes: [
      {
        supplierId: 'sup-3',
        supplierName: 'BuildPro Logistics Hub & Yard',
        isVerified: true,
        unitPrice: 6850,
        deliveryFee: 150,
        distance: 2.1,
        deliveryWindow: '90 Minutes',
        rating: 4.9,
        reviewCount: 310,
        minOrderQty: 1,
        availableQty: 80,
        tag: 'Fastest Delivery',
        deliveryType: 'Platform Truck'
      }
    ]
  },
  {
    id: 'prod-6',
    name: 'Kajaria Double Charge Vitrified Floor Tiles (600x1200mm)',
    brand: 'Kajaria',
    category: 'tiles',
    price: 68,
    mrp: 85,
    unit: 'per sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-7',
    supplierName: 'Royal Stone & Ceramics Emporium',
    supplierDistance: 4.6,
    supplierRating: 4.7,
    supplierReviewCount: 118,
    isVerifiedSupplier: true,
    stock: 5400,
    moq: 200,
    estimatedDelivery: 'Tomorrow Afternoon',
    deliveryType: 'both',
    deliveryFee: 650,
    rating: 4.8,
    reviewsCount: 64,
    description: 'Premium mirror-polished nano-coated double charge vitrified tiles. High scratch resistance, anti-skid coefficient, and zero stain absorption for living rooms and commercial foyers.',
    specs: {
      'Dimension': '600 mm x 1200 mm',
      'Thickness': '9.5 mm',
      'Pieces per box': '2 pcs (15.5 sq.ft)',
      'Water Absorption': '< 0.05%'
    },
    isTrending: false,
    quotes: [
      {
        supplierId: 'sup-7',
        supplierName: 'Royal Stone & Ceramics Emporium',
        isVerified: true,
        unitPrice: 68,
        deliveryFee: 650,
        distance: 4.6,
        deliveryWindow: 'Tomorrow Afternoon',
        rating: 4.7,
        reviewCount: 118,
        minOrderQty: 200,
        availableQty: 5400,
        tag: 'Best Value',
        deliveryType: 'Platform Truck'
      }
    ]
  },
  {
    id: 'prod-7',
    name: 'Supreme SDR 11 CPVC Heavy Duty Water Pipe (1 inch - 3m)',
    brand: 'Supreme',
    category: 'plumbing',
    price: 340,
    mrp: 395,
    unit: 'per pipe (3m)',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-3',
    supplierName: 'BuildPro Logistics Hub & Yard',
    supplierDistance: 2.1,
    supplierRating: 4.9,
    supplierReviewCount: 310,
    isVerifiedSupplier: true,
    stock: 320,
    moq: 5,
    estimatedDelivery: '2 Hours',
    deliveryType: 'both',
    deliveryFee: 100,
    rating: 4.7,
    reviewsCount: 45,
    description: 'Chlorinated polyvinyl chloride pipe engineered for hot and cold pressurized potable water systems up to 93°C. Non-corrosive, bacterial resistant, and lifetime durability.',
    specs: {
      'Nominal Diameter': '1 inch (25mm)',
      'Pressure Rating': 'SDR 11 (28 kg/cm²)',
      'Standard Length': '3 Metres',
      'Certification': 'ASTM D2846, NSF-61'
    },
    isTrending: false,
    isQuickDelivery: true
  },
  {
    id: 'prod-8',
    name: 'Dr. Fixit Fastflex 2K Polymer Waterproofing Coating (12kg Kit)',
    brand: 'Dr. Fixit',
    category: 'chemicals',
    price: 2450,
    mrp: 2750,
    unit: 'per 12kg kit',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    supplierId: 'sup-1',
    supplierName: 'Deccan Infra Supplies Ltd.',
    supplierDistance: 3.2,
    supplierRating: 4.8,
    supplierReviewCount: 142,
    isVerifiedSupplier: true,
    stock: 65,
    moq: 1,
    estimatedDelivery: '2 - 3 Hours',
    deliveryType: 'both',
    deliveryFee: 120,
    rating: 4.9,
    reviewsCount: 88,
    description: 'Two-component acrylic modified cementitious flexible coating for sunken slabs, water tanks, basements, and terrace podiums. Withstands up to 5 bar positive water pressure.',
    specs: {
      'Pack Size': '12 kg (8kg Powder + 4kg Liquid)',
      'Coverage': '100 - 110 sq.ft for 2 coats',
      'Elongation': '> 50% crack bridging',
      'Application': 'Brush or trowel'
    },
    isTrending: true,
    isQuickDelivery: true
  }
];

export const SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Deccan Infra Supplies Ltd.',
    rating: 4.8,
    reviewCount: 142,
    distance: 3.2,
    location: 'Indiranagar Depot, Old Airport Road',
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    categories: ['Cement', 'Chemicals', 'Steel', 'Bricks'],
    deliveryWindow: '2 - 4 Hours',
    deliveryMethod: 'Platform Truck Fleet & Self-Pickup',
    minOrder: '₹5,000',
    activeFleet: '8 Trucks (Tata 407 & Ace)',
    openOrdersCount: 14,
    totalRevenue: '₹42,80,000',
    inventoryCount: 184
  },
  {
    id: 'sup-2',
    name: 'Bangalore Cements & Steel Direct',
    rating: 4.6,
    reviewCount: 89,
    distance: 7.8,
    location: 'KR Puram Industrial Area Yard #14',
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
    categories: ['Cement', 'Steel & Iron', 'Aggregates'],
    deliveryWindow: 'Same / Next Day',
    deliveryMethod: 'Supplier Fleet (Heavy Trailer & 10-Wheeler)',
    minOrder: '₹15,000',
    activeFleet: '12 Heavy Lorries',
    openOrdersCount: 22,
    totalRevenue: '₹1,18,50,000',
    inventoryCount: 310
  },
  {
    id: 'sup-3',
    name: 'BuildPro Logistics Hub & Yard',
    rating: 4.9,
    reviewCount: 310,
    distance: 2.1,
    location: 'Domlur Inner Ring Road Site Depot',
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80',
    categories: ['Paints', 'Plumbing', 'Tools', 'Cement'],
    deliveryWindow: '90 - 120 Minutes',
    deliveryMethod: 'BuildKart Express Platform Fleet',
    minOrder: '₹1,500',
    activeFleet: '16 Electric EV Vans & Pickups',
    openOrdersCount: 38,
    totalRevenue: '₹64,20,000',
    inventoryCount: 520
  },
  {
    id: 'sup-6',
    name: 'Metro Blue Metals & Aggregates',
    rating: 4.8,
    reviewCount: 164,
    distance: 8.5,
    location: 'Hosur Road Quarry & Dispatch Yard',
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=600&q=80',
    categories: ['Sand & Aggregates', 'M-Sand', 'Granite'],
    deliveryWindow: '3 - 5 Hours (Tipper)',
    deliveryMethod: 'Platform Tipper Truck Service',
    minOrder: '5 Tonnes',
    activeFleet: '20 Hydraulic Tippers',
    openOrdersCount: 19,
    totalRevenue: '₹89,40,000',
    inventoryCount: 42
  }
];

export const CONTRACTOR_REVIEWS: ContractorReview[] = [
  {
    id: 'rev-1',
    author: 'Er. Rajeshwar Rao',
    role: 'Principal Contractor',
    project: 'Sobha Royal Heights (Phase 2)',
    rating: 5,
    content: 'BuildKart reduced our procurement lead time from 3 days to under 4 hours. Being able to compare 3 local yards with live lorry availability saved us over ₹1.4 Lakhs on cement and TMT steel alone.',
    date: '3 days ago',
    verifiedSite: 'Whitefield Site #108',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'rev-2',
    author: 'Kavita Menon',
    role: 'Architect & Project Manager',
    project: 'The Courtyard Villa Residences',
    rating: 5,
    content: 'The supplier comparison table is a game changer for contractors. You see exact unit prices, transport fees, and time slots upfront. No surprise demurrage charges at the site gate.',
    date: '1 week ago',
    verifiedSite: 'Sarjapur Villa Enclave',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'rev-3',
    author: 'Vikramjit Singh',
    role: 'Civil Structural Consultant',
    project: 'Skyline Commercial Towers',
    rating: 5,
    content: 'Having digital test certificates (IS 1786 and IS 1489) linked to every delivery batch gives our structural audit team 100% peace of mind. Truly professional platform.',
    date: '2 weeks ago',
    verifiedSite: 'Hebbal Tech Park Site',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  }
];

export const DEFAULT_ACTIVE_ORDER: Order = {
  id: 'BK-2026-8942',
  createdAt: 'Today, 11:20 AM',
  siteAddress: 'Indiranagar Site #42, 12th Main Road, HAL 2nd Stage, Bengaluru - 560038',
  siteContact: '+91 98450 12398 (Site Supervisor: Murthy)',
  items: [
    {
      product: PRODUCTS[0], // UltraTech Cement
      quantity: 50,
      selectedSupplierId: 'sup-1',
      selectedDeliveryMethod: 'platform'
    },
    {
      product: PRODUCTS[7], // Dr. Fixit Fastflex
      quantity: 4,
      selectedSupplierId: 'sup-1',
      selectedDeliveryMethod: 'platform'
    }
  ],
  status: 'dispatched',
  subtotal: 29050,
  deliveryFee: 400,
  taxGst: 5229,
  total: 34679,
  paymentMethod: 'Credit Terms / Net 15 Days (Verified GST Contractor)',
  estimatedArrival: 'Today, 2:45 PM (In 35 mins)',
  driverName: 'Ramesh Kumar',
  driverPhone: '+91 94481 77312',
  vehicleNumber: 'KA 03 D 7419',
  vehicleType: 'Tata 407 Platform Lorry (4 Tonne)',
  deliveryOtp: '4829',
  timeline: [
    {
      status: 'Order Placed',
      time: '11:20 AM',
      done: true,
      description: 'Order logged with digital PO and GST validation'
    },
    {
      status: 'Yard Confirmed',
      time: '11:35 AM',
      done: true,
      description: 'Deccan Infra Depot accepted 50 bags from fresh silo lot'
    },
    {
      status: 'Loaded & Weighed',
      time: '12:15 PM',
      done: true,
      description: 'Lorry tare weight checked & batch quality test passed'
    },
    {
      status: 'Dispatched (Out for Site)',
      time: '01:40 PM',
      done: true,
      description: 'Driver Ramesh Kumar en route via Old Airport Rd (2.4 km away)'
    },
    {
      status: 'Delivered & Unloaded',
      time: 'Est. 02:45 PM',
      done: false,
      description: 'Site gate receiver will provide OTP 4829 for digital sign-off'
    }
  ]
};
