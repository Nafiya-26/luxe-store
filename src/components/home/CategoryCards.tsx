import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BsHeadphones, BsLaptop, BsPhone, BsSmartwatch } from 'react-icons/bs';
import type { Category } from '@/types';

interface CategoryCardConfig {
  category: Category;
  label: string;
  description: string;
  icon: JSX.Element;
  gradient: string;
}

const CATEGORY_CARDS: CategoryCardConfig[] = [
  {
    category: 'watches',
    label: 'Watches',
    description: 'Timeless precision',
    icon: <BsSmartwatch />,
    gradient: 'from-amber-500/30 to-orange-500/10',
  },
  {
    category: 'laptops',
    label: 'Laptops',
    description: 'Power meets elegance',
    icon: <BsLaptop />,
    gradient: 'from-indigo-500/30 to-blue-500/10',
  },
  {
    category: 'phones',
    label: 'Phones',
    description: 'Stay connected, in style',
    icon: <BsPhone />,
    gradient: 'from-purple-500/30 to-pink-500/10',
  },
  {
    category: 'accessories',
    label: 'Accessories',
    description: 'The perfect finishing touch',
    icon: <BsHeadphones />,
    gradient: 'from-emerald-500/30 to-teal-500/10',
  },
];

export function CategoryCards() {
  return (
    <section className="container-luxe py-16">
      <h2 className="mb-8 text-2xl font-bold sm:text-3xl">Shop by Category</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORY_CARDS.map((card, index) => (
          <motion.div
            key={card.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <Link
              to={`/shop?category=${card.category}`}
              className={`glass block rounded-2xl bg-gradient-to-br p-6 transition-transform hover:-translate-y-1 ${card.gradient}`}
            >
              <div className="mb-4 text-3xl">{card.icon}</div>
              <p className="font-semibold">{card.label}</p>
              <p className="text-xs text-zinc-500">{card.description}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}