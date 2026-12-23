import { Product, Category, Review } from '@/types';

export const categories: Category[] = [
  {
    id: 'fruits',
    name: { en: 'Fruits & Vegetables', am: 'ፍራፍሬና አትክልት' },
    icon: '🥬',
    image: '/categories/fruits.jpg'
  },
  {
    id: 'bakery',
    name: { en: 'Bakery', am: 'ዳቦ' },
    icon: '🍞',
    image: '/categories/bakery.jpg'
  },
  {
    id: 'dairy',
    name: { en: 'Dairy', am: 'የወተት ምርቶች' },
    icon: '🥛',
    image: '/categories/dairy.jpg'
  },
  {
    id: 'drinks',
    name: { en: 'Drinks', am: 'መጠጦች' },
    icon: '🥤',
    image: '/categories/drinks.jpg'
  },
  {
    id: 'snacks',
    name: { en: 'Snacks', am: 'ክርክሮች' },
    icon: '🍿',
    image: '/categories/snacks.jpg'
  },
  {
    id: 'household',
    name: { en: 'Household', am: 'የቤት እቃ' },
    icon: '🧽',
    image: '/categories/household.jpg'
  }
];

export const products: Product[] = [
  // Fruits & Vegetables
  {
    id: '1',
    name: { en: 'Fresh Bananas', am: 'ትኩስ ሙዝ' },
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400',
    category: 'produce',
    stock: 50,
    isOffer: true,
    offerPrice: 20.00,
    isOrganic: true
  },
  {
    id: '2',
    name: { en: 'Red Apples', am: 'ቀይ ፖም' },
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    category: 'produce',
    stock: 30,
    isNew: true
  },
  {
    id: '3',
    name: { en: 'Fresh Tomatoes', am: 'ትኩስ ቲማቲም' },
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400',
    category: 'produce',
    stock: 25,
    isOrganic: true
  },
  {
    id: '4',
    name: { en: 'Green Lettuce', am: 'አረንጓዴ ሰላጣ' },
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400',
    category: 'produce',
    stock: 20,
    isOffer: true,
    offerPrice: 12.00
  },
  {
    id: '5',
    name: { en: 'Fresh Carrots', am: 'ትኩስ ካሮት' },
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400',
    category: 'produce',
    stock: 35,
    isNew: true,
    isOrganic: true
  },
  {
    id: '6',
    name: { en: 'Sweet Oranges', am: 'ጣፋጭ ብርቱካን' },
    price: 30.00,
    image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400',
    category: 'produce',
    stock: 40
  },
  {
    id: '7',
    name: { en: 'Fresh Onions', am: 'ትኩስ ሽንኩርት' },
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400',
    category: 'produce',
    stock: 45
  },
  {
    id: '8',
    name: { en: 'Green Peppers', am: 'አረንጓዴ በርበሬ' },
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400',
    category: 'produce',
    stock: 25,
    isOffer: true,
    offerPrice: 24.00,
    isOrganic: true
  },
  
  // Bakery
  {
    id: '9',
    name: { en: 'White Bread', am: 'ነጭ ዳቦ' },
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    category: 'bakery',
    stock: 20
  },
  {
    id: '10',
    name: { en: 'Croissants', am: 'ክሮይሳንት' },
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    category: 'bakery',
    stock: 15,
    isOffer: true,
    offerPrice: 6.00
  },
  {
    id: '11',
    name: { en: 'Chocolate Cake', am: 'ቸኮሌት ኬክ' },
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    category: 'bakery',
    stock: 8,
    isOffer: true,
    offerPrice: 38.00
  },
  {
    id: '12',
    name: { en: 'Fresh Donuts', am: 'ትኩስ ዶናት' },
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400',
    category: 'bakery',
    stock: 25,
    isNew: true
  },
  {
    id: '13',
    name: { en: 'Bagels', am: 'ባጌል' },
    price: 14.00,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
    category: 'bakery',
    stock: 18
  },
  {
    id: '14',
    name: { en: 'Muffins', am: 'ማፊን' },
    price: 20.00,
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400',
    category: 'bakery',
    stock: 12
  },
  
  // Dairy
  {
    id: '15',
    name: { en: 'Fresh Milk', am: 'ትኩስ ወተት' },
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
    category: 'dairy',
    stock: 40
  },
  {
    id: '16',
    name: { en: 'Cheese', am: 'አይብ' },
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400',
    category: 'dairy',
    stock: 12
  },
  {
    id: '17',
    name: { en: 'Greek Yogurt', am: 'ግሪክ እርጎ' },
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    category: 'dairy',
    stock: 28,
    isOffer: true,
    offerPrice: 28.00
  },
  {
    id: '18',
    name: { en: 'Butter', am: 'ቅቤ' },
    price: 38.00,
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400',
    category: 'dairy',
    stock: 15,
    isOrganic: true
  },
  {
    id: '19',
    name: { en: 'Fresh Eggs', am: 'ትኩስ እንቁላል' },
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
    category: 'dairy',
    stock: 50,
    isNew: true,
    isOrganic: true
  },
  {
    id: '20',
    name: { en: 'Ice Cream', am: 'አይስ ክሬም' },
    price: 42.00,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'dairy',
    stock: 20,
    isOffer: true,
    offerPrice: 35.00
  },
  
  // Drinks
  {
    id: '21',
    name: { en: 'Coca Cola', am: 'ኮካ ኮላ' },
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
    category: 'drinks',
    stock: 60
  },
  {
    id: '22',
    name: { en: 'Orange Juice', am: 'የብርቱካን ጭማቂ' },
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    category: 'beverages',
    stock: 25,
    isOffer: true,
    offerPrice: 24.00
  },
  {
    id: '23',
    name: { en: 'Mineral Water', am: 'ማዕድን ውሃ' },
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400',
    category: 'beverages',
    stock: 100
  },
  {
    id: '24',
    name: { en: 'Energy Drink', am: 'ኃይል መጠጥ' },
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1622543925917-763c34f1f161?w=400',
    category: 'beverages',
    stock: 30,
    isNew: true
  },
  {
    id: '25',
    name: { en: 'Coffee', am: 'ቡና' },
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
    category: 'drinks',
    stock: 45,
    isOffer: true,
    offerPrice: 30.00
  },
  {
    id: '26',
    name: { en: 'Green Tea', am: 'አረንጓዴ ሻይ' },
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
    category: 'drinks',
    stock: 35
  },
  
  // Snacks
  {
    id: '27',
    name: { en: 'Potato Chips', am: 'የድንች ቺፕስ' },
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400',
    category: 'snacks',
    stock: 35
  },
  {
    id: '28',
    name: { en: 'Chocolate Bar', am: 'ቸኮሌት ባር' },
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400',
    category: 'snacks',
    stock: 50,
    isOffer: true,
    offerPrice: 10.00
  },
  {
    id: '29',
    name: { en: 'Cookies', am: 'ኩኪዎች' },
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
    category: 'snacks',
    stock: 28,
    isNew: true
  },
  {
    id: '30',
    name: { en: 'Popcorn', am: 'ፖፕኮርን' },
    price: 15.00,
    image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400',
    category: 'snacks',
    stock: 40
  },
  {
    id: '31',
    name: { en: 'Nuts Mix', am: 'የለውዝ ድብልቅ' },
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400',
    category: 'snacks',
    stock: 22,
    isOffer: true,
    offerPrice: 28.00
  },
  {
    id: '32',
    name: { en: 'Crackers', am: 'ክራከር' },
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
    category: 'snacks',
    stock: 30
  },
  
  // Household
  {
    id: '33',
    name: { en: 'Dish Soap', am: 'የሳህን ሳሙና' },
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400',
    category: 'household',
    stock: 20
  },
  {
    id: '34',
    name: { en: 'Toilet Paper', am: 'የመጸዳጃ ቤት ወረቀት' },
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1584556326561-c8746083993b?w=400',
    category: 'household',
    stock: 35
  },
  {
    id: '35',
    name: { en: 'Laundry Detergent', am: 'የልብስ ማጠቢያ' },
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
    category: 'household',
    stock: 18,
    isOffer: true,
    offerPrice: 42.00
  },
  {
    id: '36',
    name: { en: 'Paper Towels', am: 'የወረቀት ፎጣ' },
    price: 22.00,
    image: 'https://images.unsplash.com/photo-1584556326561-c8746083993b?w=400',
    category: 'household',
    stock: 25
  },
  {
    id: '37',
    name: { en: 'Trash Bags', am: 'የቆሻሻ ከረጢት' },
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
    category: 'household',
    stock: 40
  },
  {
    id: '38',
    name: { en: 'Air Freshener', am: 'የአየር ማጥፊያ' },
    price: 28.00,
    image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400',
    category: 'household',
    stock: 15,
    isOffer: true,
    offerPrice: 24.00
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Sarah M.',
    rating: 5,
    comment: {
      en: 'Amazing fresh products and super fast delivery!',
      am: 'በጣም ትኩስ ምርቶች እና በጣም ፈጣን አገልግሎት!'
    },
    date: '2024-01-15'
  },
  {
    id: '2',
    name: 'Ahmed K.',
    rating: 5,
    comment: {
      en: 'Best mini market in the area. Always clean and organized.',
      am: 'በአካባቢው ምርጥ ሱቅ። ሁልጊዜ ንፁህ እና ተደራጅቷል።'
    },
    date: '2024-01-12'
  },
  {
    id: '3',
    name: 'Meron T.',
    rating: 5,
    comment: {
      en: 'WhatsApp ordering is so convenient! Highly recommended.',
      am: 'በዋትስአፕ ማዘዝ በጣም ቀላል ነው! በጣም እመክራለሁ።'
    },
    date: '2024-01-10'
  }
];