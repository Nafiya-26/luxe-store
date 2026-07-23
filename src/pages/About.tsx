import { GlassCard } from '@/components/ui/GlassCard';

const VALUES = [
  { title: 'Craftsmanship', body: 'Every product is selected for its materials, engineering, and longevity.' },
  { title: 'Transparency', body: 'Clear pricing, honest specs, no gimmicks.' },
  { title: 'Sustainability', body: 'We partner with brands committed to responsible manufacturing.' },
];

export default function About() {
  return (
    <div className="container-luxe py-16">
      <div className="mb-16 max-w-2xl">
        <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
          Our <span className="gradient-text">Story</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          LUXE was founded on a simple idea: premium technology and
          timepieces should feel as good to own as they look. We curate a
          focused collection of watches, laptops, phones, and accessories
          from brands that share our obsession with detail.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {VALUES.map((value) => (
          <GlassCard key={value.title} className="p-6">
            <h3 className="mb-2 font-semibold">{value.title}</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {value.body}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}