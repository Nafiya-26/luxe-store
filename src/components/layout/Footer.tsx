import { Link } from 'react-router-dom';
import { FiGithub, FiInstagram, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="container-luxe grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="mb-3 text-xl font-bold gradient-text">LUXE</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Premium watches, laptops, phones, and accessories — curated for
            those who expect more.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">Shop</p>
          <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li><Link to="/shop?category=watches" className="hover:text-purple-500">Watches</Link></li>
            <li><Link to="/shop?category=laptops" className="hover:text-purple-500">Laptops</Link></li>
            <li><Link to="/shop?category=phones" className="hover:text-purple-500">Phones</Link></li>
            <li><Link to="/shop?category=accessories" className="hover:text-purple-500">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">Company</p>
          <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li><Link to="/about" className="hover:text-purple-500">About</Link></li>
            <li><Link to="/contact" className="hover:text-purple-500">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold">Follow</p>
          <div className="flex gap-3">
            <a aria-label="Twitter" href="#" className="glass flex h-9 w-9 items-center justify-center rounded-full"><FiTwitter /></a>
            <a aria-label="Instagram" href="#" className="glass flex h-9 w-9 items-center justify-center rounded-full"><FiInstagram /></a>
            <a aria-label="Github" href="#" className="glass flex h-9 w-9 items-center justify-center rounded-full"><FiGithub /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800">
        &copy; {new Date().getFullYear()} LUXE. All rights reserved.
      </div>
    </footer>
  );
}