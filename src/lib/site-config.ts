export const siteConfig = {
  name: "Himalaya Products",
  restaurantName: "The Click Eatery",
  location: "Shama, Bageshwar, Uttarakhand",
  locationLine: "Shama · Bageshwar · Uttarakhand",
  addressLine: "Shama Leeti Road, Shama Kapkote",
  postalCode: "263633",
  description:
    "Hill staples from around Shama, packed with care, and a small eatery where the road slows down.",
  /** Main shop site navigation. The restaurant section has its own header. */
  nav: [
    { label: "Shop", href: "/shop" },
    { label: "The Click Eatery", href: "/restaurant" },
    { label: "Our Story", href: "/about" },
    { label: "Visit", href: "/contact" },
  ],
  /** Navigation inside the Click Eatery section (own navbar). */
  restaurantNav: [
    { label: "The Eatery", href: "/restaurant" },
    { label: "Menu", href: "/restaurant/menu" },
    { label: "Our Story", href: "/about" },
    { label: "Visit", href: "/contact" },
  ],  footer: {
    shopLinks: [
      { label: "All products", href: "/shop" },
      { label: "The Click Eatery", href: "/restaurant" },
      { label: "Restaurant menu", href: "/restaurant/menu" },
      { label: "Our story", href: "/about" },
    ],
    policyLinks: [
      { label: "Shipping & returns", href: "/shipping-returns" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
} as const;

export type SiteNavItem = (typeof siteConfig.nav)[number];
export type RestaurantNavItem = (typeof siteConfig.restaurantNav)[number];
