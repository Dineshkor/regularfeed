import { Container } from "@/components/ui/Container";
import { CartView } from "@/components/cart/CartView";
import { getCatalog } from "@/lib/catalog-source";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Your Basket");

export default async function CartPage() {
  const { products } = await getCatalog();

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      />
      <Container className="relative max-w-5xl">
        <CartView products={products} />
      </Container>
    </section>
  );
}