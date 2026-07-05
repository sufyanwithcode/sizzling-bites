// Auto-extracted from the frontend so the database seed matches the live menu.
// Categories and menu items are the single source of truth for the seed script.

export const CATS = [
  { id: 'chicken',   icon: '🍗', label: 'Fried Chicken',  img: '' },
  { id: 'burgers',   icon: '🍔', label: 'Burgers',        img: '' },
  { id: 'pizza',     icon: '🍕', label: 'Pizza',          img: '' },
  { id: 'bbq',       icon: '🍢', label: 'BBQ & Kebabs',   img: '' },
  { id: 'broast',    icon: '🍖', label: 'Broast',         img: '' },
  { id: 'chinese',   icon: '🍜', label: 'Chinese',        img: '' },
  { id: 'biryani',   icon: '🍛', label: 'Biryani & Rice', img: '' },
  { id: 'pasta',     icon: '🍝', label: 'Pasta',          img: '' },
  { id: 'fastfood',  icon: '🌯', label: 'Fast Food',      img: '' },
  { id: 'desserts',  icon: '🍰', label: 'Desserts',       img: '' },
  { id: 'beverages', icon: '🥤', label: 'Beverages',      img: '' },
];

export const MENU = [
  { id:'m1',  cat:'chicken', n:'Crispy Fried Chicken', d:'Two juicy pieces, twice-breaded & pressure-fried.', p:520, spicy:true,  icon:'🍗', img:''  },
  { id:'m2',  cat:'chicken', n:'Hot & Crispy Bucket', d:'Six fiery pieces for the whole table.', p:1490, spicy:true, icon:'🍗', img:''  },
  { id:'m3',  cat:'chicken', n:'Popcorn Chicken', d:'Bite-size, extra-crunchy, dangerously moreish.', p:480, spicy:true, icon:'🍿', img:''  },
  { id:'m4',  cat:'chicken', n:'Boneless Fillets', d:'Three crispy fillets, house spice blend.', p:560, icon:'🍗', img:''  },
  { id:'m5',  cat:'chicken', n:'Spicy Wings', d:'Six wings tossed in our chilli rub.', p:590, spicy:true, icon:'🍗', img:''  },
  { id:'m6',  cat:'chicken', n:'Chicken Nuggets', d:'Eight golden nuggets, a kids’ favourite.', p:490, icon:'🍗', img:''  },

  { id:'m7',  cat:'burgers', n:'Zinger Burger', d:'Crispy fillet, jalapeño mayo, fresh bun.', p:650, spicy:true, icon:'🍔', img:''  },
  { id:'m8',  cat:'burgers', n:'Classic Beef Burger', d:'Char-grilled patty, cheese, house sauce.', p:720, icon:'🍔', img:''  },
  { id:'m9',  cat:'burgers', n:'Double Cheese Burger', d:'Two patties, double cheese, all in.', p:990, icon:'🍔', img:''  },
  { id:'m10', cat:'burgers', n:'Crispy Chicken Burger', d:'Golden fillet, lettuce, creamy mayo.', p:640, icon:'🍔', img:''  },
  { id:'m11', cat:'burgers', n:'Grilled Chicken Burger', d:'Flame-grilled breast, smoky & light.', p:690, icon:'🍔', img:''  },
  { id:'m12', cat:'burgers', n:'Veggie Burger', d:'Spiced veg patty, crunchy & fresh.', p:520, veg:true, icon:'🍔', img:''  },

  { id:'m13', cat:'pizza', n:'Chicken Tikka Pizza', d:'Desi tikka, onions, mozzarella. Medium.', p:1290, spicy:true, icon:'🍕', img:''  },
  { id:'m14', cat:'pizza', n:'Fajita Pizza', d:'Peri chicken, peppers, melty cheese. Medium.', p:1350, spicy:true, icon:'🍕', img:''  },
  { id:'m15', cat:'pizza', n:'Beef Pepperoni Pizza', d:'Halal beef pepperoni, rich tomato base. Medium.', p:1450, icon:'🍕', img:''  },
  { id:'m16', cat:'pizza', n:'Margherita Pizza', d:'Tomato, basil, buffalo mozzarella. Medium.', p:1090, veg:true, icon:'🍕', img:''  },
  { id:'m17', cat:'pizza', n:'Cheese Lovers Pizza', d:'Four-cheese blend, thin crust. Medium.', p:1190, veg:true, icon:'🍕', img:''  },
  { id:'m18', cat:'pizza', n:'Malai Boti Pizza', d:'Creamy malai boti, coriander finish. Medium.', p:1390, icon:'🍕', img:''  },

  { id:'m19', cat:'bbq', n:'Chicken Malai Boti', d:'Char-grilled, creamy marinade.', p:850, icon:'🍢', img:''  },
  { id:'m20', cat:'bbq', n:'Beef Seekh Kebab', d:'Four smoky, hand-minced skewers.', p:780, spicy:true, icon:'🍢', img:''  },
  { id:'m21', cat:'bbq', n:'Chicken Tikka', d:'Classic bone-in leg, coal-grilled.', p:420, spicy:true, icon:'🍗', img:''  },
  { id:'m22', cat:'bbq', n:'Mutton Chops', d:'Tender chops, slow-marinated.', p:1650, icon:'🍖', img:''  },
  { id:'m23', cat:'bbq', n:'Reshmi Kebab', d:'Silky chicken kebabs, mild spice.', p:720, icon:'🍢', img:''  },
  { id:'m24', cat:'bbq', n:'Grilled Fish Tikka', d:'Fresh fish, tandoori masala.', p:1250, spicy:true, icon:'🐟', img:''  },

  { id:'m25', cat:'broast', n:'Chicken Broast (Half)', d:'Crisp outside, juicy inside.', p:640, icon:'🍖', img:''  },
  { id:'m26', cat:'broast', n:'Chicken Broast (Full)', d:'A full bird, broasted to order.', p:1180, icon:'🍖', img:''  },
  { id:'m27', cat:'broast', n:'Broast Combo', d:'Broast, fries & a drink.', p:890, icon:'🍟', img:''  },

  { id:'m28', cat:'chinese', n:'Chicken Chowmein', d:'Wok-tossed noodles & veg.', p:620, icon:'🍜', img:''  },
  { id:'m29', cat:'chinese', n:'Chicken Manchurian', d:'Sweet-hot sauce, spring onion.', p:690, spicy:true, icon:'🍜', img:''  },
  { id:'m30', cat:'chinese', n:'Egg Fried Rice', d:'Classic, fluffy, wok-fired.', p:480, icon:'🍚', img:''  },
  { id:'m31', cat:'chinese', n:'Chilli Dry Chicken', d:'Fiery, crispy, sticky.', p:720, spicy:true, icon:'🌶️', img:''  },
  { id:'m32', cat:'chinese', n:'Hot & Sour Soup', d:'Warming, tangy, loaded.', p:380, icon:'🍲', img:''  },

  { id:'m33', cat:'biryani', n:'Chicken Biryani', d:'Aromatic basmati, bone-in chicken.', p:420, spicy:true, icon:'🍛', img:''  },
  { id:'m34', cat:'biryani', n:'Mutton Biryani', d:'Slow-cooked mutton, rich masala.', p:690, spicy:true, icon:'🍛', img:''  },
  { id:'m35', cat:'biryani', n:'Beef Pulao', d:'Fragrant one-pot rice.', p:480, icon:'🍚', img:''  },
  { id:'m36', cat:'biryani', n:'Chicken Tikka Biryani', d:'Grilled tikka over biryani rice.', p:520, spicy:true, icon:'🍛', img:''  },

  { id:'m37', cat:'pasta', n:'Alfredo Chicken Pasta', d:'Creamy white sauce, grilled chicken.', p:790, icon:'🍝', img:''  },
  { id:'m38', cat:'pasta', n:'Creamy Fettuccine', d:'Rich, cheesy, comforting.', p:690, veg:true, icon:'🍝', img:''  },
  { id:'m39', cat:'pasta', n:'Chicken Lasagna', d:'Layered, baked, bubbling.', p:890, icon:'🍝', img:''  },

  { id:'m40', cat:'fastfood', n:'Loaded Fries', d:'Fries, cheese sauce & jalapeños.', p:490, spicy:true, icon:'🍟', img:''  },
  { id:'m41', cat:'fastfood', n:'Chicken Cheese Sandwich', d:'Grilled, gooey, toasted.', p:520, icon:'🥪', img:''  },
  { id:'m42', cat:'fastfood', n:'Zinger Wrap', d:'Crispy fillet rolled with slaw.', p:560, spicy:true, icon:'🌯', img:''  },
  { id:'m43', cat:'fastfood', n:'Chicken Shawarma', d:'Garlic sauce, pickles, warm bread.', p:380, spicy:true, icon:'🌯', img:''  },
  { id:'m44', cat:'fastfood', n:'Club Sandwich', d:'Triple-decker, fries on the side.', p:640, icon:'🥪', img:''  },

  { id:'m45', cat:'desserts', n:'Molten Lava Cake', d:'Warm centre, oozing chocolate.', p:490, veg:true, icon:'🍫', img:''  },
  { id:'m46', cat:'desserts', n:'Chocolate Brownie', d:'Fudgy, dense, dark.', p:420, veg:true, icon:'🍫', img:''  },
  { id:'m47', cat:'desserts', n:'Kulfi Falooda', d:'Rose, vermicelli, kulfi.', p:380, veg:true, icon:'🍨', img:''  },
  { id:'m48', cat:'desserts', n:'Gulab Jamun', d:'Two, warm, syrup-soaked.', p:260, veg:true, icon:'🍮', img:''  },
  { id:'m49', cat:'desserts', n:'Vanilla Ice Cream', d:'One cool, classic scoop.', p:220, veg:true, icon:'🍦', img:''  },

  { id:'m50', cat:'beverages', n:'Fresh Lime Soda', d:'Sweet, salty or plain.', p:250, veg:true, icon:'🥤', img:''  },
  { id:'m51', cat:'beverages', n:'Mango Shake', d:'Thick, seasonal, chilled.', p:320, veg:true, icon:'🥭', img:''  },
  { id:'m52', cat:'beverages', n:'Soft Drink', d:'Ice-cold, your choice.', p:150, veg:true, icon:'🥤', img:''  },
  { id:'m53', cat:'beverages', n:'Mint Margarita', d:'Zesty lime & mint cooler.', p:340, veg:true, icon:'🍹', img:''  },
  { id:'m54', cat:'beverages', n:'Doodh Patti Chai', d:'Strong milk tea, desi style.', p:180, veg:true, icon:'☕', img:''  },
  { id:'m55', cat:'beverages', n:'Cold Coffee', d:'Blended, creamy, iced.', p:380, veg:true, icon:'☕', img:''  },
];
