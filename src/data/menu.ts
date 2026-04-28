export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  label: string;
  emoji: string;
  items: MenuItem[];
};

const IMG = {
  hsp:     "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
  lamb:    "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&q=80",
  chicken: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80",
  burger:  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
  wrap:    "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600&q=80",
  chips:   "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80",
  mozz:    "https://images.unsplash.com/photo-1548340748-6af5f27b9f27?w=600&q=80",
  falafel: "https://images.unsplash.com/photo-1593001872095-7d5b3868fb1d?w=600&q=80",
};

export const menuCategories: MenuCategory[] = [
  {
    id: "burgers",
    label: "Burgers",
    emoji: "🍔",
    items: [
      {
        id: "love-burger",
        name: "LoveBurger",
        price: 16,
        description: "Our signature patty with house sauce, fresh slaw and pickles",
        image: IMG.burger,
        popular: true,
      },
      {
        id: "double-love",
        name: "Double Love",
        price: 20,
        description: "Two patties, double the house sauce, double the love",
        image: IMG.burger,
      },
      {
        id: "hot-papi",
        name: "HOT PAPI",
        price: 18,
        description: "Fire-grilled patty, jalapeño sauce, crispy onions",
        image: IMG.burger,
        popular: true,
      },
      {
        id: "big-mama",
        name: "BIG MAMA",
        price: 23,
        description: "Triple stacked, loaded with sauces, bacon and caramelised onion",
        image: IMG.burger,
      },
      {
        id: "danger-zone",
        name: "Danger Zone",
        price: 22,
        description: "Nuclear hot sauce, ghost pepper mayo — for those who dare",
        image: IMG.burger,
      },
      {
        id: "double-danger",
        name: "Double Danger",
        price: 22,
        description: "Two patties, double the heat, double the danger",
        image: IMG.burger,
      },
    ],
  },
  {
    id: "special",
    label: "Munchies Special",
    emoji: "⭐",
    items: [
      {
        id: "munch-box-deal",
        name: "Munch Box Deal",
        price: 28,
        description:
          "The full Munchies experience — meat, chips, pita bread, salad and three sauces",
        image: IMG.hsp,
        popular: true,
      },
    ],
  },
  {
    id: "wraps",
    label: "Wraps",
    emoji: "🌯",
    items: [
      {
        id: "lamb-wrap",
        name: "Lamb Wrap",
        price: 18.5,
        description: "Slow-cooked seasoned lamb, fresh salad, garlic sauce",
        image: IMG.lamb,
        popular: true,
      },
      {
        id: "chicken-schnitzel-wrap",
        name: "Chicken Schnitzel Wrap",
        price: 18.5,
        description: "Crispy golden schnitzel, house slaw, BBQ sauce",
        image: IMG.chicken,
      },
      {
        id: "falafel-wrap",
        name: "Falafel Wrap",
        price: 18.5,
        description: "House-made falafel, tahini, pickled veggies",
        image: IMG.falafel,
      },
      {
        id: "chicken-wrap",
        name: "Chicken Wrap",
        price: 18.5,
        description: "Chargrilled chicken, garlic sauce, fresh salad",
        image: IMG.chicken,
      },
      {
        id: "mixed-wrap",
        name: "Mixed Wrap",
        price: 18.5,
        description: "Lamb and chicken together — best of both worlds",
        image: IMG.wrap,
        popular: true,
      },
      {
        id: "nuggets-wrap",
        name: "Nuggets Wrap",
        price: 18.5,
        description: "Crispy chicken nuggets, house sauce, slaw",
        image: IMG.chicken,
      },
    ],
  },
  {
    id: "pita",
    label: "Pita Pockets",
    emoji: "🫓",
    items: [
      {
        id: "lamb-pita",
        name: "Lamb Pita",
        price: 17,
        description: "Seasoned lamb in a warm fluffy pita pocket",
        image: IMG.lamb,
      },
      {
        id: "chicken-schnitzel-pita",
        name: "Chicken Schnitzel Pita",
        price: 17,
        description: "Crispy schnitzel in warm pita with house sauce",
        image: IMG.chicken,
      },
      {
        id: "falafel-pita",
        name: "Falafel Pita",
        price: 17,
        description: "Falafel, tahini and pickles in warm pita",
        image: IMG.falafel,
      },
      {
        id: "chicken-pita",
        name: "Chicken Pita",
        price: 17,
        description: "Chargrilled chicken in warm pita with garlic sauce",
        image: IMG.chicken,
      },
      {
        id: "mixed-pita",
        name: "Mixed Pita",
        price: 17,
        description: "Lamb and chicken, loaded in warm pita",
        image: IMG.wrap,
      },
      {
        id: "nuggets-pita",
        name: "Nuggets Pita",
        price: 17,
        description: "Crispy nuggets in warm pita with house sauce",
        image: IMG.chicken,
      },
    ],
  },
  {
    id: "hsp",
    label: "Munch Box HSP",
    emoji: "🥩",
    items: [
      {
        id: "mixed-hsp",
        name: "Mixed Munch Box HSP",
        price: 18.5,
        description:
          "Halal snack pack with mixed lamb and chicken, chips, cheese, garlic and chilli sauce",
        image: IMG.hsp,
        popular: true,
      },
      {
        id: "lamb-hsp",
        name: "Lamb Munch Box HSP",
        price: 18.5,
        description: "Classic HSP with seasoned lamb, chips, cheese and sauces",
        image: IMG.lamb,
      },
      {
        id: "chicken-hsp",
        name: "Chicken Munch Box HSP",
        price: 18.5,
        description: "HSP with chargrilled chicken, chips, cheese and sauces",
        image: IMG.chicken,
      },
      {
        id: "falafel-hsp",
        name: "Falafel Munch Box HSP",
        price: 18.5,
        description: "Vegetarian HSP with house-made falafel, chips, cheese and tahini",
        image: IMG.falafel,
      },
    ],
  },
  {
    id: "chips",
    label: "Mun-Chips",
    emoji: "🍟",
    items: [
      {
        id: "mun-chips",
        name: "Mun-Chips",
        price: 8,
        description: "Crispy golden chips tossed in our house seasoning blend",
        image: IMG.chips,
        popular: true,
      },
    ],
  },
  {
    id: "extras",
    label: "Extras",
    emoji: "✨",
    items: [
      {
        id: "mozz-sticks",
        name: "Mozz Sticks",
        price: 10,
        description: "Gooey mozzarella sticks with golden crispy coating and dipping sauce",
        image: IMG.mozz,
      },
      {
        id: "jalapeno-poppers",
        name: "Jalapeño Poppers",
        price: 10,
        description: "Cream cheese stuffed jalapeños in a crispy crumb",
        image: IMG.mozz,
      },
      {
        id: "nuggets",
        name: "Nuggets",
        price: 10,
        description: "Crispy chicken nuggets with our house seasoning",
        image: IMG.chicken,
      },
      {
        id: "kebab-quesadilla",
        name: "Kebab Quesadilla",
        price: 24,
        description: "Kebab meets quesadilla — melted cheese, seasoned meat, spicy sauce",
        image: IMG.wrap,
        popular: true,
      },
      {
        id: "loaded-potato-bites",
        name: "Loaded Potato Bites",
        price: 10,
        description: "Crispy potato bites loaded with cheese, sour cream and chives",
        image: IMG.chips,
      },
      {
        id: "tostada",
        name: "Tostada",
        price: 20,
        description: "Crispy corn tostada with kebab-style meat, salsa and sauces",
        image: IMG.wrap,
      },
    ],
  },
  {
    id: "sweets",
    label: "Sweets",
    emoji: "🍩",
    items: [
      {
        id: "churros",
        name: "Churros",
        price: 10,
        description: "Golden churros with cinnamon sugar and chocolate dipping sauce",
        image: IMG.chips,
      },
      {
        id: "alfajores",
        name: "Alfajores",
        price: 7.5,
        description: "Traditional dulce de leche sandwich cookies dusted with icing sugar",
        image: IMG.falafel,
      },
    ],
  },
];

export const featuredItems = [
  {
    id: "mixed-hsp",
    name: "Mixed Munch Box",
    price: 18.5,
    description: "The ultimate HSP — mixed meat, chips, cheese, garlic and chilli sauce",
    image: IMG.hsp,
    tag: "Fan Favourite",
  },
  {
    id: "lamb-hsp",
    name: "Lamb Munch Box",
    price: 18.5,
    description: "Seasoned lamb over hot chips with cheese and sauces",
    image: IMG.lamb,
    tag: "Classic",
  },
  {
    id: "mun-chips",
    name: "Mun-Chips",
    price: 8,
    description: "Perfectly seasoned golden chips, our way",
    image: IMG.chips,
    tag: "Must Try",
  },
  {
    id: "mozz-sticks",
    name: "Mozzarella Sticks",
    price: 10,
    description: "Gooey stretchy mozz in a golden crispy shell",
    image: IMG.mozz,
    tag: "Late Night Hit",
  },
];
