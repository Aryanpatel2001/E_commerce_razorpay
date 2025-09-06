// Product data using the beautiful images from the images folder
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  rating: number;
  reviews: number;
  description?: string;
  sizes?: string[];
  colors?: string[];
  tags?: string[];
}

export const products: Product[] = [
  // Men's Apparel
  {
    id: "m1",
    name: "Premium Men's Apparel Collection",
    price: 89,
    originalPrice: 120,
    image: "/images/imgi_42_25Q2_BAU_Site_MenApparel-Tile_Desktop_2x3_a33afc6a-0d4a-4ff6-b463-18fbe517568a.png",
    category: "Men's Clothing",
    isNew: true,
    rating: 4.8,
    reviews: 234,
    description: "Premium quality men's apparel made from sustainable materials",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Navy", "Black", "Charcoal"],
    tags: ["Sustainable", "Premium", "Comfortable"]
  },
  {
    id: "m2",
    name: "Men's Sale Collection",
    price: 65,
    originalPrice: 95,
    image: "/images/imgi_43_25Q2_BAU_Site_MenSale-Tile_Desktop_2x3_f60ab792-3feb-4f6b-a329-6b4cf450e3a0.png",
    category: "Men's Clothing",
    rating: 4.6,
    reviews: 189,
    description: "Stylish men's clothing at unbeatable prices",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Gray", "White"],
    tags: ["Sale", "Stylish", "Affordable"]
  },
  {
    id: "m3",
    name: "Men's New Arrivals",
    price: 75,
    image: "/images/imgi_1_25Q3_August_Remix_Site_Navigation_HalfTile_Desktop-Mobile_Men_s_New_Arrivals_3x2_e1c5fa73-c05b-48e1-9051-3860b69255d4.jpg",
    category: "Men's Clothing",
    isNew: true,
    rating: 4.9,
    reviews: 156,
    description: "Fresh new arrivals for the modern man",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy", "Olive"],
    tags: ["New", "Modern", "Trendy"]
  },

  // Women's Apparel
  {
    id: "w1",
    name: "Elegant Women's Apparel",
    price: 95,
    originalPrice: 130,
    image: "/images/imgi_48_25Q2_BAU_Site_WomenApparel-Tile_Desktop_2x3_58f897e8-b46c-4c26-b880-a1af88022fec.png",
    category: "Women's Clothing",
    isNew: true,
    rating: 4.7,
    reviews: 298,
    description: "Elegant and sustainable women's fashion",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Rose"],
    tags: ["Elegant", "Sustainable", "Feminine"]
  },
  {
    id: "w2",
    name: "Women's Sale Collection",
    price: 55,
    originalPrice: 85,
    image: "/images/imgi_44_25Q2_BAU_Site_WomenSale-Tile_Desktop_2x3_f02cd8d3-81ec-43d6-b71d-5c92263c7121.png",
    category: "Women's Clothing",
    rating: 4.5,
    reviews: 167,
    description: "Beautiful women's clothing at special prices",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pink", "Blue", "Green"],
    tags: ["Sale", "Beautiful", "Affordable"]
  },
  {
    id: "w3",
    name: "Women's New Arrivals",
    price: 85,
    image: "/images/imgi_7_25Q3_August_Remix_Site_Navigation_HalfTile_Desktop-Mobile_Women_s_New_Arrivals_3x2_f22af151-51a8-4277-a146-7e86166b705a.jpg",
    category: "Women's Clothing",
    isNew: true,
    rating: 4.8,
    reviews: 203,
    description: "Latest trends in women's sustainable fashion",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Coral", "Mint", "Lavender"],
    tags: ["New", "Trendy", "Sustainable"]
  },

  // Shoes & Footwear
  {
    id: "s1",
    name: "Merino Wool Shoes - Collection 1",
    price: 145,
    originalPrice: 180,
    image: "/images/imgi_2_25Q3_WorldOfWool_Site_Navigation_MerinoWoolShoes-01_Desktop-Mobile_2x3_50092267-1482-4234-9550-63853edb7957.jpg",
    category: "Shoes",
    isNew: true,
    rating: 4.9,
    reviews: 89,
    description: "Premium merino wool shoes for ultimate comfort",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Brown", "Black", "Tan"],
    tags: ["Merino Wool", "Comfortable", "Premium"]
  },
  {
    id: "s2",
    name: "Merino Wool Shoes - Collection 2",
    price: 155,
    image: "/images/imgi_8_25Q3_WorldOfWool_Site_Navigation_MerinoWoolShoes-02_Desktop-Mobile_2x3_0ce6ad3e-108a-4427-ac06-18bf8ad09f68.jpg",
    category: "Shoes",
    isNew: true,
    rating: 4.8,
    reviews: 76,
    description: "Luxurious merino wool footwear for all seasons",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Gray", "Navy", "Cream"],
    tags: ["Merino Wool", "Luxury", "All-Season"]
  },
  {
    id: "s3",
    name: "Breezer Flats Collection",
    price: 95,
    originalPrice: 125,
    image: "/images/imgi_6_25Q2_BAU_Site_Breezer-Flats-Tile_Desktop_2x3_caab1b7f-6ca4-4e10-b8af-316cf1ec9f7e.png",
    category: "Shoes",
    rating: 4.6,
    reviews: 134,
    description: "Comfortable and stylish breezer flats",
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["Black", "White", "Beige"],
    tags: ["Comfortable", "Stylish", "Versatile"]
  },

  // Accessories & Lifestyle
  {
    id: "a1",
    name: "Stanford Collection - Lifestyle",
    price: 45,
    image: "/images/imgi_38_Stanford_01_c45fc7eb-1e45-428c-954b-4aae8e9f79ca.jpg",
    category: "Accessories",
    isNew: true,
    rating: 4.7,
    reviews: 98,
    description: "Premium lifestyle accessories from Stanford collection",
    sizes: ["One Size"],
    colors: ["Natural", "Brown", "Black"],
    tags: ["Lifestyle", "Premium", "Natural"]
  },
  {
    id: "a2",
    name: "Team Collection - Premium",
    price: 65,
    image: "/images/imgi_28_Team_Shot_4_a54ac098-f5b2-464b-9688-d55a33d726ea.jpg",
    category: "Accessories",
    rating: 4.8,
    reviews: 156,
    description: "High-quality team collection accessories",
    sizes: ["One Size"],
    colors: ["Multi", "Blue", "Green"],
    tags: ["Team", "Quality", "Versatile"]
  },

  // Store & Experience Images
  {
    id: "e1",
    name: "UTC Store Experience",
    price: 0,
    image: "/images/imgi_22_25Q3_UTC_New_StoriesCarousel_Our_Stores_Page_2x3_a6995fa9-61b7-4bbd-aeda-4cf6d6326fee.png",
    category: "Store Experience",
    rating: 4.9,
    reviews: 245,
    description: "Visit our UTC store for an amazing shopping experience",
    tags: ["Store", "Experience", "Visit"]
  },
  {
    id: "e2",
    name: "Yoga & Wellness Collection",
    price: 75,
    image: "/images/imgi_21_25Q3_Yoga_StoriesCarousel_Our_Stores_Page_2x3_ffd7cd8d-159c-4627-b125-fcad0abbf5df.png",
    category: "Wellness",
    isNew: true,
    rating: 4.8,
    reviews: 189,
    description: "Mindful yoga and wellness collection",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sage", "Lavender", "Cream"],
    tags: ["Yoga", "Wellness", "Mindful"]
  },
  {
    id: "e3",
    name: "Private Events Collection",
    price: 95,
    image: "/images/imgi_20_25Q3_Private_Events_StoriesCarousel_Our_Stores_Page_2x3_d5fd067e-fb87-4682-9168-2cabe37c73c9.png",
    category: "Special Events",
    rating: 4.9,
    reviews: 67,
    description: "Exclusive collection for private events",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Burgundy"],
    tags: ["Private", "Exclusive", "Events"]
  },
  {
    id: "e4",
    name: "Remix Collection",
    price: 85,
    image: "/images/imgi_24_25Q3_Remix_StoriesCarousel_Our_Stores_Page_2x3_a34b52b6-e403-4c5a-a402-1b14e7a927ae.png",
    category: "Fashion",
    isNew: true,
    rating: 4.7,
    reviews: 123,
    description: "Fresh remix of classic styles",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Red", "Blue", "Yellow"],
    tags: ["Remix", "Fresh", "Classic"]
  },
  {
    id: "e5",
    name: "World of Wool Collection",
    price: 125,
    image: "/images/imgi_25_25Q3_World_of_Wool_StoriesCarousel_Our_Stores_Page_2x3_5a4bbb86-1dfc-4ffc-8ffe-b9c7b154934c.png",
    category: "Wool Collection",
    isNew: true,
    rating: 4.9,
    reviews: 89,
    description: "Explore our world of premium wool products",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Natural", "Gray", "Brown"],
    tags: ["Wool", "Premium", "Natural"]
  },
  {
    id: "e6",
    name: "Strider Collection",
    price: 110,
    image: "/images/imgi_23_25Q3_Strider_StoriesCarousel_Our_Stores_Page_2x3_90c21292-3f86-493b-b325-9d5883722509.png",
    category: "Activewear",
    rating: 4.8,
    reviews: 145,
    description: "High-performance strider collection for active lifestyle",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Blue", "Orange"],
    tags: ["Active", "Performance", "Lifestyle"]
  }
];

// Helper functions
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => 
    product.category.toLowerCase().includes(category.toLowerCase())
  );
};

export const getNewArrivals = (): Product[] => {
  return products.filter(product => product.isNew);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.rating >= 4.7).slice(0, 8);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByTag = (tag: string): Product[] => {
  return products.filter(product => 
    product.tags?.some(productTag => 
      productTag.toLowerCase().includes(tag.toLowerCase())
    )
  );
};
