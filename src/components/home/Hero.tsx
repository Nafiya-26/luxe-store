import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-gradient opacity-20 blur-3xl" />
      <div className="container-luxe grid items-center gap-10 py-20 md:grid-cols-2 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-block rounded-full bg-purple-500/10 px-4 py-1.5 text-xs font-semibold text-purple-500">
            New Collection — 2026
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Precision engineered.
            <br />
            <span className="gradient-text">Beautifully designed.</span>
          </h1>
          <p className="mb-8 max-w-md text-zinc-600 dark:text-zinc-400">
            Discover premium watches, laptops, phones, and accessories built
            for those who refuse to compromise.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-glow"
            >
              Shop Now <FiArrowRight />
            </Link>
            <Link
              to="/about"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              Our Story
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="glass animate-float mx-auto aspect-square w-full max-w-md overflow-hidden rounded-3xl">
            <img
              src="https://picsum.photos/seed/herowatch/900/900"
              alt="Featured luxury watch"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}