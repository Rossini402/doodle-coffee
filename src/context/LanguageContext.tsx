import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'zh';

type Translations = {
  [key in Language]: {
    // General
    appName: string;
    home: string;
    menu: string;
    cart: string;
    me: string;
    
    // Home Page
    orderNow: string;
    delivery: string;
    orderAhead: string;
    weRunToYou: string;
    myBeans: string;
    slogan: string;
    
    // Menu Page
    searchPlaceholder: string;
    noCoffee: string;
    maybeCatDrank: string;
    
    // Product Page
    addToCart: string;
    added: string;
    size: string;
    temp: string;
    sugar: string;
    hot: string;
    ice: string;
    
    // Cart
    yourOrder: string;
    emptyCart: string;
    browseMenu: string;
    total: string;
    checkout: string;
    confirmCheckout: string;
    orderPlaced: string;
    
    // Profile Page
    settings: string;
    language: string;
    about: string;
    version: string;
    hello: string;
    memberStatus: string;
    goldMember: string;

    // Categories
    categories: {
      Latte: string;
      Americano: string;
      Special: string;
      Dessert: string;
    };

    // Products
    products: {
      // Names
      "Oat Latte": string;
      "Vanilla Latte": string;
      "Iced Americano": string;
      "Doodle Special": string;
      
      // Descriptions
      "Creamy oat milk with rich espresso.": string;
      "Classic latte with a touch of vanilla.": string;
      "Double shot espresso over ice water.": string;
      "Our barista's secret daily creation.": string;

      // Tags
      "Oat Milk": string;
      "No Sugar": string;
      "Sweet": string;
      "Hot": string;
      "Ice": string;
      "Refreshing": string;
      "Surprise": string;
      "Limited": string;
    };
  };
};

const translations: Translations = {
  en: {
    appName: 'Doodle Coffee',
    home: 'Home',
    menu: 'Menu',
    cart: 'Cart',
    me: 'Me',
    orderNow: 'Order Now',
    delivery: 'Delivery',
    orderAhead: 'Order Ahead',
    weRunToYou: 'We run to you!',
    myBeans: 'My Beans',
    slogan: '"This latte is purr-fect!"',
    searchPlaceholder: 'Search coffee...',
    noCoffee: 'No coffee here yet!',
    maybeCatDrank: 'Maybe the cat drank it all?',
    addToCart: 'Add to Cart',
    added: 'Added!',
    size: 'Size',
    temp: 'Temp',
    sugar: 'Sugar',
    hot: 'Hot',
    ice: 'Ice',
    yourOrder: 'Your Order',
    emptyCart: 'Your cart is empty',
    browseMenu: 'Browse Menu',
    total: 'Total',
    checkout: 'Checkout Now',
    confirmCheckout: 'Proceed to checkout?',
    orderPlaced: 'Order placed successfully!',
    settings: 'Settings',
    language: 'Language',
    about: 'About',
    version: 'Version 1.0.0 (Doodle Edition)',
    hello: 'Hello, Coffee Lover!',
    memberStatus: 'Member Status',
    goldMember: 'Gold Doodler',

    categories: {
      Latte: "Latte",
      Americano: "Americano",
      Special: "Special",
      Dessert: "Dessert"
    },

    products: {
      "Oat Latte": "Oat Latte",
      "Vanilla Latte": "Vanilla Latte",
      "Iced Americano": "Iced Americano",
      "Doodle Special": "Doodle Special",
      
      "Creamy oat milk with rich espresso.": "Creamy oat milk with rich espresso.",
      "Classic latte with a touch of vanilla.": "Classic latte with a touch of vanilla.",
      "Double shot espresso over ice water.": "Double shot espresso over ice water.",
      "Our barista's secret daily creation.": "Our barista's secret daily creation.",

      "Oat Milk": "Oat Milk",
      "No Sugar": "No Sugar",
      "Sweet": "Sweet",
      "Hot": "Hot",
      "Ice": "Ice",
      "Refreshing": "Refreshing",
      "Surprise": "Surprise",
      "Limited": "Limited"
    }
  },
  zh: {
    appName: '涂鸦咖啡',
    home: '首页',
    menu: '菜单',
    cart: '购物车',
    me: '我的',
    orderNow: '立即点餐',
    delivery: '外卖配送',
    orderAhead: '提前下单',
    weRunToYou: '我们跑着送！',
    myBeans: '我的咖啡豆',
    slogan: '“这杯拿铁太完美了喵！”',
    searchPlaceholder: '搜索咖啡...',
    noCoffee: '这里没有咖啡！',
    maybeCatDrank: '可能被猫喝光了？',
    addToCart: '加入购物车',
    added: '已加入！',
    size: '杯型',
    temp: '温度',
    sugar: '甜度',
    hot: '热',
    ice: '冰',
    yourOrder: '你的订单',
    emptyCart: '购物车是空的',
    browseMenu: '去逛逛菜单',
    total: '总计',
    checkout: '立即结算',
    confirmCheckout: '确认结算吗？',
    orderPlaced: '下单成功！',
    settings: '设置',
    language: '语言',
    about: '关于我们',
    version: '版本 1.0.0 (涂鸦版)',
    hello: '你好，咖啡爱好者！',
    memberStatus: '会员状态',
    goldMember: '金牌涂鸦师',

    categories: {
      Latte: "拿铁",
      Americano: "美式",
      Special: "特调",
      Dessert: "甜点"
    },

    products: {
      "Oat Latte": "燕麦拿铁",
      "Vanilla Latte": "香草拿铁",
      "Iced Americano": "冰美式",
      "Doodle Special": "涂鸦特调",
      
      "Creamy oat milk with rich espresso.": "浓郁的燕麦奶搭配醇厚浓缩咖啡。",
      "Classic latte with a touch of vanilla.": "经典拿铁加入一丝香草风味。",
      "Double shot espresso over ice water.": "双份浓缩咖啡加入冰水。",
      "Our barista's secret daily creation.": "咖啡师每天的秘密特调。",

      "Oat Milk": "燕麦奶",
      "No Sugar": "无糖",
      "Sweet": "甜",
      "Hot": "热",
      "Ice": "冰",
      "Refreshing": "清爽",
      "Surprise": "惊喜",
      "Limited": "限定"
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations['en']; // Type helper for autocomplete
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('zh'); // Default to Chinese per request context

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
