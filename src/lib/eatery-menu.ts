import { formatInr } from "@/lib/catalog";

export type EateryMenuVariant = {
  label: string;
  priceInr: number;
  isVeg: boolean;
};

export type EateryMenuAddon = {
  label: string;
  priceInr: number;
  isVeg: boolean;
};

export type EateryMenuItem = {
  slug: string;
  name: string;
  description: string;
  isVeg: boolean;
  isAvailable: boolean;
  priceInr?: number;
  variants?: EateryMenuVariant[];
  addons?: EateryMenuAddon[];
};

export type EateryMenuCategory = {
  slug: string;
  name: string;
  items: EateryMenuItem[];
};

export type EateryMenuFilters = {
  query: string;
  category: string;
  vegOnly: boolean;
};

type MenuItemDetails = Partial<
  Pick<EateryMenuItem, "description" | "variants" | "addons">
>;

function item(
  slug: string,
  name: string,
  priceInr?: number,
  isVeg = true,
  details: MenuItemDetails = {},
): EateryMenuItem {
  return {
    slug,
    name,
    priceInr,
    isVeg,
    isAvailable: true,
    description: "",
    ...details,
  };
}

const jhol: EateryMenuAddon = { label: "Add Jhol", priceInr: 40, isVeg: true };
const noodleAddons: EateryMenuAddon[] = [
  { label: "Add Egg", priceInr: 20, isVeg: false },
  { label: "Add Paneer", priceInr: 30, isVeg: true },
  { label: "Add Chicken", priceInr: 40, isVeg: false },
];

export const eateryMenu: EateryMenuCategory[] = [
  {
    slug: "soups",
    name: "Soups",
    items: [item("creamy-tomato", "Creamy Tomato", 80), item("manchow", "Manchow", 70)],
  },
  {
    slug: "salad",
    name: "Salad",
    items: [
      item("assorted-vegetable-salad", "Assorted Vegetable Salad", 90),
      item("seasonal-fruit-salad", "Seasonal Fruit Salad", 200),
      item("chicken-salad", "Chicken Salad", 160, false),
    ],
  },
  {
    slug: "vegetarian-snacks",
    name: "Vegetarian Snacks",
    items: [
      item("masala-peanut-chaat", "Masala Peanut Chaat", 120),
      item("crunchy-corns", "Crunchy Corns", 140),
      item("spring-rolls", "Spring Rolls", 130),
      item("manchurian-balls", "Manchurian Balls", 180),
      item("french-fries", "French Fries", 120),
      item("paneer-skewers", "Paneer Skewers", 250),
      item("cheese-chilli", "Cheese Chilli", 250),
    ],
  },
  {
    slug: "chicken-snacks",
    name: "Chicken Snacks",
    items: [
      item("crispy-fried-chicken", "Crispy Fried Chicken", 280, false),
      item("schezwan-chilli-chicken", "Schezwan Chilli Chicken", 260, false),
      item("murgh-tandoori", "Murgh Tandoori", 280, false),
      item("chicken-tikka", "Chicken Tikka", 320, false),
      item("afgani-chicken", "Afgani Chicken", 300, false),
    ],
  },
  {
    slug: "fish-snacks",
    name: "Fish Snacks",
    items: [
      item("fish-and-chips", "Fish & Chips", 350, false),
      item("chilli-fish", "Chilli Fish", 350, false),
      item("tawa-fish", "Tawa Fish", 320, false),
      item("grilled-fish", "Grilled Fish", 350, false),
      item("fish-tikka", "Fish Tikka", 350, false),
    ],
  },
  {
    slug: "momos",
    name: "Momos",
    items: [
      item("chicken-momo", "Chicken Momo", 150, false, { addons: [jhol] }),
      item("vegetarian-momo", "Vegetarian Momo", 100, true, { addons: [jhol] }),
      item("tandoori-momo", "Tandoori Momo", undefined, false, {
        description: "Steam or potsticker.",
        variants: [
          { label: "Veg", priceInr: 130, isVeg: true },
          { label: "Chicken", priceInr: 170, isVeg: false },
        ],
        addons: [jhol],
      }),
      item("afgani-momo", "Afgani Momo", undefined, false, {
        description: "Steam or potsticker.",
        variants: [
          { label: "Veg", priceInr: 140, isVeg: true },
          { label: "Chicken", priceInr: 180, isVeg: false },
        ],
        addons: [jhol],
      }),
    ],
  },
  {
    slug: "noodles-fried-rice",
    name: "Noodles & Fried Rice",
    items: [
      item("street-style-chowmein-fried-rice", "Street Style Chowmein / Fried Rice", 80, true, { addons: noodleAddons }),
      item("hakka-noodles", "Hakka Noodles", 100, true, { addons: noodleAddons }),
      item("burnt-chilli-garlic-noodles-fried-rice", "Burnt Chilli Garlic Noodles / Fried Rice", 130, true, { addons: noodleAddons }),
    ],
  },
  {
    slug: "protein-gravy",
    name: "Protein with Gravy",
    items: [
      item("kadhai-paneer", "Kadhai Paneer", 250),
      item("shahi-paneer", "Shahi Paneer", 280),
      item("butter-chicken", "Butter Chicken", 380, false),
      item("kadhai-chicken", "Kadhai Chicken", 360, false),
      item("chicken-tikka-masala", "Chicken Tikka Masala", 450, false),
      item("fish-curry", "Fish Curry", 390, false),
      item("mutton-rogan-josh", "Mutton Rogan Josh", 450, false),
    ],
  },
  {
    slug: "desi-carbs",
    name: "Desi Carbs",
    items: [
      item("tawa-roti", "Tawa Roti", 15),
      item("tandoori-roti", "Tandoori Roti", 20),
      item("lachha-paratha", "Lachha Paratha", 35),
      item("plain-naan", "Plain Naan", 35),
      item("garlic-naan", "Garlic Naan", 65),
      item("plain-rice-bowl", "Plain Rice Bowl", 70),
      item("basmati-rice-bowl", "Basmati Rice Bowl", 120),
    ],
  },
  {
    slug: "desserts",
    name: "Desserts",
    items: [
      item("chocolate-brownie", "Chocolate Brownie", 80),
      item("pastry", "Pastry", 60),
      item("chocolate-mousse", "Chocolate Mousse", 40),
    ],
  },
  {
    slug: "hot-beverages",
    name: "Hot Beverages",
    items: [
      item("latte", "Latte", 60),
      item("cappuccino", "Cappuccino", 60),
      item("americano", "Americano", 30),
      item("espresso", "Espresso", 30),
      item("instant-coffee", "Instant Coffee", 50),
      item("hot-chocolate", "Hot Chocolate", 90),
    ],
  },
  {
    slug: "tea-selection",
    name: "Tea Selection",
    items: [
      item("masala-chai", "Masala Chai", 50),
      item("black-tea", "Black Tea", 30),
      item("lemon-tea", "Lemon Tea", 50),
      item("mint-tea", "Mint Tea", 30),
      item("green-tea", "Green Tea", 30),
    ],
  },
  {
    slug: "cold-beverages",
    name: "Cold Beverages",
    items: [
      item("fresh-lemonade", "Fresh Lemonade", 60),
      item("virgin-mojito", "Virgin Mojito", 80),
      item("frappe-iced-coffee", "Frappe / Iced Coffee", 80),
      item("banana-shake", "Banana Shake", 100),
      item("lassi", "Lassi", 70),
    ],
  },
];

export function filterMenu(
  categories: EateryMenuCategory[],
  filters: EateryMenuFilters,
): EateryMenuCategory[] {
  const query = filters.query.trim().toLocaleLowerCase("en-IN");

  return categories
    .filter(
      (category) =>
        filters.category === "all" || category.slug === filters.category,
    )
    .map((category) => ({
      ...category,
      items: category.items.flatMap((entry) => {
        if (
          query &&
          !`${entry.name} ${entry.description}`
            .toLocaleLowerCase("en-IN")
            .includes(query)
        ) {
          return [];
        }

        if (!filters.vegOnly) return [entry];

        const variants = entry.variants?.filter((variant) => variant.isVeg);
        const addons = entry.addons?.filter((addon) => addon.isVeg);
        const filtered = { ...entry, variants, addons };

        if (entry.variants) return variants?.length ? [filtered] : [];
        return entry.isVeg ? [filtered] : [];
      }),
    }))
    .filter((category) => category.items.length > 0);
}

export function menuItemPrice(item: EateryMenuItem): string {
  if (item.variants?.length) {
    return item.variants
      .map((variant) => `${variant.label} ${formatInr(variant.priceInr)}`)
      .join(" · ");
  }

  if (typeof item.priceInr !== "number") {
    throw new Error(`Menu item ${item.slug} requires a price or variants`);
  }

  return formatInr(item.priceInr);
}
