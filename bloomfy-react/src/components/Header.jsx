export const Header = () => {
  return (
    <header className="flex h-16 justify-between items-center px-3 z-1000 bg-white md:sticky md:top-0">
      <h1 className="text-2xl text-primary font-bold">BloomFi</h1>

      <nav className="hidden md:flex list-none gap-4 text-sm tracking-wider cursor-pointer text-gray-500">
        <a className="nav-link" href="#home">
          Home
        </a>

        <a className="nav-link" href="#usd-bloom">
          USD Bloom
        </a>

        <a className="nav-link" href="#features">
          Treasury
        </a>

        <a className="nav-link" href="#developers">
          Developers
        </a>

        <a className="nav-link" href="#join">
          Join Us
        </a>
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
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </button>
    </header>
  );
};