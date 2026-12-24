import { Link } from 'react-router-dom';
import { APP_STORE_URL } from '@/config/links';

const Navbar = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/95 text-ink backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
      <Link to="/" className="font-display text-xl font-extrabold tracking-tight">
        Flick<span className="text-brand">2</span>split
      </Link>
      <nav className="flex items-center gap-4 whitespace-nowrap text-sm font-medium sm:gap-7">
        <Link to="/how-to-use" className="hidden sm:block text-ink/70 hover:text-ink">How to use</Link>
        <Link to="/blog" className="text-ink/70 hover:text-ink">Blog</Link>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-4 py-2 text-white hover:bg-black">
          Get the app
        </a>
      </nav>
    </div>
  </header>
);

export default Navbar;
