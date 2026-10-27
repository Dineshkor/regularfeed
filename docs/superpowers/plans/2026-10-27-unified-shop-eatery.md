# Unified Shop and Click Eatery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a cinematic, product-led shop and unified Click Eatery experience with the complete photographed menu, responsive interactions, and accessible motion.

**Architecture:** Keep route pages and content server-rendered, with focused client components for motion and filtering. Reuse the existing catalog, cart, design tokens, media manifests, and capability hooks; extend only the eatery menu model and shared product presentation needed by the new pages.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, GSAP, Zustand, Vitest.

---

## File Structure

- `src/lib/eatery-menu.ts`: Complete menu source, variants, add-ons, filtering, and price formatting.
- `tests/eatery-menu.test.ts`: Menu content and filtering regression tests.
- `src/components/eatery/MenuExplorer.tsx`: Search, category, vegetarian, empty-state, and menu-list interactions.
- `src/app/restaurant/menu/page.tsx`: Server-rendered menu metadata and page shell.
- `src/components/eatery/MenuPreview.tsx`: Compact curated preview compatible with the expanded menu model.
- `src/components/shop/ProductCard.tsx`: Shared product card and quick-add presentation.
- `src/lib/catalog.ts`: Pure catalog category-filter helper and featured-content corrections.
- `tests/catalog.test.ts`: Category filtering and default-variant regression tests.
- `src/components/shop/ShopExplorer.tsx`: Product-category discovery and responsive product grid.
- `src/app/(site)/shop/page.tsx`: Indexed, server-rendered shop route.
- `src/components/home/ShopHero.tsx`: Static, product-focused animated homepage hero replacing the carousel.
- `src/app/(site)/page.tsx`: Homepage composition using shared cards, origin story, and scenic eatery bridge.
- `src/components/eatery/EateryIntro.tsx`: Cinematic eatery hero with media fallback and capability-aware motion.
- `src/lib/eatery-media.ts`: Hero media and category-photo mappings for the expanded menu.
- `src/app/restaurant/page.tsx`: Updated restaurant metadata and page composition.
- `src/components/layout/SiteHeader.tsx`, `src/components/layout/RestaurantHeader.tsx`: Consistent navigation and active-route treatment.
- `src/app/globals.css`: Only shared keyframes or utilities required by the new compositions.

### Task 1: Complete Menu Data and Pure Filtering

**Files:**
- Modify: `src/lib/eatery-menu.ts`
- Create: `tests/eatery-menu.test.ts`

- [ ] **Step 1: Write failing menu tests**

Use Vitest's existing node environment and import from `@/lib/eatery-menu`.

```ts
import { describe, expect, it } from "vitest";
import { eateryMenu, filterMenu, menuItemPrice } from "@/lib/eatery-menu";

describe("eateryMenu", () => {
  it("contains every photographed category and corrects mousse", () => {
    expect(eateryMenu).toHaveLength(13);
    expect(eateryMenu.flatMap((category) => category.items).some(
      (item) => item.name === "Chocolate Mousse",
    )).toBe(true);
  });

  it("filters by search, category, and vegetarian items", () => {
    expect(filterMenu(eateryMenu, { query: "momo", category: "all", vegOnly: false })
      .flatMap((category) => category.items)).not.toHaveLength(0);
    expect(filterMenu(eateryMenu, { query: "", category: "all", vegOnly: true })
      .flatMap((category) => category.items).every((item) =>
        item.isVeg || Boolean(item.variants?.every((variant) => variant.isVeg))
      )).toBe(true);
  });

  it("formats variant prices without losing labels", () => {
    const momos = eateryMenu.find((category) => category.slug === "momos");
    const tandoori = momos?.items.find((item) => item.slug === "tandoori-momo");
    expect(tandoori && menuItemPrice(tandoori)).toBe("Veg ₹130 · Chicken ₹170");
  });
});
```

- [ ] **Step 2: Run the tests and confirm the current model fails**

Run: `npm test -- tests/eatery-menu.test.ts`
Expected: FAIL because the expanded categories, variants, and `filterMenu` do not exist.

- [ ] **Step 3: Implement the menu model and transcribe the photographed content**

Use these exact public types and helper signature:

```ts
export type EateryMenuVariant = {
  label: string;
  priceInr: number;
  isVeg: boolean;
};
export type EateryMenuAddon = { label: string; priceInr: number };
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
export type EateryMenuFilters = {
  query: string;
  category: string;
  vegOnly: boolean;
};
export function filterMenu(
  categories: EateryMenuCategory[],
  filters: EateryMenuFilters,
): EateryMenuCategory[] {
  const query = filters.query.trim().toLocaleLowerCase("en-IN");
  return categories
    .filter((category) => filters.category === "all" || category.slug === filters.category)
    .map((category) => ({
      ...category,
      items: category.items.flatMap((item) => {
        if (query && !`${item.name} ${item.description}`
          .toLocaleLowerCase("en-IN").includes(query)) return [];
        if (!filters.vegOnly) return [item];
        if (item.variants) {
          const variants = item.variants.filter((variant) => variant.isVeg);
          return variants.length ? [{ ...item, variants }] : [];
        }
        return item.isVeg ? [item] : [];
      }),
    }))
    .filter((category) => category.items.length > 0);
}
```

Transcribe every item and price from the two supplied photographs into 13 categories. Use `priceInr` for single prices; use labeled `variants` for Tandoori Momo and Afgani Momo. Put Jhol ₹40 and Egg/Paneer/Chicken ₹20/₹30/₹40 in `addons` on their respective categories or items without multiplying prices into fictional combinations. Set snacks, salads, soups, carbs, desserts, and drinks to available. Correct only obvious spelling such as Chocolate Mousse; do not add unsupported descriptions, allergens, or claims.

- [ ] **Step 4: Implement single and variant price formatting**

```ts
export function menuItemPrice(item: EateryMenuItem): string {
  if (item.variants?.length) {
    return item.variants.map((variant) =>
      `${variant.label} ${formatInr(variant.priceInr)}`
    ).join(" · ");
  }
  if (typeof item.priceInr !== "number") {
    throw new Error(`Menu item ${item.slug} requires a price or variants`);
  }
  return formatInr(item.priceInr);
}
```

- [ ] **Step 5: Run menu tests**

Run: `npm test -- tests/eatery-menu.test.ts`
Expected: PASS, including 13 categories and exact variant pricing.

### Task 2: Interactive Full Menu and Compatible Preview

**Files:**
- Create: `src/components/eatery/MenuExplorer.tsx`
- Modify: `src/app/restaurant/menu/page.tsx`
- Modify: `src/components/eatery/MenuPreview.tsx`
- Modify: `src/lib/eatery-media.ts`

- [ ] **Step 1: Build the menu explorer against the tested model**

Create a client component receiving `categories: EateryMenuCategory[]`. Initialize `{ query: "", category: "all", vegOnly: false }`, derive results with `filterMenu`, render a labeled search input, horizontally scrollable category buttons with `aria-pressed`, a vegetarian checkbox, result count, and a visible reset button when no items match.

```tsx
const [filters, setFilters] = useState<EateryMenuFilters>({
  query: "",
  category: "all",
  vegOnly: false,
});
const visibleMenu = filterMenu(categories, filters);
```

Render server-safe semantic section and list markup inside the client component, use `menuItemPrice(item)`, render add-ons as separate lines, and keep controls outside animated lists so filtering does not move focus targets.

- [ ] **Step 2: Integrate the page shell and metadata**

Replace the static loops in `src/app/restaurant/menu/page.tsx` with a server-rendered header and `<MenuExplorer categories={eateryMenu} />`. Update descriptions to mention snacks, momos, mains, desserts, tea, and beverages; remove unverified tax-inclusive wording. Keep the existing return and visit actions.

- [ ] **Step 3: Curate the eatery-page preview**

Define a local `previewSlugs` array containing `momos`, `noodles-fried-rice`, `protein-gravy`, `hot-beverages`, and `cold-beverages`; derive the preview categories from `eateryMenu` rather than rendering all 13 desktop tabs. Replace `formatInr(item.priceInr)` with `menuItemPrice(item)`, remove dotted leaders, and retain keyboard-selected tab semantics. Map available category photos to momos, noodles-fried-rice, and protein-gravy; use the existing branded fallback elsewhere.

- [ ] **Step 4: Check types and menu tests**

Run: `npm run typecheck && npm test -- tests/eatery-menu.test.ts`
Expected: PASS with no optional-price TypeScript errors.

### Task 3: Shared Product Cards and Shop Discovery

**Files:**
- Create: `src/components/shop/ProductCard.tsx`
- Create: `src/components/shop/ShopExplorer.tsx`
- Modify: `src/lib/catalog.ts`
- Modify: `src/app/(site)/shop/page.tsx`
- Create: `tests/catalog.test.ts`

- [ ] **Step 1: Add failing pure catalog tests**

```ts
import { describe, expect, it } from "vitest";
import { catalogProducts, defaultVariant, filterCatalog } from "@/lib/catalog";

describe("catalog", () => {
  it("filters categories without mutating the source", () => {
    const before = catalogProducts.length;
    const result = filterCatalog(catalogProducts, "hill-honey");
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("wild-forest-honey");
    expect(catalogProducts).toHaveLength(before);
  });

  it("returns every product for all and prefers an available variant", () => {
    expect(filterCatalog(catalogProducts, "all")).toHaveLength(catalogProducts.length);
    const buransh = catalogProducts.find((product) => product.slug === "buransh-squash");
    expect(buransh && defaultVariant(buransh).stockStatus).toBe("low");
  });
});
```

- [ ] **Step 2: Confirm the filter test fails, then implement it**

Run: `npm test -- tests/catalog.test.ts`
Expected initial result: FAIL because `filterCatalog` is absent.

```ts
export function filterCatalog(
  products: CatalogProduct[],
  categorySlug: string,
): CatalogProduct[] {
  return categorySlug === "all"
    ? products
    : products.filter((product) => product.categorySlug === categorySlug);
}
```

Run the same command again. Expected: PASS.

- [ ] **Step 3: Extract the existing product card without changing cart behavior**

Move the current homepage card into `ProductCard.tsx`, preserving `defaultVariant`, `QuickAddButton`, stock labels, Hindi names, and existing variant ids. Add visible origin and a stable image/illustration region; keep the add button in a fixed footer position.

- [ ] **Step 4: Build the shop route**

Create `ShopExplorer` with an accessible category button group, `filterCatalog`, an `AnimatePresence` grid that is disabled under reduced motion, and an explicit empty-reset state. Replace `ComingSoon` with indexable metadata and a product-led header containing all categories and the full seven-product catalog. Do not alter checkout, Supabase, or cart storage.

### Task 4: Product-Led Homepage and Scenic Brand Bridge

**Files:**
- Create: `src/components/home/ShopHero.tsx`
- Modify: `src/app/(site)/page.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Replace the autoplay carousel with one stable hero**

Build `ShopHero` as a client component using existing `ProductArt`, `hero-scenes` landscape elements or existing local media, Framer Motion, and `useReducedMotion`. Render one H1, one primary `/shop` CTA, one secondary `/restaurant` CTA, and a featured honey price/quick-add. Use a two-column desktop composition and a compact single-column mobile composition; never rotate content automatically.

```tsx
const reducedMotion = useReducedMotion();
const entrance = reducedMotion
  ? { initial: false as const, animate: { opacity: 1, y: 0 } }
  : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };
```

- [ ] **Step 2: Compose the homepage from focused sections**

Use `ShopHero`, shared `ProductCard`, existing categories and trust content, and a scenic eatery interlude using `heroPhoto` or `wideClip.poster`. Update the old "short menu" and sample-price copy to match the full menu. Keep product grid and eatery links server-rendered outside motion islands.

- [ ] **Step 3: Add only necessary shared motion CSS**

Define any new keyframes once, transform only compositor-friendly properties, and retain the global reduced-motion override. Remove now-unused carousel styles only after confirming no other imports use them.

### Task 5: Cinematic Eatery Hero and Unified Navigation

**Files:**
- Modify: `src/components/eatery/EateryIntro.tsx`
- Modify: `src/app/restaurant/page.tsx`
- Modify: `src/components/layout/SiteHeader.tsx`
- Modify: `src/components/layout/RestaurantHeader.tsx`

- [ ] **Step 1: Build the capability-aware eatery hero**

Use the existing wide scenic clip for capable devices with its poster always rendered underneath. Autoplay only muted, inline, paused-offscreen video; avoid mounting video for reduced motion or Save-Data. Retain delayed fireflies only on high-tier devices. Add the supplied tagline, a bold editorial title, and direct menu and visit actions.

- [ ] **Step 2: Add restrained entrance and depth motion**

Use Framer Motion for headline and copy staggering and `useScroll`/`useTransform` for small media translation and scale. Do not attach scroll listeners when reduced motion is active, do not scrub the whole page, and keep CTA positions stable.

- [ ] **Step 3: Align navigation and metadata**

Treat `/restaurant` and `/restaurant/menu` as active eatery journeys in the shop header, keep a visible Shop link in the eatery header, and update restaurant metadata from the old short-menu description to the complete menu and scenic destination.

### Task 6: Browser and Automated Verification

**Files:**
- Modify only files implicated by observed failures.

- [ ] **Step 1: Run static and automated checks**

Run: `npm run lint && npm run typecheck && npm test && npm run build`
Expected: all commands exit 0; investigate failures rather than bypassing hooks or checks.

- [ ] **Step 2: Exercise desktop journeys**

Start with `npm run dev`. In the browser, verify `/`, `/shop`, `/restaurant`, and `/restaurant/menu`: hero media loads, products remain primary, quick-add updates cart, shop categories work, menu search/category/veg/reset work, eatery CTAs route correctly, and console/network panels have no application errors or missing media.

- [ ] **Step 3: Exercise responsive and accessibility journeys**

At 375, 768, 1024, and 1440 pixels, check no horizontal page overflow, clipped prices, hidden CTAs, or sticky-header anchor obstruction. Navigate all controls by keyboard, verify visible focus and accessible selected states, emulate reduced motion and Save-Data, and confirm complete content with static media.

- [ ] **Step 4: Review the final diff and report evidence**

Run `git status --short` and `git diff --check`, inspect changed files for unrelated edits, and report the exact verification results and any remaining business-content limitations. Do not commit or push unless the user separately requests it.
