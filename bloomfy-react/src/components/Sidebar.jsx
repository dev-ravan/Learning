export const Sidebar = () => {
  return (
    <nav
      className="js-sidebar hidden flex-col fixed right-0 top-0 h-screen w-3xs
      bg-surface list-none gap-4 text-sm tracking-wider
      cursor-pointer text-gray-500 items-center justify-center md:hidden"
    >
      <li className="nav-link">
        <a href="#home">Home</a>
      </li>
      <li className="nav-link">
        <a href="#usd-bloom">USD bloom</a>
      </li>
      <li className="nav-link">
        <a href="features">Treasury</a>
      </li>
      <li className="nav-link">
        <a href="#">Developers</a>
      </li>
      <li className="nav-link">
        <a href="#">Join us</a>
      </li>
      <li className="js-close-menu nav-link">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="lucide lucide-x-icon lucide-x"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </li>
    </nav>
  );
};
