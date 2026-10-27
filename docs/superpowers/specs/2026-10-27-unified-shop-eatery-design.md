# Unified Shop and Click Eatery Design

## Objective

Create a distinctive, shop-led Himalayan brand experience in which Himalaya Products and The Click Eatery feel like two expressions of one place. Product discovery and purchasing remain the primary homepage journey; the eatery provides the scenic destination and physical expression of the brand.

## Approved Direction

Use a modern Himalayan editorial style with selective engraved-menu details. Products carry the shop experience while landscape imagery, depth, typography, and motion create visual impact. The eatery can be more cinematic, but animation must not obstruct menu access, directions, contact actions, or purchasing.

## Experience Structure

### Shared brand

- Himalaya Products is the storefront brand.
- The Click Eatery is its destination brand, described as the brand's table in the hills.
- Shared navigation exposes Shop, The Click Eatery, Our Story, Visit, and cart consistently.
- Ivory, forest, terracotta, saffron, expressive serif typography, clean body typography, and mountain motifs connect both areas.

### Homepage

1. Product-focused cinematic hero with an asymmetric editorial layout, layered Himalayan landscape, central product composition, and the message "From these hills. To your home."
2. Primary CTA for shopping and secondary CTA for visiting the eatery.
3. Featured products close to the first viewport with pack size, price, origin, stock, and quick-add.
4. Interactive category shelf for honey, millets and pulses, spices, and beverages.
5. Concise Bageshwar provenance story without unsupported producer or sourcing claims.
6. Scenic eatery interlude connecting the products to the place.
7. Delivery, guest checkout, contact, and policy information near purchasing decisions.

### Shop page

Replace the current placeholder with a complete product-browsing interface using the existing catalog and cart behavior. Include clear product hierarchy, lightweight category discovery, responsive layouts, stock states, variant information, and quick-add. Checkout and backend behavior remain unchanged.

### Click Eatery landing page

Retain and refine the scenic day-journey concept. Introduce a full-viewport scenic hero using existing media, bold title treatment, the supplied tagline, and clear actions for View menu, Get directions, and Call or WhatsApp where configured. Improve visual rhythm and transitions between existing sections.

### Digital menu

Replace the sample website menu with the complete content from the supplied food and beverage photographs.

Categories:

- Soups
- Salad
- Vegetarian Snacks
- Chicken Snacks
- Fish Snacks
- Momos
- Noodles and Fried Rice
- Protein with Gravy
- Desi Carbs
- Desserts
- Hot Beverages
- Tea Selection
- Cold Beverages

Menu interactions:

- Search by item name.
- Sticky category navigation with accessible selected states.
- Veg-only filtering.
- Responsive single-column mobile presentation.
- Readable prices without decorative dotted leaders.
- Explicit variant labels for items with separate vegetarian and chicken prices.
- Visible add-on prices for jhol and egg, paneer, or chicken additions.
- Correct "Chocolate Moose" to "Chocolate Mousse".
- Do not invent allergen, spice, portion, or preparation information absent from the photographs.

## Visual and Motion System

### Shop

- Staggered headline, landscape, and product entrances.
- Gentle landscape parallax and coordinated shelf reveals.
- Product hover and quick-add feedback that do not move prices or actions.
- Scenic change of pace for the eatery interlude.
- No generic autoplay hero carousel.

### Eatery

- Layered scenic media, masked or staggered typography, and restrained depth motion.
- Atmospheric transitions into the day journey and menu.
- No scroll-jacking, autoplay sound, or interaction-blocking animation.

### Accessibility and performance

- Respect reduced motion and Save-Data preferences.
- Use static media fallbacks on lower-capability devices.
- Preserve semantic headings, landmarks, keyboard operation, visible focus, and readable contrast.
- Lazy-load noncritical media and avoid introducing another animation dependency.

## Architecture and Data

- Follow the installed Next.js documentation and existing project conventions.
- Keep page and catalog rendering in server components where practical.
- Isolate hero motion, menu filtering, category discovery, and cart interactions into focused client components.
- Reuse existing Tailwind, Framer Motion, GSAP, media-manifest, and device-capability infrastructure.
- Extend eatery menu types to support priced variants and add-ons while retaining a straightforward server-renderable data source.
- Preserve the current Zustand cart contract and backend/checkout behavior.
- Reuse existing product and eatery media; do not fabricate product photography or business claims.

## Error and Empty States

- Menu search with no matches provides a clear reset action.
- Veg-only and category combinations with no matches recover through visible filters.
- Out-of-stock products remain understandable and cannot be quick-added.
- Reduced-motion and low-capability experiences retain all content and actions without animation.
- Missing optional contact configuration does not produce broken contact links.

## Verification

- Test menu search, category selection, veg filtering, reset behavior, and formatted variant prices.
- Test quick-add and cart behavior for regressions.
- Verify responsive layouts at 375, 768, 1024, and 1440 pixels.
- Exercise keyboard navigation, visible focus, selected states, and reduced motion.
- Use the homepage, shop, eatery, and menu in a browser on desktop and mobile viewports.
- Check browser console and media requests for errors.
- Run lint, type checking, automated tests, and production build before reporting completion.
