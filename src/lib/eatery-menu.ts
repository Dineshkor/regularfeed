import { formatInr } from "@/lib/catalog";

/**
 * Restaurant menu mirroring the Supabase seed data. Phase 3+ swaps the data
 * source for live queries; these types are the render shape.
 */

export type EateryMenuItem = {
  slug: string;
  name: string;
  description: string;
  priceInr: number;
  isVeg: boolean;
  isAvailable: boolean;
};

export type EateryMenuCategory = {
  slug: string;
  name: string;
  items: EateryMenuItem[];
};

export const eateryMenu: EateryMenuCategory[] = [
  {
    slug: "breakfast",
    name: "Breakfast",
    items: [
      {
        slug: "aloo-paratha",
        name: "Aloo Paratha",
        description: "Two crisp parathas with curd and pickle.",
        priceInr: 90,
        isVeg: true,
        isAvailable: true,
      },
      {
        slug: "anda-bhurji-toast",
        name: "Anda Bhurji Toast",
        description: "Spiced egg bhurji with buttered toast.",
        priceInr: 110,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },
  {
    slug: "maggi",
    name: "Maggi",
    items: [
      {
        slug: "masala-maggi",
        name: "Masala Maggi",
        description: "The classic, with our house masala.",
        priceInr: 70,
        isVeg: true,
        isAvailable: true,
      },
      {
        slug: "cheese-maggi",
        name: "Cheese Maggi",
        description: "Masala Maggi topped with melted cheese.",
        priceInr: 100,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },
  {
    slug: "momos",
    name: "Momos",
    items: [
      {
        slug: "veg-steam-momos",
        name: "Veg Steam Momos",
        description: "Steamed dumplings with cabbage, carrot, and onion.",
        priceInr: 90,
        isVeg: true,
        isAvailable: true,
      },
      {
        slug: "chicken-steam-momos",
        name: "Chicken Steam Momos",
        description: "Steamed dumplings with minced chicken and herbs.",
        priceInr: 140,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },
  {
    slug: "mains",
    name: "Mains",
    items: [
      {
        slug: "pahadi-thali",
        name: "Pahadi Thali",
        description: "Rajma, seasonal sabzi, rice, roti, and salad.",
        priceInr: 220,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },
  {
    slug: "beverages",
    name: "Beverages",
    items: [
      {
        slug: "masala-chai",
        name: "Masala Chai",
        description: "Strong milk tea with ginger and cardamom.",
        priceInr: 30,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },
];

export function menuItemPrice(item: EateryMenuItem): string {
  return formatInr(item.priceInr);
}
