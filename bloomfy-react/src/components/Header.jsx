import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="flex h-16 justify-between items-center px-3 z-1000 bg-white md:sticky md:top-0">
      <h1 className="text-2xl text-primary font-bold">BloomFi</h1>

      <nav className="hidden md:flex list-none gap-4 text-sm tracking-wider cursor-pointer text-gray-500">
        <Link className="nav-link">
          <a href="#home">Home</a>
        </Link>
        <Link className="nav-link">
          <a href="#usd-bloom">USD bloom</a>
        </Link>
        <Link className="nav-link">
          <a href="#features">Treasury</a>
        </Link>
        <Link className="nav-link">
          <a href="#">Developers</a>
        </Link>
        <Link className="nav-link">
          <a href="#">Join us</a>
        </Link>
      </nav>
      <button className="hidden bg-primary text-white text-sm py-2 px-4 rounded-full cursor-pointer border border-transparent hover:border-primary hover:bg-white hover:text-primary transition-colors md:inline-block">
        Launch BETA
      </button>
      <button className="js-open-menu bg-primary text-white text-sm py-2 px-3 rounded-md cursor-pointer border border-transparent hover:border-primary hover:bg-white hover:text-primary transition-colors md:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="lucide lucide-menu-icon lucide-menu"
        >
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </header>
  );
};
