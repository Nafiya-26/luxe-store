import { Hero } from '@/components/home/Hero';
import { CategoryCards } from '@/components/home/CategoryCards';
import { ProductGrid } from '@/components/product/ProductGrid';
import { products } from '@/data/products';

export default function Home() {
  const featured = products.filter((product) => product.isFeatured);

  return (
    <div>
      <Hero />
      <CategoryCards />
      <section className="container-luxe py-16">
        <h2 className="mb-8 text-2xl font-bold sm:text-3xl">
          Featured Products
        </h2>
        <ProductGrid products={featured} />
      </section>
    </div>
  );
}