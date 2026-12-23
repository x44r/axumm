import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
  // Fruits & Vegetables
  { name: { en: 'Fresh Bananas', am: 'ትኩስ ሙዝ' }, price: 25.00, image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400', category: 'produce', stock: 50, isOffer: true, offerPrice: 20.00 },
  { name: { en: 'Red Apples', am: 'ቀይ ፖም' }, price: 35.00, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400', category: 'produce', stock: 30 },
  { name: { en: 'Fresh Tomatoes', am: 'ትኩስ ቲማቲም' }, price: 18.00, image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400', category: 'produce', stock: 25 },
  { name: { en: 'Green Lettuce', am: 'አረንጓዴ ሰላጣ' }, price: 15.00, image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400', category: 'produce', stock: 20, isOffer: true, offerPrice: 12.00 },
  { name: { en: 'Fresh Carrots', am: 'ትኩስ ካሮት' }, price: 22.00, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400', category: 'produce', stock: 35 },
  { name: { en: 'Sweet Oranges', am: 'ጣፋጭ ብርቱካን' }, price: 30.00, image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400', category: 'produce', stock: 40 },
  { name: { en: 'Fresh Onions', am: 'ትኩስ ሽንኩርት' }, price: 16.00, image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400', category: 'produce', stock: 45 },
  { name: { en: 'Green Peppers', am: 'አረንጓዴ በርበሬ' }, price: 28.00, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400', category: 'produce', stock: 25, isOffer: true, offerPrice: 24.00 },
  
  // Bakery
  { name: { en: 'White Bread', am: 'ነጭ ዳቦ' }, price: 12.00, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', category: 'bakery', stock: 20 },
  { name: { en: 'Croissants', am: 'ክሮይሳንት' }, price: 8.00, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', category: 'bakery', stock: 15, isOffer: true, offerPrice: 6.00 },
  { name: { en: 'Chocolate Cake', am: 'ቸኮሌት ኬክ' }, price: 45.00, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', category: 'bakery', stock: 8, isOffer: true, offerPrice: 38.00 },
  { name: { en: 'Fresh Donuts', am: 'ትኩስ ዶናት' }, price: 18.00, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400', category: 'bakery', stock: 25 },
  { name: { en: 'Bagels', am: 'ባጌል' }, price: 14.00, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400', category: 'bakery', stock: 18 },
  { name: { en: 'Muffins', am: 'ማፊን' }, price: 20.00, image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400', category: 'bakery', stock: 12 },
  
  // Dairy
  { name: { en: 'Fresh Milk', am: 'ትኩስ ወተት' }, price: 22.00, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', category: 'dairy', stock: 40 },
  { name: { en: 'Cheese', am: 'አይብ' }, price: 45.00, image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400', category: 'dairy', stock: 12 },
  { name: { en: 'Greek Yogurt', am: 'ግሪክ እርጎ' }, price: 32.00, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', category: 'dairy', stock: 28, isOffer: true, offerPrice: 28.00 },
  { name: { en: 'Butter', am: 'ቅቤ' }, price: 38.00, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400', category: 'dairy', stock: 15 },
  { name: { en: 'Fresh Eggs', am: 'ትኩስ እንቁላል' }, price: 35.00, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400', category: 'dairy', stock: 50 },
  { name: { en: 'Ice Cream', am: 'አይስ ክሬም' }, price: 42.00, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', category: 'dairy', stock: 20, isOffer: true, offerPrice: 35.00 },
  
  // Beverages
  { name: { en: 'Coca Cola', am: 'ኮካ ኮላ' }, price: 15.00, image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400', category: 'beverages', stock: 60 },
  { name: { en: 'Orange Juice', am: 'የብርቱካን ጭማቂ' }, price: 28.00, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400', category: 'beverages', stock: 25, isOffer: true, offerPrice: 24.00 },
  { name: { en: 'Mineral Water', am: 'ማዕድን ውሃ' }, price: 8.00, image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', category: 'beverages', stock: 100 },
  { name: { en: 'Energy Drink', am: 'ኃይል መጠጥ' }, price: 25.00, image: 'https://images.unsplash.com/photo-1622543925917-763c34f1f161?w=400', category: 'beverages', stock: 30 },
  { name: { en: 'Coffee', am: 'ቡና' }, price: 35.00, image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400', category: 'beverages', stock: 45, isOffer: true, offerPrice: 30.00 },
  { name: { en: 'Green Tea', am: 'አረንጓዴ ሻይ' }, price: 18.00, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', category: 'beverages', stock: 35 },
  
  // Snacks
  { name: { en: 'Potato Chips', am: 'የድንች ቺፕስ' }, price: 18.00, image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400', category: 'snacks', stock: 35 },
  { name: { en: 'Chocolate Bar', am: 'ቸኮሌት ባር' }, price: 12.00, image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400', category: 'snacks', stock: 50, isOffer: true, offerPrice: 10.00 },
  { name: { en: 'Cookies', am: 'ኩኪዎች' }, price: 22.00, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400', category: 'snacks', stock: 28 },
  { name: { en: 'Popcorn', am: 'ፖፕኮርን' }, price: 15.00, image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400', category: 'snacks', stock: 40 },
  { name: { en: 'Nuts Mix', am: 'የለውዝ ድብልቅ' }, price: 32.00, image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400', category: 'snacks', stock: 22, isOffer: true, offerPrice: 28.00 },
  { name: { en: 'Crackers', am: 'ክራከር' }, price: 16.00, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400', category: 'snacks', stock: 30 },
  
  // Household
  { name: { en: 'Dish Soap', am: 'የሳህን ሳሙና' }, price: 32.00, image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400', category: 'household', stock: 20 },
  { name: { en: 'Toilet Paper', am: 'የመጸዳጃ ቤት ወረቀት' }, price: 25.00, image: 'https://images.unsplash.com/photo-1584556326561-c8746083993b?w=400', category: 'household', stock: 35 },
  { name: { en: 'Laundry Detergent', am: 'የልብስ ማጠቢያ' }, price: 48.00, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400', category: 'household', stock: 18, isOffer: true, offerPrice: 42.00 },
  { name: { en: 'Paper Towels', am: 'የወረቀት ፎጣ' }, price: 22.00, image: 'https://images.unsplash.com/photo-1584556326561-c8746083993b?w=400', category: 'household', stock: 25 },
  { name: { en: 'Trash Bags', am: 'የቆሻሻ ከረጢት' }, price: 18.00, image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400', category: 'household', stock: 40 },
  { name: { en: 'Air Freshener', am: 'የአየር ማጥፊያ' }, price: 28.00, image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=400', category: 'household', stock: 15, isOffer: true, offerPrice: 24.00 }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    await Product.insertMany(products);
    console.log(`✅ Added ${products.length} products to database`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
